import { spawn, spawnSync } from "node:child_process";
import { chmod, chown, mkdtemp, rm, writeFile } from "node:fs/promises";
import { constants as osConstants } from "node:os";
import { join } from "node:path";
import { accepts, EXACT, splitResult, type Checker } from "./judge.js";
import { SPECS, type Language } from "./languages.js";

/**
 * Running untrusted code (ROADMAP §4).
 *
 * Candidate code is hostile by assumption: it will read the filesystem, open
 * sockets, fork until the machine stops and loop forever. Every run is wrapped,
 * outermost first, in:
 *
 *   unshare   a fresh network namespace (no interfaces but a dead loopback),
 *             and fresh IPC, UTS and PID namespaces. `--kill-child` ties the
 *             candidate's process tree to the wrapper's lifetime.
 *   prlimit   CPU seconds, process count, file size, open files and — where the
 *             language allows it — address space.
 *   setpriv   drop from root to this slot's own unprivileged uid, with no
 *             supplementary groups and no way to regain privileges.
 *   seccomp   a filter of the run's own (NO_NAMESPACES, below) that refuses
 *             the calls that make namespaces or mounts, plus a few others
 *             candidate code has no use for.
 *
 * plus a wall-clock timeout that kills the process group, an output cap, a
 * clean environment, and a private 0700 working directory that is deleted
 * afterwards. Because each concurrent slot has its own uid, cleanup can kill
 * *every* process that uid owns — which catches a fork bomb that escaped its
 * process group, and means concurrent runs cannot signal or read each other.
 *
 * None of this is a kernel boundary: a kernel exploit walks through all of it.
 * That boundary is gVisor, which the runner's container runs under in
 * production and which `main.ts` refuses to start without. This layer is what
 * makes the ordinary attacks fail cheaply and legibly, inside that boundary.
 *
 * Under gVisor, `unshare` needs CAP_SYS_ADMIN in gVisor's own kernel, which
 * Docker does not give a container by default: the runner's container is
 * started with it (docker-compose.yml, deploy/aws/…/parikshaa-start). Without
 * it every run fails with "unshare: unshare failed: Operation not permitted"
 * (staging, 1 Dec 2026). It gives nothing on the host, and candidate code never
 * holds it: `setpriv` leaves the slot's uid with no capabilities and
 * no_new_privs, so no setuid program in the image can give them back.
 *
 * The grant has one cost, which the seccomp layer pays back. Docker builds the
 * container's seccomp profile from its capabilities: with CAP_SYS_ADMIN the
 * profile also allows unshare, setns, clone with namespace flags, clone3,
 * mount and the new mount API, bpf, perf_event_open, syslog and a few more,
 * for every process in the container, candidate code included. Current runsc
 * enforces that profile inside the sandbox (its --oci-seccomp, on by default
 * and not to be turned off), and gVisor lets any process that is not chrooted
 * make a user namespace and, inside it, mount and network namespaces of its
 * own. So each run installs its own filter, after setpriv, that refuses those
 * calls again, as Docker's profile does for a container without
 * CAP_SYS_ADMIN. `main.ts` runs one probe through this same wrapper before it
 * serves (`selftest.ts`), and refuses to start unless the probe holds no
 * capability, has no_new_privs, and cannot make a user namespace.
 *
 * Without root (development, most CI), the namespace, uid and filter steps are
 * skipped, and so is the process-count limit, which would count
 * every process the developer's own user runs. `main.ts` will not serve like
 * that unless told explicitly that isolation is off.
 */

export interface TestCase {
  readonly id: string;
  /** Given to the program on standard input. */
  readonly input: string;
  /** What standard output must be, compared after normalising line endings and trailing space. */
  readonly expected: string;
}

export interface Limits {
  /** Wall-clock per test. */
  readonly timeMs: number;
  readonly memoryMb: number;
}

export interface RunRequest {
  readonly language: Language;
  readonly source: string;
  readonly tests: readonly TestCase[];
  readonly limits?: Partial<Limits>;
  /** How an output is judged. Exact, forgiving line endings and trailing space, when absent. */
  readonly checker?: Checker;
  /**
   * Set for a function question: the program prints this, then the function's
   * result. Only what follows it is judged; what precedes it is the program's
   * own output. See `splitResult`.
   */
  readonly resultMarker?: string;
  /**
   * Keep each test's whole standard output (up to the 1 MiB a stream may
   * produce) instead of the few kilobytes a report needs: for a content upload,
   * whose gates take a reference's output as the expected one and a generator's
   * as a test's input.
   */
  readonly fullOutput?: boolean;
}

export type TestStatus =
  | "passed"
  | "wrong_answer"
  | "time_limit"
  | "memory_limit"
  | "runtime_error"
  | "output_limit"
  /** The question's own checker program failed: the question's fault, not the candidate's. */
  | "checker_error";

export interface TestResult {
  readonly id: string;
  readonly status: TestStatus;
  readonly timeMs: number;
  /** Peak resident memory, in kilobytes; null when it could not be measured. */
  readonly memoryKb: number | null;
  /** Truncated to a few kilobytes: enough to show a candidate what went wrong. */
  readonly stdout: string;
  readonly stderr: string;
  /** For a function question: what the function returned, as JSON; null when it returned nothing. */
  readonly result?: string | null;
  /** What a custom checker said about the output, if it said anything. */
  readonly checkerMessage?: string;
}

export type RunResult =
  | { readonly compiled: false; readonly compileOutput: string }
  | { readonly compiled: true; readonly tests: readonly TestResult[] };

/** Who a run executes as, when the runner has root to drop from. */
export interface Slot {
  readonly uid: number;
  readonly gid: number;
}

export interface SandboxOptions {
  /** Where per-run working directories are made. */
  readonly workRoot: string;
  /** The slot's uid to run as; null when the runner is not root. */
  readonly slot: Slot | null;
}

export const DEFAULT_LIMITS: Limits = { timeMs: 2000, memoryMb: 256 };
export const MAX_LIMITS: Limits = { timeMs: 10_000, memoryMb: 1024 };

const COMPILE_LIMITS: Limits = { timeMs: 30_000, memoryMb: 1024 };
export const CHECKER_LIMITS: Limits = { timeMs: 5_000, memoryMb: 512 };
/** Most a single stream may produce before the run is stopped. */
const OUTPUT_CAP = 1024 * 1024;
/** Most of a stream kept for the report. */
const REPORT_CAP = 4096;
const MAX_FILE_BYTES = 16 * 1024 * 1024;
const MAX_PROCESSES = 128;
const MAX_OPEN_FILES = 64;

export const clampLimits = (limits: Partial<Limits> | undefined): Limits => ({
  timeMs: Math.min(Math.max(limits?.timeMs ?? DEFAULT_LIMITS.timeMs, 100), MAX_LIMITS.timeMs),
  memoryMb: Math.min(Math.max(limits?.memoryMb ?? DEFAULT_LIMITS.memoryMb, 32), MAX_LIMITS.memoryMb),
});

export const truncate = (text: string, cap = REPORT_CAP): string =>
  text.length <= cap ? text : `${text.slice(0, cap)}\n… (${text.length - cap} more characters)`;

interface Outcome {
  /** The program's exit code; null when a signal ended it. */
  readonly exitCode: number | null;
  /** The signal that ended the program, by name ("SIGFPE"); null when it exited. */
  readonly signal: string | null;
  readonly stdout: string;
  readonly stderr: string;
  readonly timeMs: number;
  /** Processor time the program used, from the meter; null when it was not measured. */
  readonly cpuMs: number | null;
  readonly memoryKb: number | null;
  readonly timedOut: boolean;
  readonly outputExceeded: boolean;
}

/**
 * The meter: the innermost wrapper of a test run. It starts the program as its
 * child, waits for it, and reports on descriptor 3, which the program itself
 * never gets, one line: the child's peak resident memory (KiB), the time it ran
 * and the processor time it used (ms), its exit code, and the signal that
 * ended it (0 for none). The meter then exits with the child's code, or 128 +
 * the signal's number, as a shell reports it.
 *
 * It once died of the child's signal instead, so that the outcome read as it
 * would without it. That failed twice. In a slot's run the meter is process 1
 * of the run's own PID namespace (unshare --pid --fork starts it), and the
 * kernel drops a signal that process 1 sends itself without a handler: the
 * meter lived on and exited 0, so a division by zero, an abort() or a segfault
 * read as a normal exit and was judged on its output, as a wrong answer. And
 * Python cannot reset SIGKILL's handler, so a program stopped at the
 * processor-time limit read as the meter's own crash, a runtime error. The
 * report holds in every case, so `contained` takes how the program ended from
 * it, and from the wrapper's own status only when there is no report.
 */
const METER = [
  "import os, sys, time, resource",
  "resource.setrlimit(resource.RLIMIT_CORE, (0, 0))",
  "argv = sys.argv[1:]",
  "t0 = time.monotonic()",
  "pid = os.fork()",
  "if pid == 0:",
  "    os.close(3)",
  "    try:",
  "        os.execvp(argv[0], argv)",
  "    except OSError as e:",
  "        os.write(2, (str(e) + '\\n').encode())",
  "        os._exit(127)",
  "_, status, usage = os.wait4(pid, 0)",
  "elapsed = int((time.monotonic() - t0) * 1000)",
  "cpu = int((usage.ru_utime + usage.ru_stime) * 1000)",
  "sig = os.WTERMSIG(status) if os.WIFSIGNALED(status) else 0",
  "code = 128 + sig if sig else os.WEXITSTATUS(status)",
  "os.write(3, ('%d %d %d %d %d\\n' % (usage.ru_maxrss, elapsed, cpu, code, sig)).encode())",
  "os._exit(code)",
].join("\n");

/** A signal's name from its number on this machine, as the meter reports it. */
const signalName = (signal: number): string =>
  Object.entries(osConstants.signals).find(([, n]) => n === signal)?.[0] ?? `signal ${signal}`;

/**
 * The run's own seccomp filter, installed after setpriv and inherited by
 * everything the run starts (python3 is in every runner image).
 *
 * It refuses what Docker's default profile allows only to a container with
 * CAP_SYS_ADMIN (moby/profiles seccomp/default.json): unshare, setns, clone
 * with a namespace flag, mount and the new mount API, bpf, perf_event_open,
 * syslog, quotactl, sethostname and setdomainname, fanotify_init,
 * lookup_dcookie and the lsm_* calls; and pivot_root and the kernel keyring,
 * which that profile never allows. clone3 says ENOSYS, as in that profile, so
 * glibc's threads and posix_spawn fall back to clone, whose flags the filter
 * can read. EPERM for the rest, and for any other architecture's calls.
 *
 * The numbers are each machine's own (x86_64 and aarch64, the runners' two).
 * A failure says "seccomp: …", as util-linux's tools name themselves.
 */
const NO_NAMESPACES = [
  "import ctypes, os, struct, sys",
  "def _filter():",
  "    arch, clone, clone3, denied = {",
  "        'x86_64': (0xC000003E, 56, 435, (272, 308, 165, 166, 155, 321, 298, 103, 179, 443, 170, 171, 300, 212,",
  "                                         428, 429, 430, 431, 432, 433, 442, 459, 460, 461, 248, 249, 250)),",
  "        'aarch64': (0xC00000B7, 220, 435, (97, 268, 40, 39, 41, 280, 241, 116, 60, 443, 161, 162, 262, 18,",
  "                                           428, 429, 430, 431, 432, 433, 442, 459, 460, 461, 217, 218, 219)),",
  "    }.get(os.uname().machine) or sys.exit('seccomp: no filter for this machine: ' + os.uname().machine)",
  "    LD, JEQ, JGE, JSET, RET = 0x20, 0x15, 0x35, 0x45, 0x06",
  "    ALLOW, EPERM, ENOSYS = 0x7FFF0000, 0x00050001, 0x00050026",
  "    prog = [(LD, 0, 0, 4), (JEQ, 1, 0, arch), (RET, 0, 0, EPERM), (LD, 0, 0, 0),",
  "            (JGE, 0, 1, 0x40000000), (RET, 0, 0, EPERM), (JEQ, 0, 1, clone3), (RET, 0, 0, ENOSYS)]",
  "    for nr in denied:",
  "        prog += [(JEQ, 0, 1, nr), (RET, 0, 0, EPERM)]",
  "    # clone: refused when its flags (the low word of the first argument) hold any CLONE_NEW*.",
  "    prog += [(JEQ, 0, 3, clone), (LD, 0, 0, 16), (JSET, 0, 1, 0x7E020000), (RET, 0, 0, EPERM), (RET, 0, 0, ALLOW)]",
  "    code = b''.join(struct.pack('=HBBI', *op) for op in prog)",
  "    class Prog(ctypes.Structure):",
  "        _fields_ = [('len', ctypes.c_ushort), ('filter', ctypes.c_char_p)]",
  "    libc, ul = ctypes.CDLL(None, use_errno=True), ctypes.c_ulong",
  "    if libc.prctl(38, ul(1), ul(0), ul(0), ul(0)) != 0 or libc.prctl(22, ul(2), ctypes.byref(Prog(len(prog), code)), ul(0), ul(0)) != 0:",
  "        sys.exit('seccomp: could not install the filter: ' + os.strerror(ctypes.get_errno()))",
  "_filter()",
].join("\n");

/** After the filter, the program itself, when the meter does not start it. */
const EXEC = [
  "argv = sys.argv[1:]",
  "try:",
  "    os.execvp(argv[0], argv)",
  "except OSError as e:",
  "    os.write(2, ('seccomp: failed to execute %s: %s\\n' % (argv[0], e.strerror)).encode())",
  "    os._exit(127)",
].join("\n");

/**
 * The processor-time limit of a run, a second over its wall-clock limit: the
 * wall clock stops a single-threaded program first. prlimit sets the soft and
 * hard limit alike, so the kernel stops a program that reaches it with
 * SIGKILL, not SIGXCPU (`failure` tells that SIGKILL from others by the
 * processor time the meter saw).
 */
const cpuSeconds = (limits: Limits): number => Math.ceil(limits.timeMs / 1000) + 1;

let meterAvailable: boolean | undefined;
/** Whether the meter can run here: it needs python3, which every runner image has. */
const canMeasure = (): boolean => (meterAvailable ??= spawnSync("python3", ["-c", ""]).status === 0);

export interface WrapOptions {
  readonly limits: Limits;
  /** Limit the address space too; not for a JVM, which reserves far more than it uses. */
  readonly addressSpace: boolean;
  readonly slot: Slot | null;
  /** Start the program under the meter. */
  readonly measure?: boolean;
}

/**
 * The command line one run executes: `argv` inside every layer the slot
 * allows, outermost first (see the top of this file). Every run, and the
 * probe `main.ts` runs at start (`selftest.ts`), is wrapped by this alone, so
 * the probe tests exactly what candidate code gets.
 */
export function sandboxed(argv: readonly string[], options: WrapOptions): string[] {
  const { limits, slot } = options;
  return [
    ...(slot === null ? [] : ["unshare", "--net", "--ipc", "--uts", "--pid", "--fork", "--kill-child", "--"]),
    "prlimit",
    `--cpu=${cpuSeconds(limits)}`,
    `--fsize=${MAX_FILE_BYTES}`,
    `--nofile=${MAX_OPEN_FILES}`,
    "--core=0",
    ...(slot === null ? [] : [`--nproc=${MAX_PROCESSES}`]),
    ...(options.addressSpace ? [`--as=${limits.memoryMb * 1024 * 1024}`] : []),
    "--",
    ...(slot === null
      ? []
      : ["setpriv", `--reuid=${slot.uid}`, `--regid=${slot.gid}`, "--clear-groups", "--no-new-privs", "--"]),
    // The filter and the meter share one Python, so a measured run starts no more of them than before.
    ...(slot === null
      ? options.measure === true
        ? ["python3", "-I", "-S", "-c", METER]
        : []
      : ["python3", "-I", "-S", "-c", `${NO_NAMESPACES}\n${options.measure === true ? METER : EXEC}`]),
    ...argv,
  ];
}

/**
 * `argv` under the run's seccomp filter alone, without the other layers: for
 * the filter's own tests, which need no root (an unprivileged process may
 * install a filter once it has no_new_privs, which the filter sets itself).
 */
export const underFilter = (argv: readonly string[]): string[] => ["python3", "-I", "-S", "-c", `${NO_NAMESPACES}\n${EXEC}`, ...argv];

/** Run one command inside every layer the options allow. */
function contained(
  argv: readonly string[],
  options: {
    readonly cwd: string;
    readonly stdin: string;
    readonly limits: Limits;
    readonly addressSpace: boolean;
    readonly slot: Slot | null;
    /** Report peak memory and run time through the meter. */
    readonly measure?: boolean;
  },
): Promise<Outcome> {
  const { limits, slot } = options;
  const measure = options.measure === true && canMeasure();
  const wrapper = sandboxed(argv, { limits, addressSpace: options.addressSpace, slot, measure });

  return new Promise((resolve) => {
    const started = process.hrtime.bigint();
    const child = spawn(wrapper[0]!, wrapper.slice(1), {
      cwd: options.cwd,
      // Nothing of the runner's own environment — no token, no proxy settings,
      // no JAVA_TOOL_OPTIONS — reaches candidate code.
      env: { PATH: process.env["PATH"] ?? "/usr/local/bin:/usr/bin:/bin", HOME: options.cwd, TMPDIR: options.cwd, LANG: "C.UTF-8" },
      detached: true,
      stdio: measure ? ["pipe", "pipe", "pipe", "pipe"] : ["pipe", "pipe", "pipe"],
    });

    let metered = "";
    if (measure) child.stdio[3]?.on("data", (chunk: Buffer) => (metered += chunk.toString("utf8")));

    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let outputExceeded = false;
    const killGroup = () => {
      try {
        if (child.pid !== undefined) process.kill(-child.pid, "SIGKILL");
      } catch {
        // Already gone.
      }
    };

    const timer = setTimeout(() => {
      timedOut = true;
      killGroup();
    }, limits.timeMs);

    const collect = (which: "stdout" | "stderr") => (chunk: Buffer) => {
      if (which === "stdout") stdout += chunk.toString("utf8");
      else stderr += chunk.toString("utf8");
      if (stdout.length + stderr.length > OUTPUT_CAP && !outputExceeded) {
        outputExceeded = true;
        killGroup();
      }
    };
    child.stdout.on("data", collect("stdout"));
    child.stderr.on("data", collect("stderr"));

    // A program that exits without reading its input closes the pipe; that is
    // the program's business, not an error in the runner.
    child.stdin.on("error", () => undefined);
    child.stdin.end(options.stdin);

    child.on("error", (error) => {
      stderr += `\n${error.message}`;
    });
    child.on("close", (exitCode, signal) => {
      clearTimeout(timer);
      const wall = Number((process.hrtime.bigint() - started) / 1_000_000n);
      const report = /^(\d+) (\d+) (\d+) (\d+) (\d+)$/.exec(metered.trim())?.slice(1).map(Number);
      if (report === undefined) {
        // No meter, or it was killed before it could report (the time limit,
        // the output cap): the wrapper's own status is all there is.
        resolve({ exitCode, signal, stdout, stderr, timeMs: wall, cpuMs: null, memoryKb: null, timedOut, outputExceeded });
        return;
      }
      const [maxRssKb, ranMs, cpuMs, code, killedBy] = report as [number, number, number, number, number];
      resolve({
        // How the program ended, as the meter saw it: see METER for why not the wrapper's status.
        exitCode: killedBy === 0 ? code : null,
        signal: killedBy === 0 ? null : signalName(killedBy),
        stdout,
        stderr,
        // The meter's own clock leaves out the wrappers' start-up.
        timeMs: ranMs,
        cpuMs,
        memoryKb: maxRssKb,
        timedOut,
        outputExceeded,
      });
    });
  });
}

/** What each language says when it runs out of memory. */
export const OUT_OF_MEMORY = /MemoryError|std::bad_alloc|OutOfMemoryError|heap out of memory|Cannot allocate memory/;
/** What each language says when its call stack overflows: a runtime error, however much memory the run held. */
export const STACK_OVERFLOW = /StackOverflowError|RecursionError|Maximum call stack size exceeded/;

/**
 * A crashed run's verdict: a memory limit when the program said it ran out of
 * memory, or used nearly all it may without saying its stack overflowed (a
 * JVM's -Xss stack counts in its peak memory); a runtime error otherwise.
 */
export const crashVerdict = (said: string, nearCap: boolean): "memory_limit" | "runtime_error" =>
  OUT_OF_MEMORY.test(said) || (nearCap && !STACK_OVERFLOW.test(said)) ? "memory_limit" : "runtime_error";

/**
 * Whether the kernel stopped the program at the processor-time limit: SIGXCPU
 * at a soft limit, or SIGKILL at the hard one (prlimit sets both alike) once
 * the program has used that much processor time. A program with several
 * threads gets there before the wall clock runs out.
 */
const atCpuLimit = (outcome: Outcome, limits: Limits): boolean =>
  outcome.signal === "SIGXCPU" ||
  (outcome.signal === "SIGKILL" && outcome.cpuMs !== null && outcome.cpuMs >= cpuSeconds(limits) * 1000 - 100);

/**
 * How a run ended, before its output is judged; null when it ended normally.
 *
 * Time and output first: the runner itself stopped those. Then the program's
 * own end: a non-zero exit or a death by any other signal (a division by zero,
 * an abort, a segfault) is a runtime error, or a memory limit when the program
 * said it ran out of memory or used nearly all it may.
 */
function failure(outcome: Outcome, limits: Limits): TestStatus | null {
  if (outcome.outputExceeded) return "output_limit";
  if (outcome.timedOut || atCpuLimit(outcome, limits)) return "time_limit";
  if (outcome.exitCode === 0 && outcome.signal === null) return null;
  const nearCap = outcome.memoryKb !== null && outcome.memoryKb >= limits.memoryMb * 1024 * 0.9;
  return crashVerdict(outcome.stderr, nearCap);
}

/** What the common deadly signals mean, in a learner's words. */
const SIGNAL_MEANING: Readonly<Record<string, string>> = {
  SIGFPE: "an arithmetic error, such as a division by zero",
  SIGSEGV: "an invalid memory access, such as a stack overflow from deep recursion, a null pointer or an index far out of range",
  SIGABRT: "the program aborted, as an uncaught C++ exception, std::bad_alloc, a failed assert or abort() does",
  SIGBUS: "an invalid memory access",
  SIGILL: "an illegal instruction",
  SIGKILL: "the program was killed, as happens when it runs out of memory",
};

/**
 * A line for the end of a test's stderr, saying how the program ended when it
 * cannot say so itself: the signal that killed it (a shell prints "Floating
 * point exception"; the runner has no shell), the processor-time limit, or a
 * non-zero exit code with nothing printed. Empty for every other end.
 */
function endNote(outcome: Outcome, status: TestStatus, limits: Limits): string {
  if (outcome.timedOut || outcome.outputExceeded) return "";
  if (status === "time_limit") return `Stopped at the processor-time limit of ${cpuSeconds(limits)} s (${outcome.signal ?? "killed"}).`;
  if (outcome.signal !== null) {
    const meaning = SIGNAL_MEANING[outcome.signal];
    return `Killed by signal ${outcome.signal}${meaning === undefined ? "" : `: ${meaning}`}.`;
  }
  if (outcome.exitCode !== null && outcome.exitCode !== 0 && outcome.stderr.trim() === "") return `Exited with code ${outcome.exitCode}.`;
  return "";
}

/** `stderr`, cut to a report's size, with the note on how the program ended after it. */
const withNote = (stderr: string, note: string): string => {
  const kept = truncate(stderr, 2048);
  if (note === "") return kept;
  return `${kept}${kept === "" || kept.endsWith("\n") ? "" : "\n"}${note}\n`;
};

/**
 * Kill everything the slot's uid owns, until it owns nothing.
 *
 * One pass is not enough against a fork bomb: `pkill` kills a snapshot while
 * the survivors keep forking, and processes that are dying still show for a
 * moment. So it stops them all first — a stopped process cannot fork — then
 * kills, and repeats until the uid has no processes left. The slot is not
 * reused until this returns, which is what keeps one run from leaking into the
 * next.
 */
async function sweep(slot: Slot | null): Promise<void> {
  if (slot === null) return;
  const uid = String(slot.uid);
  for (let round = 0; round < 100; round++) {
    spawnSync("pkill", ["-STOP", "-u", uid]);
    spawnSync("pkill", ["-KILL", "-u", uid]);
    if (spawnSync("pgrep", ["-u", uid]).status !== 0) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  throw new Error(`Processes of uid ${uid} survived cleanup; this slot must not be reused`);
}

/**
 * Run a question's own checker on one output.
 *
 * In a directory of its own that the program never saw, holding only what is
 * written here, readable but not writable by the slot's uid — so nothing the
 * candidate's program left behind can stand in for the checker or the files it
 * reads. Python runs isolated (-I), so it imports nothing from that directory
 * either.
 */
async function check(
  source: string,
  test: TestCase,
  output: string,
  options: SandboxOptions,
): Promise<{ status: TestStatus; message: string }> {
  const dir = await mkdtemp(join(options.workRoot, "check-"));
  try {
    await chmod(dir, 0o755);
    const files: [string, string][] = [
      ["checker.py", source],
      ["input.txt", test.input],
      ["expected.txt", test.expected],
      ["output.txt", output],
    ];
    for (const [name, content] of files) await writeFile(join(dir, name), content, { mode: 0o644 });
    const outcome = await contained(["python3", "-I", "-S", "checker.py", "input.txt", "expected.txt", "output.txt"], {
      cwd: dir,
      stdin: "",
      limits: CHECKER_LIMITS,
      addressSpace: true,
      slot: options.slot,
    });
    await sweep(options.slot);
    const message = `${outcome.stdout}${outcome.stderr}`.trim();
    if (outcome.timedOut || outcome.outputExceeded || outcome.signal !== null) return { status: "checker_error", message };
    if (outcome.exitCode === 0) return { status: "passed", message };
    if (outcome.exitCode === 1) return { status: "wrong_answer", message };
    return { status: "checker_error", message };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

/** Build the program, then run it against each test in turn. */
export async function execute(request: RunRequest, options: SandboxOptions): Promise<RunResult> {
  const spec = SPECS[request.language];
  const limits = clampLimits(request.limits);
  if (options.slot !== null) {
    // Traversable but not listable: a slot uid can reach its own run directory
    // by name, but cannot discover anyone else's.
    await chmod(options.workRoot, 0o711);
  }
  const dir = await mkdtemp(join(options.workRoot, "run-"));

  try {
    await writeFile(join(dir, spec.file), request.source, { mode: 0o600 });
    if (options.slot !== null) {
      await chown(dir, options.slot.uid, options.slot.gid);
      await chown(join(dir, spec.file), options.slot.uid, options.slot.gid);
    }

    if (spec.compile !== undefined) {
      const built = await contained(spec.compile, {
        cwd: dir,
        stdin: "",
        limits: COMPILE_LIMITS,
        // Compilers are native; javac is a JVM and gets its heap from -J-Xmx.
        addressSpace: request.language !== "java",
        slot: options.slot,
      });
      await sweep(options.slot);
      if (built.exitCode !== 0 || built.timedOut) {
        const output = built.timedOut ? "Compilation took too long." : `${built.stderr}${built.stdout}`;
        return { compiled: false, compileOutput: truncate(output.trim(), 8192) };
      }
    }

    const checker = request.checker ?? EXACT;
    const marker = request.resultMarker;
    const tests: TestResult[] = [];
    for (const test of request.tests) {
      const outcome = await contained(spec.run(limits.memoryMb), {
        cwd: dir,
        stdin: test.input,
        limits,
        addressSpace: spec.addressSpaceLimit,
        slot: options.slot,
        measure: true,
      });
      await sweep(options.slot);

      const { printed, result } = marker === undefined ? { printed: outcome.stdout, result: null } : splitResult(outcome.stdout, marker);
      const judged = marker === undefined ? outcome.stdout : result;
      let status = failure(outcome, limits);
      let checkerMessage: string | undefined;
      if (status === null) {
        if (judged === null) status = "wrong_answer";
        else if (checker.kind === "custom") {
          const verdict = await check(checker.source, test, judged, options);
          status = verdict.status;
          checkerMessage = verdict.message;
        } else status = accepts(checker, test.expected, judged) ? "passed" : "wrong_answer";
      }
      tests.push({
        id: test.id,
        status,
        timeMs: outcome.timeMs,
        memoryKb: outcome.memoryKb,
        stdout: request.fullOutput === true ? printed : truncate(printed),
        stderr: withNote(outcome.stderr, endNote(outcome, status, limits)),
        ...(marker === undefined ? {} : { result: result === null ? null : truncate(result) }),
        ...(checkerMessage === undefined || checkerMessage === "" ? {} : { checkerMessage: truncate(checkerMessage, 1024) }),
      });
    }
    return { compiled: true, tests };
  } finally {
    await sweep(options.slot);
    await rm(dir, { recursive: true, force: true });
  }
}
