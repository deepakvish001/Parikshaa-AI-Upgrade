import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { SERVER_REQUEST_MS, type ServerSent } from "@parikshaa/core";
import { sandboxed, SlotUnclean, type SandboxOptions, type Slot } from "@parikshaa/runner";
import { eachLine, type Called } from "./call.js";
import { NO_DATABASE, packageLinks, TEXT_BYTES, type Program, type Room, type Stage } from "./stage.js";

/**
 * A submission's sandbox: one set of fresh namespaces (network, processes, IPC, mounts), kept by a first process of ours,
 * which every other joins. In it the learner's program, the caller and the database each have a uid of their own, no
 * capability and the run's seccomp filter (packages/runner). The judge, the checks and the token stay outside.
 *
 * - The network is a loopback and nothing else.
 * - `/tmp` is a small disk of the submission's own, in memory: full means full for this program alone, and all of it is
 *   gone with the namespaces. The learner's uid may write in the project's folder there and nowhere else.
 * - `/proc` shows the namespace's own processes.
 *
 * Only inside a gVisor container of ours, never on a machine anyone needs: it mounts (in a mount namespace of its own).
 */

const PORT = 3000;
const DIR = "/tmp/project";
/** What the disk holds, in all; what one file may; what the program and all it starts may use of memory. */
const DISK_MB = 64;
const FILE_BYTES = 16 * 1024 * 1024;
export const MEMORY_MB = 256;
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
  "import ctypes, fcntl, os, signal, socket, struct, sys",
  "libc = ctypes.CDLL(None, use_errno=True)",
  "def mount(kind, at, options):",
  "    if libc.mount(kind, at, kind, ctypes.c_ulong(2 | 4 if kind == b'tmpfs' else 2 | 4 | 8), options) != 0:",
  "        sys.exit('mount %s: %s' % (at.decode(), os.strerror(ctypes.get_errno())))",
  "if os.getpid() != 1:",
  "    sys.exit('not the first process of a namespace')",
  `mount(b'tmpfs', b'/tmp', b'size=${diskMb}m,mode=0755')`,
  "mount(b'tmpfs', b'/dev/shm', b'size=1m,mode=0755')",
  "mount(b'proc', b'/proc', None)",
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
/** What a uid's processes hold of memory together, in MB. */
export const memoryOf = (uid: number): number => (processesOf(uid).reduce((n, p) => n + p.pages, 0) * 4096) / 1024 / 1024;

const signal = (pid: number, name: NodeJS.Signals) => {
  try {
    process.kill(pid, name);
  } catch {
    // Already gone.
  }
};
/**
 * Ends all a uid has, as the runner's `sweep` does: every one stopped first, for a stopped process does not fork, and
 * again until none is left. `nsenter` stops itself when its child is stopped, and must go on to see it end.
 */
function endAll(uid: number, entered: Iterable<ChildProcess>): boolean {
  for (let round = 0; round < 100; round++) {
    // Until a look finds none it has not stopped: whoever forks is stopped with what it made.
    const stopped = new Set<number>();
    for (let look = 0; look < 50; look++) {
      const running = processesOf(uid).filter((p) => !stopped.has(p.pid));
      if (running.length === 0) break;
      for (const { pid } of running) signal(pid, "SIGSTOP"), stopped.add(pid);
    }
    for (const pid of stopped) signal(pid, "SIGKILL");
    for (const child of entered) if (child.pid !== undefined && child.exitCode === null && child.signalCode === null) signal(child.pid, "SIGCONT");
    if (stopped.size === 0) return true;
  }
  return false;
}

/** The process `nsenter` or `unshare` started, by its pid here. */
const inner = (child: ChildProcess): number[] => (child.pid === undefined ? [] : spawnSync("pgrep", ["-P", String(child.pid)], { encoding: "utf8" }).stdout.split("\n").filter(Boolean).map(Number));

/** A helper of ours run to its end: what it wrote and how it ended. */
function finish(argv: readonly string[], input: string, ms: number): Promise<{ readonly code: number | null; readonly out: Buffer; readonly err: string }> {
  return new Promise((resolve) => {
    const child = spawn(argv[0]!, argv.slice(1), { cwd: "/", env: ENV, stdio: ["pipe", "pipe", "pipe"] });
    const chunks: Buffer[] = [];
    let err = "";
    const timer = setTimeout(() => {
      for (const pid of inner(child)) signal(pid, "SIGKILL");
      child.kill("SIGKILL");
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
    this.child = spawn(command[0]!, command.slice(1), { cwd: "/", env: ENV, stdio: ["pipe", "pipe", "pipe"] });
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
  const holder = spawn("unshare", ["--mount", "--net", "--ipc", "--uts", "--pid", "--fork", "--kill-child", "--", "python3", "-I", "-S", "-c", holderOf(room?.diskMb ?? DISK_MB)], { cwd: "/", env: ENV, stdio: ["pipe", "pipe", "pipe"] });
  let said = "";
  holder.stderr.on("data", (c: Buffer) => (said = (said + c.toString("utf8")).slice(-1000)));
  holder.stdin.on("error", () => undefined);
  const memoryMb = room?.memoryMb ?? MEMORY_MB;
  const own = room?.process ?? PROCESS;
  const uids = [slot, callerOf(slot), databaseOf(slot)];
  /** Every `nsenter` of ours that may still wait for its process. */
  const entered = new Set<ChildProcess>();
  const enter = (child: ChildProcess) => (entered.add(child), child.once("close", () => entered.delete(child)));
  /**
   * On a busy machine `nsenter` may stop itself only after `endAll` has sent its last SIGCONT, and would then stand for ever, and with it
   * whoever waits for its end. So it is told again until it is gone.
   */
  const release = () => {
    // Those there are now: never the caller, nor a program started after this.
    const going = [...entered].filter((child) => child !== caller?.child);
    const nudge = setInterval(() => {
      const left = going.filter((child) => child.pid !== undefined && child.exitCode === null && child.signalCode === null);
      for (const child of left) signal(child.pid!, "SIGCONT");
      if (left.length === 0) clearInterval(nudge);
    }, 50);
  };
  let caller: Caller | undefined;
  const end = (who: Slot) => {
    release();
    if (!endAll(who.uid, entered)) throw new SlotUnclean(who.uid);
  };
  const close = async () => {
    if (holder.exitCode !== null || holder.signalCode !== null) return;
    const ended = new Promise<void>((resolve) => holder.once("close", () => resolve()));
    // The namespaces' first process: with it the kernel ends whatever is left in there, and drops the disk.
    for (const pid of inner(holder)) signal(pid, "SIGKILL");
    const late = setTimeout(() => holder.kill("SIGKILL"), 1_000);
    await ended;
    clearTimeout(late);
    for (const each of uids) end(each);
  };
  const ready = await firstLine(holder, 10_000);
  const inside = inner(holder)[0] ?? 0;
  if (ready?.trim() !== "ready" || inside <= 1) {
    await close();
    throw new Error(`The server sandbox did not start: ${said.trim() || "it said nothing"}`);
  }

  const as = (who: Slot, argv: readonly string[], limits: { readonly files: number; readonly processes: number; readonly fileBytes: number; readonly cpuSeconds: number }): string[] =>
    sandboxed(argv, { limits: { timeMs: 60_000, memoryMb }, addressSpace: false, slot: who, join: inside, process: limits });
  const asRoot = (argv: readonly string[]): string[] => ["nsenter", "-t", String(inside), "--mount", "--net", "--ipc", "--uts", "--pid", "--", ...argv];

  // Its processor time is what it needs to ask, and it asks for a whole submission.
  caller = new Caller(as(callerOf(slot), [process.execPath, "--max-old-space-size=128", fileURLToPath(new URL("./call-child.js", import.meta.url))], { files: 128, processes: 64, fileBytes: 0, cpuSeconds: 60 }));
  enter(caller.child);
  const asked = caller;
  if (!(await asked.ready)) {
    await close();
    throw new Error(`The caller did not start in the server sandbox: ${caller.said()}`);
  }

  return {
    port: PORT,
    dir: DIR,
    async fresh(files, packages) {
      end(slot);
      const made = await finish(asRoot(["python3", "-I", "-S", "-c", FRESH]), JSON.stringify({ dir: DIR, uid: slot.uid, gid: slot.gid, files, links: packageLinks(packages), modules: room?.modules, copy: room?.copy }), SLACK_MS);
      if (made.out.toString("utf8") !== "done") throw new Error(`The project's folder could not be made: ${made.err.trim().slice(-300)}`);
    },
    async read(path) {
      const { code, out } = await finish(as(slot, ["python3", "-I", "-S", "-c", READ, `${DIR}/${path}`], { ...PROCESS, processes: PROCESS.processes + 8 }), "", SERVER_REQUEST_MS);
      return code === 0 ? out.toString("utf8") : null;
    },
    spawn(argv, env) {
      const [node, ...rest] = argv;
      const command = as(slot, ["env", `--chdir=${DIR}`, node!, `--max-old-space-size=${room?.heapMb ?? MEMORY_MB / 2}`, ...rest], own);
      const child = spawn(command[0]!, command.slice(1), { cwd: "/", env: { ...env }, stdio: ["pipe", "pipe", "pipe"] });
      enter(child);
      let over: "memory" | null = null;
      const kill = () => (release(), void endAll(slot.uid, entered));
      const watch = setInterval(() => {
        if (memoryOf(slot.uid) <= memoryMb) return;
        over = "memory";
        kill();
      }, WATCH_MS);
      child.once("exit", () => clearInterval(watch)).once("error", () => clearInterval(watch));
      return { child, stop: () => inner(child).forEach((pid) => signal(pid, "SIGTERM")), kill, over: () => over };
    },
    async listening() {
      const at = await asked.ask({ port: PORT }, SLACK_MS);
      return at === "127.0.0.1" || at === "::1" ? at : null;
    },
    async send(host, requests: readonly ServerSent[]) {
      const said = await asked.ask({ port: PORT, host, requests }, SERVER_REQUEST_MS + SLACK_MS);
      return said === null ? requests.map((): Called => ({ failed: "slow", detail: "" })) : (said as Called[]);
    },
    database: () => Promise.reject(new Error(NO_DATABASE)),
    close,
  };
}
