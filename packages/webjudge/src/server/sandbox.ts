import { spawn, spawnSync, type ChildProcess, type SpawnOptions } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { SERVER_REQUEST_MS, type ServerSent } from "@parikshaa/core";
import { sandboxed, SlotUnclean, type SandboxOptions, type Slot } from "@parikshaa/runner";
import { control } from "@parikshaa/mongo-lite";
import { eachLine, type Called } from "./call.js";
import { DATABASE, packageLinks, TEXT_BYTES, type Program, type Room, type Stage } from "./stage.js";

/**
 * A submission's sandbox: one set of fresh namespaces (network, processes, IPC, mounts), kept by a first process of ours,
 * which every other joins. In it the learner's program, the caller and the database each have a uid of their own, no
 * capability and the run's seccomp filter (packages/runner). The judge, the checks and the token stay outside.
 *
 * - The network is a loopback and nothing else.
 * - `/tmp` is a small disk of the submission's own, in memory: full means full for this program alone, and all of it is
 *   gone with the namespaces. The learner's uid may write in the project's folder there and nowhere else.
 * - The other folders anyone may write in (`/dev/shm`, `/var/tmp`, `/run/lock`) are empty and closed, the message queues shut, and every other
 *   mount is for reading: nothing passes from one submission to the next. It is what the runner gives each run (ROOM, packages/runner), which
 *   a process that joins these namespaces therefore does not get a second time.
 * - `/proc` shows the namespace's own processes.
 *
 * Only inside a gVisor container of ours, never on a machine anyone needs: it mounts (in a mount namespace of its own).
 */

/**
 * Not 3000 and 27017, the ones everybody writes: a program that has them in place of `process.env.PORT` and `MONGO_URL` would
 * pass here and fail wherever it is really run (and on a writer's machine, whose ports change).
 */
const PORT = 4318;
const DATABASE_PORT = 27381;
/** Where a server that does not read `process.env.PORT` most often stands. */
const USUAL_PORTS = [3000, 8080, 5000, 8000, 4000, 3001] as const;
/** Outside the project's folder, and the database's uid alone may read it. */
const SEED = "/tmp/seed.json";
const DIR = "/tmp/project";
/** What the disk holds, in all; what one file may; what the program and all it starts may make their own of memory (`memoryOf`). */
const DISK_MB = 64;
const FILE_BYTES = 16 * 1024 * 1024;
export const MEMORY_MB = 192;
/** Of that, the heap of one Node process. */
const HEAP_MB = 128;
const PROCESS = { files: 256, processes: 64, fileBytes: FILE_BYTES, cpuSeconds: 10 } as const;
/** How often a program's memory is looked at. */
const WATCH_MS = 100;
/** What a helper or the caller has beyond the time the learner's own program may take. */
const SLACK_MS = 10_000;

/** Beside a slot's own uid, which is the learner's program's. */
export const callerOf = (slot: Slot): Slot => ({ uid: slot.uid + 1000, gid: slot.gid + 1000 });
export const databaseOf = (slot: Slot): Slot => ({ uid: slot.uid + 2000, gid: slot.gid + 2000 });

/**
 * The namespaces' first process: it mounts, brings the loopback up (gVisor's is up already, Linux's is not), says so, then
 * waits for the judge to close its input and reaps what others leave. With its end the kernel ends every process in there.
 */
const holderOf = (diskMb: number): string => [
  "import ctypes, errno, fcntl, os, signal, socket, struct, sys",
  "libc = ctypes.CDLL(None, use_errno=True)",
  "def mount(kind, at, options, flags=2 | 4):",
  "    if libc.mount(kind, at, kind, ctypes.c_ulong(flags), options) != 0:",
  "        sys.exit('mount %s: %s' % (at.decode(), os.strerror(ctypes.get_errno())))",
  "if os.getpid() != 1:",
  "    sys.exit('not the first process of a namespace')",
  "def listed():",
  "    with open('/proc/self/mounts') as f:",
  "        return [(l.split(' ')[1].encode().decode('unicode_escape').encode('latin1'), l.split(' ')[3].split(',')) for l in f]",
  "stood = listed()",
  "places = [b'/tmp', b'/dev/shm', b'/var/tmp', b'/run/lock', b'/run/shm']",
  // The runs' own directories (`runDirectory`): covered, they would still be named in this list.
  "for at, _ in reversed(stood):",
  "    if any(at.startswith(p + b'/') for p in places) and libc.umount2(at, 2) != 0:",
  "        no = ctypes.get_errno()",
  // A submission beside this one ended meanwhile: its directory went, and with it the mount.
  "        if no not in (errno.ENOENT, errno.EINVAL) or any(at == still for still, _ in listed()):",
  "            sys.exit('umount %s: %s' % (at.decode(), os.strerror(no)))",
  `mount(b'tmpfs', b'/tmp', b'size=${diskMb}m,nr_inodes=${diskMb * 256},mode=0755')`,
  "for at in places[1:]:",
  "    if os.path.isdir(at) and os.path.realpath(at) == at:",
  "        mount(b'tmpfs', at, b'size=1m,mode=0755')",
  // Whatever else is mounted for writing is for reading in here.
  "for at, how in stood:",
  "    if 'ro' not in how and at != b'/dev/mqueue' and not any((at + b'/').startswith(p + b'/') for p in [b'/proc', b'/sys'] + places):",
  "        mount(b'', at, None, 32 | 4096 | 1 | sum(f for n, f in (('nosuid', 2), ('nodev', 4), ('noexec', 8)) if n in how))",
  "if os.path.isdir('/dev/mqueue'):",
  "    mount(b'tmpfs', b'/dev/mqueue', b'size=4k,mode=555', 1 | 2 | 4 | 8)",
  "mount(b'proc', b'/proc', None, 2 | 4 | 8)",
  "s = socket.socket()",
  "flags = struct.unpack('16sH14x', fcntl.ioctl(s, 0x8913, struct.pack('16sH14x', b'lo', 0)))[1]",
  "if not flags & 1:",
  "    fcntl.ioctl(s, 0x8914, struct.pack('16sH14x', b'lo', flags | 1))",
  "s.close()",
  "signal.signal(signal.SIGCHLD, signal.SIG_IGN)",
  "os.write(1, b'ready\\n')",
  "while os.read(0, 4096):",
  "    pass",
].join("\n");

/** The project's folder made new, by root while nothing of the learner's runs; its files are then written as the learner. */
const FRESH = [
  "import json, os, shutil, sys",
  "job = json.load(sys.stdin)",
  "at, uid, gid = job['dir'], job['uid'], job['gid']",
  "if os.path.lexists(at):",
  "    shutil.rmtree(at)",
  "os.mkdir(at, 0o755)",
  "os.chown(at, uid, gid)",
  "os.setgroups([])",
  "os.setresgid(gid, gid, gid)",
  "os.setresuid(uid, uid, uid)",
  "for path, text in job['files'].items():",
  "    os.makedirs(os.path.dirname(os.path.join(at, path)), exist_ok=True)",
  "    with open(os.path.join(at, path), 'w', encoding='utf-8', newline='', errors='replace') as f:",
  "        f.write(text)",
  "if job.get('modules'):",
  "    os.symlink(job['modules'], os.path.join(at, 'node_modules'))",
  "else:",
  "    os.mkdir(os.path.join(at, 'node_modules'))",
  "if job.get('copy'):",
  "    shutil.copytree(job['copy'][0], os.path.join(at, job['copy'][1]), copy_function=shutil.copyfile)",
  "for name, folder in job['links'].items():",
  "    os.symlink(folder, os.path.join(at, 'node_modules', name))",
  "os.write(1, b'done')",
].join("\n");

/**
 * The first process of a program's own namespace, as the learner's uid and under its limits: it starts the program, hands
 * it SIGTERM, reaps what it leaves and ends as it ended (128 and the signal's number for a signal). What is still running
 * then has a moment to finish writing, and ends with the namespace.
 */
const FIRST = [
  "import os, signal, sys, time",
  `os.chdir('${DIR}')`,
  "pid = os.fork()",
  "if pid == 0:",
  "    try:",
  "        os.execvp(sys.argv[1], sys.argv[1:])",
  "    except OSError as e:",
  "        os.write(2, ('%s: %s\\n' % (sys.argv[1], e.strerror)).encode())",
  "        os._exit(127)",
  "signal.signal(signal.SIGTERM, lambda *_: os.kill(pid, signal.SIGTERM))",
  "while True:",
  "    done, status = os.waitpid(-1, 0)",
  "    if done == pid:",
  "        break",
  "until = time.monotonic() + 0.3",
  "try:",
  "    while time.monotonic() < until:",
  "        if os.waitpid(-1, os.WNOHANG)[0] == 0:",
  "            time.sleep(0.02)",
  "except ChildProcessError:",
  "    pass",
  "os._exit(os.WEXITSTATUS(status) if os.WIFEXITED(status) else 128 + os.WTERMSIG(status))",
].join("\n");

/** The seed, for the database alone. */
const SOW = [
  "import os, sys",
  "uid, gid = int(sys.argv[1]), int(sys.argv[2])",
  `if os.path.lexists('${SEED}'):`,
  `    os.unlink('${SEED}')`,
  `fd = os.open('${SEED}', os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o400)`,
  "os.fchown(fd, uid, gid)",
  "with os.fdopen(fd, 'wb') as f:",
  "    f.write(sys.stdin.buffer.read())",
  "os.write(1, b'done')",
].join("\n");

/** One file as the learner's uid may read it: a file only, never a pipe or a device, and never past the limit. */
const READ = [
  "import os, stat, sys",
  "try:",
  "    fd = os.open(sys.argv[1], os.O_RDONLY | os.O_NONBLOCK | os.O_NOFOLLOW)",
  "except OSError:",
  "    sys.exit(3)",
  "if not stat.S_ISREG(os.fstat(fd).st_mode):",
  "    sys.exit(3)",
  `left = ${TEXT_BYTES}`,
  "while left > 0:",
  "    chunk = os.read(fd, min(left, 65536))",
  "    if not chunk:",
  "        break",
  "    left -= len(chunk)",
  "    while chunk:",
  "        chunk = chunk[os.write(1, chunk):]",
].join("\n");

const ENV = { PATH: "/usr/local/bin:/usr/bin:/bin", HOME: "/tmp", LANG: "C.UTF-8" } as const;

/**
 * Each process of a sandbox leads a session of its own. In the judge's, one that a learner's program stops would bring the
 * kernel's SIGHUP on the whole group when its parent ends: on the judge too.
 */
const APART = { detached: true, stdio: ["pipe", "pipe", "pipe"] } satisfies SpawnOptions;

/** The living processes of a uid, with the pages each holds. From the judge's own /proc, which shows those of the namespaces too. */
function processesOf(uid: number): { readonly pid: number; readonly pages: number }[] {
  const out: { pid: number; pages: number }[] = [];
  for (const pid of readdirSync("/proc")) {
    if (!/^\d+$/.test(pid)) continue;
    try {
      if (statSync(`/proc/${pid}`).uid !== uid) continue;
      // After the name, which may hold spaces and brackets: the state, and as the 22nd the pages held.
      const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
      const fields = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
      if (fields[0] !== "Z" && fields[0] !== "X") out.push({ pid: Number(pid), pages: Number(fields[21]) });
    } catch {
      // It ended meanwhile.
    }
  }
  return out;
}
/**
 * What of a process's memory is its own, in KB, from its smaps: all but the files of the image it has mapped to read, Node's
 * own program above all (some 110 MB, one copy for every process, which gVisor counts to each). What it can write, what
 * stands under `/tmp` and what it shares without a file is counted.
 */
function ownKb(smaps: string): number {
  let kb = 0;
  let counts = true;
  for (const line of smaps.split("\n")) {
    const head = /^[0-9a-f]+-[0-9a-f]+ (\S{4}) \S+ \S+ \d+ *(.*)$/.exec(line);
    if (head !== null) counts = head[1]!.includes("w") || !head[2]!.startsWith("/") || /^\/(?:tmp|dev|proc)\/| \(deleted\)$/.test(head[2]!);
    else if (counts && line.startsWith("Rss:")) kb += Number.parseInt(line.slice(4), 10);
  }
  return kb;
}
/** The longest a look at the maps may take, and the most it may read: a program can make its own list very long. */
const MAPS = { timeout: 2_000, maxBuffer: 64 * 1024 * 1024 } as const;
/**
 * The smaps of a uid's processes, each by its number. The kernel shows one to its own uid, or to a root that may trace every
 * process (SYS_PTRACE), which the judge's container may not. So a helper of ours reads them as that uid. It stands outside
 * the program's namespaces, which can neither see it nor signal it. One that could not be read is not in the answer.
 */
function smapsOf(uid: number, gid: number, pids: readonly number[]): Map<number, string> {
  // `-v` names each file it could open, on a line that no line of a smaps can look like: those begin with an address or a word and a colon.
  const { stdout, error, signal: ended } = spawnSync("head", ["-v", "-c", String(MAPS.maxBuffer), ...pids.map((pid) => `/proc/${pid}/smaps`)], { ...MAPS, cwd: "/", env: ENV, uid, gid, encoding: "latin1", killSignal: "SIGKILL" });
  // Cut short, the last would look smaller than it is.
  if (error !== undefined || ended !== null) return new Map();
  const parts = stdout.split(/^==> \/proc\/(\d+)\/smaps <==$/m);
  const out = new Map<number, string>();
  for (let i = 1; i < parts.length; i += 2) out.set(Number(parts[i]), parts[i + 1]!);
  return out;
}
const MB = 4096 / 1024 / 1024;
/** What a uid's processes have made their own of memory, in MB. */
export function memoryOf({ uid, gid }: Slot): number {
  const held = processesOf(uid);
  if (held.length === 0) return 0;
  const maps = smapsOf(uid, gid, held.map((p) => p.pid));
  const living = new Set(processesOf(uid).map((p) => p.pid));
  // One that ended meanwhile holds nothing. One that lives and could not be read is counted whole.
  return held.reduce((n, { pid, pages }) => {
    const smaps = maps.get(pid) ?? "";
    return n + (smaps.includes("Rss:") ? ownKb(smaps) / 1024 : living.has(pid) ? pages * MB : 0);
  }, 0);
}
/**
 * Whether they are over a limit, asked many times a second: the exact count is dear, so it is taken again only when what they
 * hold in all has grown enough since the last one to pass the limit.
 */
function overMemory(slot: Slot, limitMb: number): () => boolean {
  let last = { held: 0, own: 0 };
  return () => {
    const held = processesOf(slot.uid).reduce((n, p) => n + p.pages, 0) * MB;
    // From the least since then: what an ended process gave back must not hide what another takes.
    last.held = Math.min(last.held, held);
    if (last.own + held - last.held <= limitMb) return false;
    last = { held, own: memoryOf(slot) };
    return last.own > limitMb;
  };
}

const signal = (pid: number, name: NodeJS.Signals) => {
  try {
    process.kill(pid, name);
  } catch {
    // Already gone.
  }
};
/** A process's children, oldest first. */
function childrenOf(parent: number): number[] {
  const out: number[] = [];
  for (const pid of readdirSync("/proc")) {
    if (!/^\d+$/.test(pid)) continue;
    try {
      const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
      if (Number(stat.slice(stat.lastIndexOf(")") + 2).split(" ")[1]) === parent) out.push(Number(pid));
    } catch {
      // It ended meanwhile.
    }
  }
  return out.sort((x, y) => x - y);
}
/** The first process of a program's own namespace, below `nsenter` and `unshare`; 0 while it is not there yet. */
const firstOf = (child: ChildProcess): number => (child.pid === undefined ? 0 : (childrenOf(childrenOf(child.pid)[0] ?? -1)[0] ?? 0));

/** Ends a joined process with all it started: the kernel ends a namespace whole when its first process ends. */
function endWhole(child: ChildProcess): void {
  if (child.pid === undefined || child.exitCode !== null || child.signalCode !== null) return;
  const outer = childrenOf(child.pid)[0];
  const first = outer === undefined ? undefined : childrenOf(outer)[0];
  for (const pid of [first, outer, child.pid]) if (pid !== undefined) signal(pid, "SIGKILL");
}

/** A helper of ours run to its end: what it wrote and how it ended. */
function finish(argv: readonly string[], input: string, ms: number): Promise<{ readonly code: number | null; readonly out: Buffer; readonly err: string }> {
  return new Promise((resolve) => {
    const child = spawn(argv[0]!, argv.slice(1), { cwd: "/", env: ENV, ...APART });
    const chunks: Buffer[] = [];
    let err = "";
    const timer = setTimeout(() => {
      for (const pid of child.pid === undefined ? [] : childrenOf(child.pid)) signal(pid, "SIGKILL");
      endWhole(child);
      child.stdout.destroy();
      child.stderr.destroy();
    }, ms);
    child.stdout.on("data", (c: Buffer) => chunks.push(c));
    child.stderr.on("data", (c: Buffer) => (err = (err + c.toString("utf8")).slice(-1000)));
    child.stdin.on("error", () => undefined).end(input);
    child.once("error", (error) => (clearTimeout(timer), resolve({ code: null, out: Buffer.alloc(0), err: error.message })));
    child.once("close", (code) => (clearTimeout(timer), resolve({ code, out: Buffer.concat(chunks), err })));
  });
}

/** One line of a process's output, or null when it ended or `ms` went by first. */
const firstLine = (child: ChildProcess, ms: number): Promise<string | null> =>
  new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), ms);
    child.stdout!.once("data", (c: Buffer) => (clearTimeout(timer), resolve(c.toString("utf8"))));
    child.once("close", () => (clearTimeout(timer), resolve(null)));
  });

class Caller {
  readonly child: ChildProcess;
  readonly #waiting = new Map<number, (said: unknown) => void>();
  #next = 1;
  #said = "";
  readonly ready: Promise<boolean>;

  constructor(command: readonly string[]) {
    this.child = spawn(command[0]!, command.slice(1), { cwd: "/", env: ENV, ...APART });
    this.child.stderr!.on("data", (c: Buffer) => (this.#said = (this.#said + c.toString("utf8")).slice(-1000)));
    this.child.stdin!.on("error", () => undefined);
    this.ready = new Promise((resolve) => {
      this.#waiting.set(0, () => resolve(true));
      this.child.once("close", () => resolve(false)).once("error", () => resolve(false));
    });
    eachLine(this.child.stdout!, (line) => {
      const { id, said } = JSON.parse(line) as { id: number; said: unknown };
      this.#waiting.get(id)?.(said);
      this.#waiting.delete(id);
    });
  }

  said(): string {
    return this.#said.trim().slice(-300) || "it said nothing";
  }

  /** Null when the caller itself has not answered in time: the learner's program has the machine to itself. */
  ask(order: object, ms: number): Promise<unknown> {
    if (this.child.exitCode !== null || this.child.signalCode !== null) return Promise.reject(new Error(`The caller stopped: ${this.said()}`));
    const id = this.#next++;
    return new Promise((resolve) => {
      const timer = setTimeout(() => (this.#waiting.delete(id), resolve(null)), ms);
      this.#waiting.set(id, (said) => (clearTimeout(timer), resolve(said)));
      this.child.stdin!.write(`${JSON.stringify({ id, ...order })}\n`);
    });
  }
}

/** `room`: for a project that needs more than a small server does. */
export async function sandboxStage({ slot }: SandboxOptions, room?: Room): Promise<Stage> {
  if (slot === null) throw new Error("A server's sandbox needs root, to give each part a uid of its own");
  const holder = spawn("unshare", ["--mount", "--net", "--ipc", "--uts", "--pid", "--fork", "--kill-child", "--", "python3", "-I", "-S", "-c", holderOf(room?.diskMb ?? DISK_MB)], { cwd: "/", env: ENV, ...APART });
  let said = "";
  holder.stderr.on("data", (c: Buffer) => (said = (said + c.toString("utf8")).slice(-1000)));
  holder.stdin.on("error", () => undefined);
  const port = room?.port ?? PORT;
  const memoryMb = room?.memoryMb ?? MEMORY_MB;
  const own = room?.process ?? PROCESS;
  const keeper = databaseOf(slot);
  const uids = [slot, callerOf(slot), keeper];
  let database: ChildProcess | null = null;
  /** The programs of the check in hand. */
  const programs = new Set<ChildProcess>();
  const end = async (who: Slot) => {
    if (who === slot) for (const child of programs) endWhole(child);
    if (who === keeper && database !== null) endWhole(database);
    // Killed is not yet gone: a slow machine takes a moment over many.
    for (let i = 0; processesOf(who.uid).length > 0; i++) {
      if (i === 200) throw new SlotUnclean(who.uid);
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  };
  const close = async () => {
    if (holder.exitCode !== null || holder.signalCode !== null) return;
    const ended = new Promise<void>((resolve) => holder.once("close", () => resolve()));
    // The namespaces' first process: with it the kernel ends whatever is left in there, and drops the disk.
    for (const pid of childrenOf(holder.pid ?? -1)) signal(pid, "SIGKILL");
    const late = setTimeout(() => holder.kill("SIGKILL"), 1_000);
    await ended;
    clearTimeout(late);
    for (const each of uids) await end(each);
  };
  const ready = await firstLine(holder, 10_000);
  const inside = childrenOf(holder.pid ?? -1)[0] ?? 0;
  if (ready?.trim() !== "ready" || inside <= 1) {
    await close();
    throw new Error(`The server sandbox did not start: ${said.trim() || "it said nothing"}`);
  }

  const as = (who: Slot, argv: readonly string[], limits: { readonly files: number; readonly processes: number; readonly fileBytes: number; readonly cpuSeconds: number }, driver?: string): string[] =>
    sandboxed(argv, { limits: { timeMs: 60_000, memoryMb }, addressSpace: false, slot: who, join: inside, process: limits, ...(driver === undefined ? {} : { measure: true, driver }) });
  const asRoot = (argv: readonly string[]): string[] => ["nsenter", "-t", String(inside), "--mount", "--net", "--ipc", "--uts", "--pid", "--", ...argv];

  // Its processor time is what it needs to ask, and it asks for a whole submission.
  const caller = new Caller(as(callerOf(slot), [process.execPath, "--max-old-space-size=128", fileURLToPath(new URL("./call-child.js", import.meta.url))], { files: 128, processes: 64, fileBytes: 0, cpuSeconds: 60 }));
  if (!(await caller.ready)) {
    await close();
    throw new Error(`The caller did not start in the server sandbox: ${caller.said()}`);
  }

  return {
    port,
    dir: DIR,
    async fresh(files, packages) {
      await Promise.all([end(slot), end(keeper)]);
      const made = await finish(asRoot(["python3", "-I", "-S", "-c", FRESH]), JSON.stringify({ dir: DIR, uid: slot.uid, gid: slot.gid, files, links: packageLinks(packages), modules: room?.modules, copy: room?.copy }), SLACK_MS);
      if (made.out.toString("utf8") !== "done") throw new Error(`The project's folder could not be made: ${made.err.trim().slice(-300)}`);
    },
    async read(path) {
      const { code, out } = await finish(as(slot, ["python3", "-I", "-S", "-c", READ, `${DIR}/${path}`], { ...PROCESS, processes: PROCESS.processes + 8 }), "", SERVER_REQUEST_MS);
      return code === 0 ? out.toString("utf8") : null;
    },
    spawn(argv, env) {
      const [program, ...rest] = argv;
      // Python has no heap of its own to bound: what it takes is watched as every program's is (`overMemory`).
      const command = as(slot, program === process.execPath ? [program, `--max-old-space-size=${room?.heapMb ?? HEAP_MB}`, ...rest] : argv, own, FIRST);
      const child = spawn(command[0]!, command.slice(1), { cwd: "/", env: { ...env }, ...APART });
      programs.add(child);
      child.once("close", () => programs.delete(child));
      let over: "memory" | null = null;
      const kill = () => endWhole(child);
      const isOver = overMemory(slot, memoryMb);
      const watch = setInterval(() => {
        if (!isOver()) return;
        over = "memory";
        kill();
      }, WATCH_MS);
      child.once("exit", () => clearInterval(watch)).once("error", () => clearInterval(watch));
      return { child, stop: () => {
        const first = firstOf(child);
        if (first > 0) signal(first, "SIGTERM");
      }, kill, over: () => over };
    },
    async elsewhere() {
      for (const usual of USUAL_PORTS) if ((await caller.ask({ port: usual }, SLACK_MS)) !== null) return usual;
      return null;
    },
    async listening() {
      const at = await caller.ask({ port }, SLACK_MS);
      return at === "127.0.0.1" || at === "::1" ? at : null;
    },
    async send(host, requests: readonly ServerSent[]) {
      const said = await caller.ask({ port, host, requests }, SERVER_REQUEST_MS + SLACK_MS);
      return said === null ? requests.map((): Called => ({ failed: "slow", detail: "" })) : (said as Called[]);
    },
    async database(seed) {
      const sown = await finish(asRoot(["python3", "-I", "-S", "-c", SOW, String(keeper.uid), String(keeper.gid)]), JSON.stringify(seed), SLACK_MS);
      if (sown.out.toString("utf8") !== "done") throw new Error(`The seed could not be written: ${sown.err.trim().slice(-300)}`);
      const main = fileURLToPath(new URL("./main.js", import.meta.resolve("@parikshaa/mongo-lite")));
      // Told what to find by the pipe alone; the learner's program may only speak to its port.
      const command = as(keeper, [process.execPath, "--max-old-space-size=160", main, "--port", String(DATABASE_PORT), "--db", DATABASE, "--seed", SEED, "--control"], { files: 256, processes: 64, fileBytes: 0, cpuSeconds: 20 });
      database = spawn(command[0]!, command.slice(1), { cwd: "/", env: ENV, ...APART });
      return control(database, DATABASE);
    },
    close,
  };
}
