import { spawn, type ChildProcess } from "node:child_process";
import { StringDecoder } from "node:string_decoder";
import { cpuSeconds, ORDINARY, OUTPUT_CAP, runEnvironment, sandboxed, signalName, stopper, type Limits, type Outcome, type Slot } from "./execute.js";
import { watchMemory } from "./watch.js";

/**
 * One sandbox for the tests of one submission, a program started afresh for each.
 *
 * What wraps a run costs far more than most programs do: under gVisor, on staging's machine, 400 ms for a C++ test that
 * itself takes 36 (30 Dec 2026). So the layers (`sandboxed`: the namespaces, the places, the limits, the slot's uid, the
 * filter) are made once, and in the meter's place stands DRIVER, which starts the program for each test, watches it as
 * the meter would, and reports how it ended. The verdict is worked out from that outside, by the code that judges a
 * test in a sandbox of its own (`execute`).
 *
 * What a sandbox each gave, and how it is kept:
 *
 *   the questions  An input comes in only once the test before it is judged (`run`), so no test can read a later one's.
 *                  An expected output never comes in at all, as ever.
 *   the driver     Runs as the program's uid, as the meter does, and is guarded the same way: undumpable, so its memory
 *                  and descriptors are shut to the program, and deaf to every signal that can be ignored. The filter
 *                  keeps its limits and its share of the processor from the program. As process 1 it cannot be killed
 *                  from inside; where a kernel lets it, the session is over, and with it the program. One stopped and
 *                  let go on still knows how long the program had: past its limit it is late, however it ended.
 *   left running   After each test everything but the driver is killed, again until nothing is left.
 *   left on disk   What the run's places hold goes, and its directory is put back as it was built, byte for byte.
 *   left in the    A System V queue or semaphore outlives its maker: a test that leaves one ends the session. Its shared
 *   kernel         memory and the POSIX queues would too: the run's filter refuses both.
 *
 * The driver ends itself where it cannot clear up; `run` then says null, and the next test gets a new session.
 */
const DRIVER = String.raw`
import ctypes, json, os, resource, select, shutil, signal, stat, sys, time
resource.setrlimit(resource.RLIMIT_CORE, (0, 0))
libc, ul = ctypes.CDLL(None), ctypes.c_ulong
libc.prctl(4, ul(0), ul(0), ul(0), ul(0))
trace = libc.ptrace
trace.restype, trace.argtypes = ctypes.c_long, [ctypes.c_long, ctypes.c_long, ctypes.c_void_p, ctypes.c_void_p]
deaf = [signal.SIGINT, signal.SIGTERM, signal.SIGHUP, signal.SIGQUIT, signal.SIGUSR1, signal.SIGUSR2, signal.SIGALRM, signal.SIGABRT]
for s in deaf: signal.signal(s, signal.SIG_IGN)
# A child that ended, or stopped, ends the wait for its output.
woken, wake = os.pipe()
os.set_blocking(woken, False), os.set_blocking(wake, False)
signal.signal(signal.SIGCHLD, lambda *_: None)
signal.set_wakeup_fd(wake, warn_on_full_buffer=False)
os.set_inheritable(3, False)
wire = os.fdopen(0, 'rb', closefd=False)
job = json.loads(wire.readline())
argv, limit, cap, cpu, space, peak = job['argv'], job['timeMs'] / 1000, job['cap'], job['cpuSeconds'], job['spaceBytes'], job['peak']
program = argv[0] if '/' in argv[0] else shutil.which(argv[0]) or argv[0]
first = os.getpid() == 1

def reap():
    # Everything that has ended by now. A traced one may stop on its way out. Whether there was any.
    any_did = False
    while True:
        try:
            pid, status = os.waitpid(-1, os.WNOHANG)
        except ChildProcessError:
            return any_did
        if pid == 0: return any_did
        any_did = True
        if os.WIFSTOPPED(status): trace(7, pid, None, None)

def clear(pid):
    # Everything but this process, again until there is nothing (without root: the program's own process group).
    for _ in range(4000):
        try: os.kill(-1, signal.SIGKILL) if first else os.killpg(pid, signal.SIGKILL)
        except ProcessLookupError: return
        except PermissionError: pass
        if not reap(): time.sleep(0.0005)
    os._exit(3)

def entries():
    found = {}
    def walk(path):
        s = os.lstat(path)
        found[path] = (s.st_mode, s.st_ino, 0 if stat.S_ISDIR(s.st_mode) else s.st_size, s.st_ctime_ns)
        if stat.S_ISDIR(s.st_mode):
            for n in os.listdir(path): walk(path + '/' + n)
    walk('.')
    return found

def drop(path):
    if stat.S_ISDIR(os.lstat(path).st_mode):
        os.chmod(path, 0o700)
        for n in os.listdir(path): drop(path + '/' + n)
        os.rmdir(path)
    else:
        os.unlink(path)

built = entries()
kept = {p: open(p, 'rb').read() for p, m in built.items() if stat.S_ISREG(m[0])}
places = [p for p in ('/tmp', '/var/tmp', '/dev/shm', '/run/lock', '/run/shm') if os.path.isdir(p) and not os.path.islink(p)] if first else []

def fresh():
    global built
    for place in places:
        for n in os.listdir(place):
            # Not the run's own (the way to its directory): root's.
            if os.lstat(place + '/' + n).st_uid == os.getuid(): drop(place + '/' + n)
    try:
        # The change time is the kernel's own word, but says nothing of a write through mapped memory: so what is in them too.
        if entries() == built and all(open(p, 'rb').read() == data for p, data in kept.items()): return
    except OSError:
        pass
    os.chmod('.', 0o700)
    for n in os.listdir('.'): drop('./' + n)
    for p, m in built.items():
        if stat.S_ISDIR(m[0]):
            if p != '.': os.mkdir(p)
        elif p in kept:
            with open(p, 'xb') as f: f.write(kept[p])
        else: continue
        os.chmod(p, stat.S_IMODE(m[0]))
    built = entries()

# System V's: whether there are any, from the kernel's lists. gVisor has no lists; there each kind's numbers only go up, one
# at a time, so one made here and taken away says whether another was made since the last.
listed = all(os.path.exists('/proc/sysvipc/' + kind) for kind in ('shm', 'msg', 'sem'))
def number(make, remove):
    at = make()
    if at >= 0: remove(at)
    return at
kinds = [
    (lambda: libc.msgget(0, 0o600), lambda at: libc.msgctl(at, 0, None)),
    (lambda: libc.semget(0, 1, 0o600), lambda at: libc.semctl(at, 0, 0)),
]
numbers = None if listed else [number(*kind) for kind in kinds]
def left():
    global numbers
    if listed:
        # The first line of each only names its columns.
        for kind in ('shm', 'msg', 'sem'):
            with open('/proc/sysvipc/' + kind) as f:
                if len(f.read().splitlines()) > 1: return True
        return False
    before, numbers = numbers, [number(*kind) for kind in kinds]
    return any(now != then + 1 or now < 0 for now, then in zip(numbers, before))

LATER, FOUR = bytes(range(0x80, 0xC0)), bytes(range(0xF0))
# As the runner counts text: a letter is one, those of four bytes two.
letters = lambda chunk: len(chunk.translate(None, LATER)) + len(chunk.translate(None, FOUR))

def one(data):
    (in_r, in_w), (out_r, out_w), (err_r, err_w) = os.pipe(), os.pipe(), os.pipe()
    floor = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss + 1024
    began = time.monotonic()
    pid = os.fork()
    if pid == 0:
        try:
            if peak: trace(0, 0, None, None)
            # Without a namespace to end with, it goes when this process does.
            if not first: libc.prctl(1, ul(signal.SIGKILL))
            for s in deaf: signal.signal(s, signal.SIG_DFL)
            os.setsid()
            os.dup2(in_r, 0), os.dup2(out_w, 1), os.dup2(err_w, 2)
            resource.setrlimit(resource.RLIMIT_CPU, (cpu, cpu + 1))
            if space: resource.setrlimit(resource.RLIMIT_AS, (space, space))
            os.execv(program, argv)
        except OSError as e:
            os.write(2, (str(e) + '\n').encode())
        finally:
            os._exit(127)
    os.close(in_r), os.close(out_w), os.close(err_w)
    os.set_blocking(in_w, False)
    said, sent, size, raw, held, begun, ended, late, full = {out_r: [], err_r: []}, 0, 0, 0, 0, False, None, False, False
    poll = select.poll()
    for fd in (woken, out_r, err_r): poll.register(fd, select.POLLIN)
    poll.register(in_w, select.POLLOUT)
    reading, writing, until = {out_r, err_r}, True, began + limit
    while True:
        # How the program itself stands: as the meter (METER), without waiting, and not for ever should it stop again and again.
        while ended is None and time.monotonic() < until:
            got, status, usage = os.wait4(pid, os.WNOHANG)
            if got == 0: break
            if not os.WIFSTOPPED(status):
                ended = (status, usage, int((time.monotonic() - began) * 1000))
                clear(pid)
                # With nobody left to write, what is still in the pipes is there at once.
                until = time.monotonic() + 2
                break
            pass_on = os.WSTOPSIG(status)
            if not begun:
                begun, pass_on = True, 0
                trace(0x4200, pid, None, 0x100040)
            elif status >> 16 == 6:
                try:
                    with open('/proc/%d/status' % pid) as f:
                        held = max([int(l.split()[1]) for l in f if l.startswith('VmHWM:')] or [0])
                except (OSError, ValueError):
                    pass
                # Let go, as the meter does.
                trace(17, pid, None, None)
                continue
            trace(7, pid, None, pass_on)
        if ended is not None and not reading: break
        wait = until - time.monotonic()
        if wait <= 0:
            late = ended is None
            break
        for fd, _ in poll.poll(wait * 1000 + 1):
            if fd == woken:
                try: os.read(woken, 4096)
                except BlockingIOError: pass
            elif fd == in_w:
                try: sent += os.write(in_w, data[sent:sent + 65536])
                except BlockingIOError: continue
                except BrokenPipeError: sent = len(data)
                if sent >= len(data):
                    writing = False
                    poll.unregister(in_w), os.close(in_w)
            else:
                chunk = os.read(fd, 65536)
                if chunk:
                    said[fd].append(chunk)
                    size += letters(chunk)
                    raw += len(chunk)
                else:
                    poll.unregister(fd)
                    reading.discard(fd)
        # Bytes that are no text are no letters here; at most three make one, so nothing under the cap is ever stopped by the second.
        if size > cap or raw > 3 * cap:
            full = True
            break
    if ended is None: clear(pid)
    if writing: os.close(in_w)
    os.close(out_r), os.close(err_r)
    out, err = b''.join(said[out_r]), b''.join(said[err_r])
    how = {'late': late, 'full': full, 'ran': int((time.monotonic() - began) * 1000), 'out': len(out), 'err': len(err)}
    if ended is not None:
        status, usage, how['ran'] = ended
        # A program that kept this process from looking (stopped it, or took its processor) has had no more time for it.
        how['late'] = how['ran'] > job['timeMs'] + 50
        # What it started and waited for counts too, where that is more than the driver's own share.
        most = usage.ru_maxrss if not peak or usage.ru_maxrss > floor else 0
        how.update(held=max(held, most), cpu=int((usage.ru_utime + usage.ru_stime) * 1000), signal=os.WTERMSIG(status) if os.WIFSIGNALED(status) else 0, code=os.WEXITSTATUS(status) if os.WIFEXITED(status) else 0)
    return json.dumps(how).encode() + b'\n' + out + err

while True:
    asked = wire.readline()
    if not asked: os._exit(0)
    frame = memoryview(one(wire.read(int(asked))))
    while frame: frame = frame[os.write(3, frame):]
    # Without a namespace of its own, what is there is the machine's.
    if first and left(): os._exit(0)
    fresh()
`;

/** What DRIVER says of one test. */
interface Report {
  /** Stopped by the driver at the time limit, or at the output cap. */
  readonly late: boolean;
  readonly full: boolean;
  readonly ran: number;
  readonly out: number;
  readonly err: number;
  /** How the program ended by itself; none of these where it did not. */
  readonly held?: number;
  readonly cpu?: number;
  readonly signal?: number;
  readonly code?: number;
}

/** The driver keeps each test's time itself. This, beyond it, is for one that no longer answers. */
const SILENT_MS = 5_000;

export interface SessionOptions {
  readonly cwd: string;
  readonly limits: Limits;
  /** As `contained`'s: limit the program's address space, and read a native program's own peak memory. */
  readonly addressSpace: boolean;
  readonly reservedMb?: number | undefined;
  readonly peak: boolean;
  readonly slot: Slot | null;
}

export class Session {
  readonly #child: ChildProcess;
  readonly #closed: Promise<void>;
  readonly #limits: Limits;
  readonly #slot: Slot | null;
  readonly #stop: () => void;
  #over = false;
  #chunks: Buffer[] = [];
  #size = 0;
  #heard: () => void = () => undefined;

  /** The sandbox for `argv`, its directory holding what was built. It starts the program only when asked to (`run`). */
  constructor(argv: readonly string[], options: SessionOptions) {
    const { limits, slot } = options;
    this.#limits = limits;
    this.#slot = slot;
    // The limits that count per process, processor time and address space, are the program's: the driver sets them for it.
    const command = sandboxed([], { limits, addressSpace: false, slot, measure: true, driver: DRIVER, process: { ...ORDINARY, cpuSeconds: 3600 } });
    this.#child = spawn(command[0]!, command.slice(1), { cwd: options.cwd, env: runEnvironment(options.cwd), detached: true, stdio: ["pipe", "ignore", "ignore", "pipe"] });
    this.#closed = new Promise((resolve) => {
      const over = () => {
        this.#over = true;
        this.#heard();
        resolve();
      };
      this.#child.once("error", over);
      this.#child.once("close", over);
    });
    this.#stop = stopper(this.#child, slot);
    this.#child.stdin!.on("error", () => undefined);
    this.#child.stdio[3]!.on("data", (chunk: Buffer) => {
      this.#chunks.push(chunk);
      this.#size += chunk.length;
      this.#heard();
    });
    const job = { argv, timeMs: limits.timeMs, cap: OUTPUT_CAP, cpuSeconds: cpuSeconds(limits), spaceBytes: options.addressSpace ? (limits.memoryMb + (options.reservedMb ?? 0)) * 1024 * 1024 : 0, peak: options.peak };
    this.#child.stdin!.write(`${JSON.stringify(job)}\n`);
  }

  /** Whether it has ended: before the next test, where it could not clear up after the last. */
  get over(): boolean {
    return this.#over;
  }

  /** The program's run on one input; null when the session ended under it, and this test has had no run that counts. */
  async run(input: string): Promise<Outcome | null> {
    if (this.#over) return null;
    const data = Buffer.from(input);
    this.#child.stdin!.write(`${data.length}\n`);
    this.#child.stdin!.write(data);
    const timer = setTimeout(this.#stop, this.#limits.timeMs + SILENT_MS);
    const began = performance.now();
    let overMemory = false;
    const unwatch =
      this.#slot === null
        ? () => undefined
        : watchMemory(this.#slot, this.#limits, () => {
            overMemory = true;
            this.#stop();
          });
    try {
      const report = await this.#read();
      if (report === null) {
        // Stopped with the whole sandbox, and the driver in it, who would have said the rest.
        if (!overMemory) return null;
        return { exitCode: null, signal: null, stdout: "", stderr: "", timeMs: Math.round(performance.now() - began), cpuMs: null, memoryKb: null, timedOut: false, outputExceeded: false, overMemory };
      }
      const { how, stdout, stderr } = report;
      // Counted as `contained` counts: what is no text is a letter for each byte or so.
      const full = how.full || stdout.length + stderr.length > OUTPUT_CAP;
      const ended = how.code !== undefined && how.signal !== undefined && !how.late && !full;
      return {
        exitCode: ended && how.signal === 0 ? how.code! : null,
        signal: ended && how.signal !== 0 ? signalName(how.signal!) : null,
        stdout,
        stderr,
        timeMs: how.ran,
        cpuMs: ended ? (how.cpu ?? null) : null,
        memoryKb: ended && how.held !== 0 ? (how.held ?? null) : null,
        timedOut: how.late,
        outputExceeded: full,
        // What it said came before the stop did: it ended by itself.
        overMemory: false,
      };
    } finally {
      unwatch();
      clearTimeout(timer);
    }
  }

  /** Ends it, and waits until it has. What the slot still owns is the caller's to `sweep`. */
  async end(): Promise<void> {
    this.#child.stdin!.end();
    const timer = setTimeout(this.#stop, 500);
    await this.#closed;
    clearTimeout(timer);
  }

  async #read(): Promise<{ readonly how: Report; readonly stdout: string; readonly stderr: string } | null> {
    let how: Report | null = null;
    let at = 0;
    for (;;) {
      if (how === null) {
        const head = this.#whole();
        const line = head.indexOf(10);
        if (line >= 0) {
          try {
            how = JSON.parse(head.toString("utf8", 0, line)) as Report;
          } catch {
            // Not the driver's own word: nothing after it is either.
            this.#stop();
            return null;
          }
          at = line + 1;
          // The driver's own cap, and what it had read of each stream when it saw it passed. (Not a constant of this
          // module: execute.ts, which has the cap, imports this one, and either may be read first.)
          if (how.out + how.err > 3 * OUTPUT_CAP + 2 * 65_536) {
            this.#stop();
            return null;
          }
        }
      }
      if (how !== null && this.#size >= at + how.out + how.err) {
        const all = this.#whole();
        const middle = at + how.out;
        this.#chunks = [];
        this.#size = 0;
        return { how, stdout: text(all.subarray(at, middle)), stderr: text(all.subarray(middle, middle + how.err)) };
      }
      if (this.#over) return null;
      await new Promise<void>((resolve) => (this.#heard = resolve));
    }
  }

  #whole(): Buffer {
    if (this.#chunks.length !== 1) this.#chunks = [Buffer.concat(this.#chunks)];
    return this.#chunks[0]!;
  }
}

/** Bytes as `contained` reads a stream. */
const text = (bytes: Buffer): string => {
  const letters = new StringDecoder("utf8");
  return letters.write(bytes) + letters.end();
};
