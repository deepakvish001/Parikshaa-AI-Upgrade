import { spawn, spawnSync } from "node:child_process";
import { constants as fsConstants } from "node:fs";
import { chmod, chown, lstat, mkdir, mkdtemp, open, readdir, readFile, rm, rmdir, writeFile, type FileHandle } from "node:fs/promises";
import { constants as osConstants } from "node:os";
import { join } from "node:path";
import { StringDecoder } from "node:string_decoder";
import { accepts, EXACT, splitResult, type Checker } from "./judge.js";
import { SPECS, WEB, type Language } from "./languages.js";

/**
 * Running untrusted code (ROADMAP §4).
 *
 * Candidate code is hostile by assumption: it will read the filesystem, open
 * sockets, fork until the machine stops and loop forever. Every run is wrapped,
 * outermost first, in:
 *
 *   unshare   a fresh network namespace (no interfaces but a dead loopback),
 *             and fresh mount, IPC, UTS and PID namespaces. `--kill-child` ties
 *             the candidate's process tree to the wrapper's lifetime.
 *   room      in the new mount namespace, an empty place of the run's own over
 *             each one that every run could otherwise write in (/tmp, /var/tmp,
 *             /dev/shm, …), its own directory put back at its path, and a /proc
 *             of its own processes (ROOM, below). Gone with the run.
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
  /** `web` is the web judge's alone (packages/webjudge, `WebRoutedRunner`): this runner refuses it. */
  readonly language: Language | typeof WEB;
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
  /**
   * Run the tests one after another in one sandbox, each still a program started afresh, rather than in a sandbox each
   * (TOGETHER): the same results for less of the machine. For Python that the repository's content brings (a
   * generator, a reference making its expected outputs); taken only with `fullOutput` and without a checker, a marker
   * or a stop rule, and never for a learner's program. The first test that does not end well, and every one after it,
   * is run in a sandbox of its own as ever, so its verdict and words are the ones it always had.
   */
  readonly together?: boolean;
  /**
   * When to stop before the last test (`StopRule`): a contest's Submit (docs/learn/CONTEST.md §5.5) and the practice
   * judge's Submit, whose verdict needs only the first test that fails. Tests not run have no result. Absent: every
   * test runs, as a content upload's gates and an exam's partial marks need.
   */
  readonly stop?: StopRule;
}

/**
 * Most tests in one request: 100, as always; a request with a stop rule bounded by time (`stop.wallMs`, a contest's
 * Submit, docs/learn/CONTEST.md §5.5) may have up to 4,000, since it stops when its time is spent (server.ts refuses
 * anything else with 400). The API sends more than 100 without a wallMs in parts of at most 100 (service.ts).
 */
export const MAX_TESTS = 100;
export const MAX_TESTS_WITH_WALL = 4000;
/** The longest a stop rule's time may be: a minute and a half. */
export const MAX_WALL_MS = 90_000;

/**
 * When a run stops judging before its last test (the practice judge's Submit and a contest's, docs/learn/CONTEST.md
 * §5.5). A program that loops forever otherwise takes every test's whole time limit: 39 tests of 3 s outlived the
 * proxy in front of the API, and the learner got a 502, not a verdict (staging T3, 8 Dec 2026). The tests not run
 * have no result; the run says why it stopped (`stopped`) and that it left tests unrun (`stoppedEarly`).
 */
export interface StopRule {
  /** Stop once this many tests have failed (1: at the first, as ICPC judges). */
  readonly afterFailures?: number;
  /** IOI groups, 1-based ranges of the tests in order: a group's first failure skips the rest of that group. */
  readonly groups?: readonly { readonly from: number; readonly to: number }[];
  /**
   * The run's budget, wall clock from the moment the runner takes the request (the compile included). A test starts
   * only while its whole time limit still fits in what is left, so a program each of whose tests passes just inside
   * its limit cannot hold the judge (and the learner's request) for tests × limit: the run ends within `wallMs`, but
   * for the first test (which always runs), the moment a stopped program takes to end, and a custom checker's own
   * time. Time spent waiting for a slot is not in it.
   */
  readonly wallMs?: number;
  /** Stop once this many tests ran out of time (2 unless set). */
  readonly timeLimits?: number;
}

/**
 * Why a run stopped before its last test: as many tests failed as `stop.afterFailures` (or ran out of time as
 * `stop.timeLimits`) allows, or `stop.wallMs` ran out. Tests skipped in a failed IOI group are not a stop.
 */
export type StopReason = "failures" | "wall";

/** What a stop rule says before each test: run it, skip it (the rest of a failed group), or stop. */
export type StopStep = "run" | "skip" | "stop";

/**
 * A {@link StopRule} as the tests run: the runner asks {@link StopTracker.next} before each test and tells
 * {@link StopTracker.record} what it found. The API uses the same rule on what a runner without it (Judge0) gave back.
 */
export class StopTracker {
  readonly #rule: StopRule;
  readonly #started: number;
  readonly #now: () => number;
  /** The time a test may take: it starts only if that still ends inside `wallMs`. */
  readonly #testMs: number;
  #failures = 0;
  #timeLimits = 0;
  #skipThrough = -1;
  #done = false;
  /** Whether a test was left unrun: stopped, or skipped. */
  stoppedEarly = false;
  /** Why the run stopped before its last test, once it has. */
  stopped: StopReason | undefined;

  /**
   * `now` in milliseconds; `started` is when `wallMs` counts from (the runner's taking of the request), now unless
   * given; `testMs` is each test's time limit.
   */
  constructor(rule: StopRule, now: () => number = () => performance.now(), options: { readonly started?: number; readonly testMs?: number } = {}) {
    this.#rule = rule;
    this.#now = now;
    this.#started = options.started ?? now();
    this.#testMs = options.testMs ?? 0;
  }

  /** Before the 0-based test `index`. The first test always runs. */
  next(index: number): StopStep {
    if (this.#done) return this.#stop("failures");
    if (index > 0 && this.#rule.wallMs !== undefined) {
      const spent = this.#now() - this.#started;
      if (spent >= this.#rule.wallMs || spent + this.#testMs > this.#rule.wallMs) return this.#stop("wall");
    }
    if (index <= this.#skipThrough) {
      this.stoppedEarly = true;
      return "skip";
    }
    return "run";
  }

  /** What the 0-based test `index` was found to be. */
  record(index: number, status: TestStatus): void {
    if (status === "passed") return;
    this.#failures += 1;
    if (status === "time_limit") this.#timeLimits += 1;
    if (this.#rule.afterFailures !== undefined && this.#failures >= this.#rule.afterFailures) this.#done = true;
    if (this.#timeLimits >= (this.#rule.timeLimits ?? 2)) this.#done = true;
    const group = this.#rule.groups?.find((g) => index + 1 >= g.from && index + 1 <= g.to);
    if (group !== undefined) this.#skipThrough = Math.max(this.#skipThrough, group.to - 1);
  }

  #stop(reason: StopReason): "stop" {
    this.stoppedEarly = true;
    this.stopped = reason;
    return "stop";
  }
}

/**
 * The tests a stop rule would have run, of results a runner gave for every test (Judge0 runs them all at once): the
 * same rule, its time aside. Each result keeps its place by `index`.
 */
export function stopApplied<T extends { readonly status: TestStatus }>(results: readonly T[], rule: StopRule): { readonly ran: readonly { readonly index: number; readonly result: T }[]; readonly stoppedEarly: boolean } {
  const { wallMs: _wall, ...untimed } = rule;
  const tracker = new StopTracker(untimed, () => 0);
  const ran: { index: number; result: T }[] = [];
  for (let index = 0; index < results.length; index++) {
    const step = tracker.next(index);
    if (step === "stop") break;
    if (step === "skip") continue;
    ran.push({ index, result: results[index]! });
    tracker.record(index, results[index]!.status);
  }
  return { ran, stoppedEarly: tracker.stoppedEarly || ran.length < results.length };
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
  | {
      readonly compiled: true;
      /** The tests that ran, in order; with a stop rule, some may not have. */
      readonly tests: readonly TestResult[];
      /** Present only when the request's `stop` ended the run before its last test: why. */
      readonly stopped?: StopReason;
      /** With a stop rule: whether it left tests unrun (stopped, or skipped in a failed IOI group). */
      readonly stoppedEarly?: boolean;
    };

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
/** NumPy's linear algebra starts a thread, with a stack of address space, for every CPU it sees: one is enough for a test, and fits its limit. */
const ONE_THREAD = { OPENBLAS_NUM_THREADS: "1", OMP_NUM_THREADS: "1" } as const;
const MAX_OPEN_FILES = 64;

export const clampLimits = (limits: Partial<Limits> | undefined): Limits => ({
  timeMs: Math.min(Math.max(limits?.timeMs ?? DEFAULT_LIMITS.timeMs, 100), MAX_LIMITS.timeMs),
  memoryMb: Math.min(Math.max(limits?.memoryMb ?? DEFAULT_LIMITS.memoryMb, 32), MAX_LIMITS.memoryMb),
});

export const truncate = (text: string, cap = REPORT_CAP): string =>
  text.length <= cap ? text : `${text.slice(0, cap)}\n… (${text.length - cap} more characters)`;

/** The run could not be given places of its own (ROOM), so its program was not started: the runner's fault, never the program's. */
export class NoRoom extends Error {
  constructor(said: string) {
    super(`The run was not started: ${said}`);
    this.name = "NoRoom";
  }
}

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

/** Before a program's command, for the meter: read its peak memory as it ends, not what the kernel says after. */
const PEAK = "--peak";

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
 * it (`meterReport`), and from the wrapper's own status when there is none.
 *
 * The kernel's peak for a child starts at what the meter itself held when it
 * forked: 8 MB, and 36 as gVisor counts, so a small C program was always said to
 * use that. With PEAK the meter traces the program for one thing alone, a stop
 * as its first thread ends, and reads the peak of the program's own memory there
 * (VmHWM, which exec starts anew). What it could not see it reports as 0, never
 * as its own.
 *
 * The program runs as the meter's own uid, so the meter makes itself
 * undumpable before it starts it: the program can then neither trace the
 * meter nor take a copy of its descriptor 3 (pidfd_getfd, which the run's
 * filter allows), and so cannot write a report of its own. Python's own
 * SIGINT handler goes too: without a handler, process 1 of a namespace cannot
 * be signalled from inside it, so the program cannot stop the meter before it
 * reports. gVisor lets it: so the meter ignores every signal a program might
 * send it that can be ignored, and gives each back its default for the program.
 */
const METER = [
  "import ctypes, os, sys, time, resource, signal",
  "resource.setrlimit(resource.RLIMIT_CORE, (0, 0))",
  "# PR_SET_DUMPABLE (4) to 0: exec makes the program dumpable again, as ever.",
  "ctypes.CDLL(None).prctl(4, ctypes.c_ulong(0), ctypes.c_ulong(0), ctypes.c_ulong(0), ctypes.c_ulong(0))",
  "deaf = [signal.SIGINT, signal.SIGTERM, signal.SIGHUP, signal.SIGQUIT, signal.SIGUSR1, signal.SIGUSR2, signal.SIGALRM, signal.SIGABRT]",
  "for s in deaf: signal.signal(s, signal.SIG_IGN)",
  "argv = sys.argv[1:]",
  `peak = argv[0] == '${PEAK}'`,
  "if peak:",
  "    argv = argv[1:]",
  "    trace = ctypes.CDLL(None).ptrace",
  "    trace.restype, trace.argtypes = ctypes.c_long, [ctypes.c_long, ctypes.c_long, ctypes.c_void_p, ctypes.c_void_p]",
  "floor = resource.getrusage(resource.RUSAGE_SELF).ru_maxrss + 1024",
  "t0 = time.monotonic()",
  "pid = os.fork()",
  "if pid == 0:",
  "    if peak: trace(0, 0, None, None)",
  "    for s in deaf: signal.signal(s, signal.SIG_DFL)",
  "    os.close(3)",
  "    try:",
  "        os.execvp(argv[0], argv)",
  "    except OSError as e:",
  "        os.write(2, (str(e) + '\\n').encode())",
  "        os._exit(127)",
  "held, begun = 0, False",
  "while True:",
  "    _, status, usage = os.wait4(pid, 0)",
  "    if not os.WIFSTOPPED(status):",
  "        break",
  "    pass_on = os.WSTOPSIG(status)",
  "    if not begun:",
  "        # The stop of its exec: from here, only the end (PTRACE_O_TRACEEXIT), and it goes when the meter does (EXITKILL).",
  "        begun, pass_on = True, 0",
  "        trace(0x4200, pid, None, 0x100040)",
  "    elif status >> 16 == 6:",
  "        pass_on = 0",
  "        try:",
  "            with open('/proc/%d/status' % pid) as f:",
  "                held = max([int(line.split()[1]) for line in f if line.startswith('VmHWM:')] or [0])",
  "        except (OSError, ValueError):",
  "            pass",
  "    trace(7, pid, None, pass_on)",
  "# What it started and waited for counts too, where that is more than the meter's own share.",
  "most = usage.ru_maxrss if not peak or usage.ru_maxrss > floor else 0",
  "held = max(held, most)",
  "elapsed = int((time.monotonic() - t0) * 1000)",
  "cpu = int((usage.ru_utime + usage.ru_stime) * 1000)",
  "sig = os.WTERMSIG(status) if os.WIFSIGNALED(status) else 0",
  "code = 128 + sig if sig else os.WEXITSTATUS(status)",
  "os.write(3, ('%d %d %d %d %d\\n' % (held, elapsed, cpu, code, sig)).encode())",
  "os._exit(code)",
].join("\n");

/**
 * In the meter's place for `together`: a run's tests one after another inside the layers one run has (the namespaces,
 * the limits, the slot's uid, the filter), each a new process that starts the program anew. What wraps a run costs more
 * than a small Python program does, under gVisor most of all.
 *
 * On its input, a line of JSON: the command, the time for each test, the output cap and each test's input. On
 * descriptor 3, which no program gets, a frame a test: a line `<place> <stdout bytes> <stderr bytes> <peak KiB> <ms>`,
 * then the two streams. A test that exits other than with 0, runs out of time or writes past the cap gets no frame and
 * is the last: the runner takes it from there. After each test everything it left behind is killed, as the end of its
 * own namespace did: all but this process where it is process 1, else (development, without root) its process group; and
 * each file it left in the run's directory or, in a slot, in the run's own places goes, and the source is put back, so
 * each test starts as in a sandbox of its own. What cannot be cleared away ends it there: the rest get their own.
 * Undumpable and deaf to signals, as the meter.
 */
const TOGETHER = [
  "import ctypes, json, os, resource, select, signal, sys, time",
  "resource.setrlimit(resource.RLIMIT_CORE, (0, 0))",
  "ctypes.CDLL(None).prctl(4, ctypes.c_ulong(0), ctypes.c_ulong(0), ctypes.c_ulong(0), ctypes.c_ulong(0))",
  "deaf = [signal.SIGINT, signal.SIGTERM, signal.SIGHUP, signal.SIGQUIT, signal.SIGUSR1, signal.SIGUSR2, signal.SIGALRM, signal.SIGABRT]",
  "for s in deaf: signal.signal(s, signal.SIG_IGN)",
  "job = json.loads(sys.stdin.buffer.read())",
  "argv, limit, cap = job['argv'], job['timeMs'] / 1000, job['cap']",
  "def leftovers(pid):",
  "    try:",
  "        os.kill(-1, signal.SIGKILL) if os.getpid() == 1 else os.killpg(pid, signal.SIGKILL)",
  "    except (ProcessLookupError, PermissionError):",
  "        pass",
  "import stat",
  "places = ['.'] + ([p for p in ('/tmp', '/var/tmp', '/dev/shm', '/run/lock', '/run/shm') if os.path.isdir(p) and not os.path.islink(p)] if os.getpid() == 1 else [])",
  "source = {n: (open(n, 'rb').read(), os.stat(n).st_mode & 0o777) for n in os.listdir('.')}",
  "def drop(path):",
  "    if stat.S_ISDIR(os.lstat(path).st_mode):",
  "        os.chmod(path, 0o700)",
  "        for n in os.listdir(path): drop(path + '/' + n)",
  "        os.rmdir(path)",
  "    else:",
  "        os.unlink(path)",
  "def fresh():",
  "    os.chmod('.', 0o700)",
  "    for place in places:",
  "        for n in os.listdir(place):",
  "            # Not the run's own (the way to its directory): root's.",
  "            if os.lstat(place + '/' + n).st_uid == os.getuid(): drop(place + '/' + n)",
  "    for n, (data, mode) in source.items():",
  "        with open(n, 'xb') as f: f.write(data)",
  "        os.chmod(n, mode)",
  "def one(data):",
  "    (in_r, in_w), (out_r, out_w), (err_r, err_w) = os.pipe(), os.pipe(), os.pipe()",
  "    began = time.monotonic()",
  "    pid = os.fork()",
  "    if pid == 0:",
  "        try:",
  "            for s in deaf: signal.signal(s, signal.SIG_DFL)",
  "            os.setsid()",
  "            os.dup2(in_r, 0), os.dup2(out_w, 1), os.dup2(err_w, 2)",
  "            os.close(3)",
  "            os.execvp(argv[0], argv)",
  "        finally:",
  "            os._exit(127)",
  "    os.close(in_r), os.close(out_w), os.close(err_w)",
  "    os.set_blocking(in_w, False)",
  "    poll, said, sent, size, ended = select.poll(), {out_r: [], err_r: []}, 0, 0, None",
  "    poll.register(out_r, select.POLLIN), poll.register(err_r, select.POLLIN), poll.register(in_w, select.POLLOUT)",
  "    todo = {out_r, err_r}",
  "    def stop_input():",
  "        poll.unregister(in_w)",
  "        os.close(in_w)",
  "    writing = True",
  "    try:",
  "        while todo or ended is None:",
  "            left = began + limit - time.monotonic()",
  "            if left <= 0 or size > cap:",
  "                return None",
  "            for fd, _ in poll.poll(min(left * 1000, 5 if not todo else 50)):",
  "                if fd == in_w:",
  "                    try:",
  "                        sent += os.write(in_w, data[sent:sent + 65536])",
  "                    except BlockingIOError:",
  "                        continue",
  "                    except BrokenPipeError:",
  "                        sent = len(data)",
  "                    if sent >= len(data):",
  "                        writing = False",
  "                        stop_input()",
  "                    continue",
  "                chunk = os.read(fd, 65536)",
  "                if chunk:",
  "                    said[fd].append(chunk)",
  "                    size += len(chunk)",
  "                else:",
  "                    poll.unregister(fd)",
  "                    todo.discard(fd)",
  "            if ended is None:",
  "                got, status, usage = os.wait4(pid, os.WNOHANG)",
  "                if got == pid:",
  "                    ended = (status, usage, int((time.monotonic() - began) * 1000))",
  "                    leftovers(pid)",
  "        status, usage, ran = ended",
  "        if size > cap or not os.WIFEXITED(status) or os.WEXITSTATUS(status) != 0:",
  "            return None",
  "        return b''.join(said[out_r]), b''.join(said[err_r]), usage.ru_maxrss, ran",
  "    finally:",
  "        if writing:",
  "            stop_input()",
  "        os.close(out_r), os.close(err_r)",
  "        leftovers(pid)",
  "        try:",
  "            while True:",
  "                os.waitpid(-1, 0)",
  "        except ChildProcessError:",
  "            pass",
  "for at, text in enumerate(job['inputs']):",
  "    if at > 0: fresh()",
  "    made = one(text.encode())",
  "    if made is None:",
  "        break",
  "    out, err, peak, ran = made",
  "    frame = b'%d %d %d %d %d\\n' % (at, len(out), len(err), peak, ran) + out + err",
  "    while frame:",
  "        frame = frame[os.write(3, frame):]",
  "os._exit(0)",
].join("\n");

/** A signal's name from its number on this machine, as the meter reports it. */
const signalName = (signal: number): string =>
  Object.entries(osConstants.signals).find(([, n]) => n === signal)?.[0] ?? `signal ${signal}`;

/** The meter's line on one run. */
export interface MeterReport {
  /** Peak resident memory, KiB; 0 when the meter could not tell it from its own. */
  readonly maxRssKb: number;
  /** Time the program ran, ms. */
  readonly ranMs: number;
  /** Processor time it used, ms: the kernel's exact count. */
  readonly cpuMs: number;
  /** The code the meter exits with: the program's, or 128 + the signal's number. */
  readonly code: number;
  /** The signal that ended the program, by number; 0 when it exited. */
  readonly signal: number;
}

/**
 * The meter's report on a run, from what came on descriptor 3 and how the
 * wrapper ended; null when there is none to trust, and the wrapper's own status
 * is then all there is. Either the meter never reported (the runner stopped it
 * at the time limit or the output cap), or the line is not its own.
 *
 * Only one line is taken, and only when the wrapper exited with the code that
 * line names, as the meter does once it has reported (unshare and prlimit pass
 * that code on). So a line the program wrote itself, had it got hold of the
 * descriptor despite METER, is not taken: the meter would write its own as
 * well, or the program would have to stop it, and the meter then exits some
 * other way.
 */
export function meterReport(text: string, exitCode: number | null, signal: string | null): MeterReport | null {
  const fields = /^(\d+) (\d+) (\d+) (\d+) (\d+)$/.exec(text.trim())?.slice(1).map(Number);
  if (fields === undefined) return null;
  const [maxRssKb, ranMs, cpuMs, code, killedBy] = fields as [number, number, number, number, number];
  if (signal !== null || exitCode !== code || (killedBy !== 0 && code !== 128 + killedBy)) return null;
  return { maxRssKb, ranMs, cpuMs, code, signal: killedBy };
}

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

/** The exit code of a run that ROOM refused. */
const NO_ROOM = 125;

/**
 * A run's own places: each run, and each build, has a private /tmp of its own, and the like.
 *
 * First inside the run's new mount namespace, still as root, before anything of the candidate's: an empty tmpfs over
 * each place everyone may write in, with a size and a number of files it cannot pass (each one's megabytes are the
 * arguments); the run's directory, which stood under one of them, put back at the same path; the message queues' mount
 * shut; everything else that is mounted for writing, for reading alone; and a /proc that has only the run's own processes. The mounts are this namespace's alone and end with it, so
 * there is nothing to clean, and nothing for a run beside this one to see. exec stays: a compiled program runs from its
 * directory, and may from /tmp.
 *
 * Whatever cannot be done ends the run here, before its program starts (NO_ROOM): no private place, no run. What is in
 * the lists and not on the machine is passed over. That nothing else can be written in is the start-up test's to see
 * (selftest.ts), in the very container the runs will have.
 */
export const ROOM = [
  "import ctypes, errno, os, sys",
  "def room(tmp, small):",
  "    NOSUID, NODEV, NOEXEC, RDONLY, BIND = 2, 4, 8, 1, 4096",
  "    libc = ctypes.CDLL(None, use_errno=True)",
  "    def mount(source, target, kind, flags, data=None):",
  "        if libc.mount(source.encode(), target.encode(), kind.encode(), ctypes.c_ulong(flags), data and data.encode()) != 0:",
  "            raise OSError(ctypes.get_errno(), 'could not mount %s on %s: %s' % (kind or 'the run\\'s directory', target, os.strerror(ctypes.get_errno())))",
  "    here = os.getcwd()",
  "    shared = [('/tmp', tmp), ('/var/tmp', small), ('/dev/shm', small), ('/run/lock', 1), ('/run/shm', 1)]",
  "    # Other runs' directories go from this namespace's list of mounts too: covered, they would still be named there.",
  "    def listed():",
  "        with open('/proc/self/mounts') as f:",
  "            return [(line.split(' ')[1], line.split(' ')[3].split(',')) for line in f]",
  "    stood = listed()",
  "    for at, _ in reversed(stood):",
  "        if not (here + '/').startswith(at + '/') and any(at.startswith(place + '/') for place, _ in shared) and libc.umount2(at.encode(), 2) != 0:",
  "            no = ctypes.get_errno()",
  // A run beside this one ended meanwhile: its directory went, and with it the mount, from this namespace too.
  "            if no not in (errno.ENOENT, errno.EINVAL) or any(at == still for still, _ in listed()):",
  "                raise OSError(no, 'could not let go of %s: %s' % (at, os.strerror(no)))",
  "    # '.' still is the run's directory, whatever covers its path.",
  "    for place, megabytes in shared:",
  "        if os.path.realpath(place) != place or not os.path.isdir(place):",
  "            continue",
  "        mount('tmpfs', place, 'tmpfs', NOSUID | NODEV, 'size=%dm,nr_inodes=%d,mode=1777' % (megabytes, 256 * megabytes))",
  "        if here.startswith(place + '/'):",
  "            old = os.umask(0o066)",
  "            os.makedirs(here)",
  "            os.umask(old)",
  "            mount('.', here, '', BIND)",
  "            os.chdir(here)",
  "    # Whatever else is mounted for writing is for reading here, so a place nobody thought of is shared by no two runs.",
  "    kept = [('nosuid', NOSUID), ('nodev', NODEV), ('noexec', NOEXEC)]",
  "    for at, how in stood:",
  "        if 'ro' in how or at == '/dev/mqueue' or any((at + '/').startswith(place + '/') for place in ['/proc', '/sys'] + [p for p, _ in shared]):",
  "            continue",
  "        mount('', at.encode().decode('unicode_escape'), '', 32 | BIND | RDONLY | sum(flag for name, flag in kept if name in how))",
  "    if os.path.isdir('/dev/mqueue'):",
  "        mount('tmpfs', '/dev/mqueue', 'tmpfs', NOSUID | NODEV | NOEXEC | RDONLY, 'size=4k,mode=555')",
  "    mount('proc', '/proc', 'proc', NOSUID | NODEV | NOEXEC)",
  "try:",
  "    room(int(sys.argv[1]), int(sys.argv[2]))",
  "    os.execvp(sys.argv[3], sys.argv[3:])",
  "except BaseException as e:",
  `    os.write(2, ('room: %s\\n' % (e,)).encode())`,
  `    os._exit(${NO_ROOM})`,
].join("\n");

/** Megabytes of a run's own /tmp, and of /var/tmp and /dev/shm each. */
const ROOM_MB = { tmp: 64, small: 32 } as const;
/** What making the places takes (20 to 60 ms under gVisor), given back to the program's time, which the clock counts from the wrapper's start. */
const ROOM_MS = 50;
/** Megabytes of a run's own directory: its source, what is built from it, and what the program writes there. */
const DIRECTORY_MB = 128;

/**
 * A directory for one run under the work root, of its slot's uid: with a slot, a file system of its own, so a program
 * can neither fill the others' nor see how full they are. The run gets it at the same path among its own places (ROOM).
 * `remove` takes both away; call it once nothing of the slot runs any more (`sweep`).
 */
export async function runDirectory(workRoot: string, prefix: string, slot: Slot | null, megabytes: number = DIRECTORY_MB): Promise<{ readonly dir: string; readonly remove: () => Promise<void> }> {
  const dir = await mkdtemp(join(workRoot, prefix));
  if (slot === null)
    return {
      dir,
      remove: async () => {
        await emptied(dir).catch(() => undefined);
        await rm(dir, { recursive: true, force: true, maxRetries: 3 });
      },
    };
  // Traversable but not listable: a slot uid can reach its own run directory by name, but cannot discover anyone else's.
  await chmod(workRoot, 0o711);
  const made = spawnSync("mount", ["-t", "tmpfs", "-o", `size=${megabytes}m,nr_inodes=${megabytes * 256},mode=0700,uid=${slot.uid},gid=${slot.gid},nosuid,nodev`, "tmpfs", dir], { encoding: "utf8" });
  if (made.status !== 0) {
    await rmdir(dir);
    throw new NoRoom(`could not make its directory: ${(made.stderr || made.error?.message || "mount failed").trim()}`);
  }
  return {
    dir,
    remove: async () => {
      // Lazily if it must: the files are gone for everyone either way, and the mount with its last user.
      if (spawnSync("umount", [dir]).status !== 0) spawnSync("umount", ["-l", dir]);
      await rm(dir, { recursive: true, force: true, maxRetries: 3 });
    },
  };
}

/**
 * Takes away all that is in a run's directory. Not by node's own rm, which works by whole paths: folders in folders can be
 * deeper than a path may be long. Without root (development, and CI's first pass) a folder the program shut to its owner
 * is opened first, each before what is in it is looked at.
 */
async function emptied(dir: string): Promise<void> {
  const find = (...args: string[]) =>
    new Promise<void>((done, failed) =>
      spawn("find", [dir, ...args], { stdio: "ignore" })
        .on("error", failed)
        .on("close", (code) => (code === 0 ? done() : failed(new Error("the run's directory cannot be cleared")))),
    );
  if (process.getuid?.() !== 0) {
    await chmod(dir, 0o700);
    await find("-mindepth", "1", "-type", "d", "!", "-perm", "-u=rwx", "-execdir", "chmod", "u+rwx", "{}", ";");
  }
  await find("-mindepth", "1", "-delete");
}

/**
 * Everything in a directory, by path from it, the directory itself as "": a folder before what is in it. With `known`,
 * it stops at the first path not among them: a program may leave any number.
 */
async function entriesOf(dir: string, known?: { has(path: string): boolean }): Promise<Map<string, { readonly folder: boolean; readonly file: boolean; readonly mode: number; readonly uid: number; readonly gid: number; readonly mark: string }>> {
  const found = new Map<string, { folder: boolean; file: boolean; mode: number; uid: number; gid: number; mark: string }>();
  const walk = async (path: string): Promise<void> => {
    if (known !== undefined && !known.has(path)) throw new Error("not what was built");
    const at = join(dir, path);
    const s = await lstat(at, { bigint: true });
    const folder = s.isDirectory();
    // The change time is the kernel's own word: no program can set it back.
    found.set(path, { folder, file: s.isFile(), mode: Number(s.mode & 0o7777n), uid: Number(s.uid), gid: Number(s.gid), mark: `${s.ino} ${s.size} ${s.ctimeNs}` });
    if (folder) for (const name of await readdir(at)) await walk(join(path, name));
  };
  await walk("");
  return found;
}

/**
 * A run's directory as it is now, with the source and what was built, to go back to: every test starts from the built
 * files alone. The function it gives does that, once nothing of the run's is alive (`sweep`). It looks first, and where
 * nothing has changed, as after most programs, it writes nothing.
 */
export async function keepBuilt(dir: string): Promise<() => Promise<void>> {
  let built = await entriesOf(dir);
  const contents = new Map<string, Buffer>();
  // Files and folders only: a link is not followed, and does not stay.
  for (const [path, entry] of built) {
    if (entry.file) contents.set(path, await readFile(join(dir, path)));
    else if (!entry.folder) built.delete(path);
  }
  const marks = (entries: typeof built) => JSON.stringify([...entries].map(([path, e]) => [path, e.mode, e.uid, e.mark]).sort());
  let before = marks(built);
  const root = process.getuid?.() === 0;
  return async () => {
    let now: string | null = null;
    try {
      now = marks(await entriesOf(dir, built));
    } catch {
      // Something new, or shut to us (without root): put back.
    }
    if (now === before) return;
    await emptied(dir);
    for (const [path, entry] of built) {
      const at = join(dir, path);
      if (path !== "" && entry.folder) await mkdir(at);
      else if (path !== "") await writeFile(at, contents.get(path)!, { flag: "wx" });
      if (root) await chown(at, entry.uid, entry.gid);
      await chmod(at, entry.mode);
    }
    built = await entriesOf(dir);
    before = marks(built);
  };
}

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
 * wall clock stops a single-threaded program first, so only a program with
 * several threads gets here. This is the soft limit, where the kernel sends
 * SIGXCPU; the hard limit, a second later, is SIGKILL, for a program that
 * ignores SIGXCPU.
 *
 * The two must differ. With soft and hard alike the kernel sends SIGKILL
 * alone, which tells nothing about why, and the processor time the meter sees
 * cannot tell it either: the kernel enforces the limit on its sampled count,
 * and the meter's exact count is well short of it on a busy machine (6.85 s
 * at a 7 s limit, 1 Dec 2026). See `atCpuLimit`.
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
  /** A program of ours in the meter's place (TOGETHER). */
  readonly driver?: string;
  /** Limits of the process other than a language's own: the web judge's browser needs more of each. */
  readonly process?: { readonly files: number; readonly processes: number; readonly fileBytes: number; readonly cpuSeconds: number };
  /**
   * Join the namespaces of this process, mounts too, in place of making new ones: the web judge's servers
   * (packages/webjudge). Two are new each time: IPC, for a shared memory segment outlives whoever made it, and processes
   * (inside the joined ones), so that ending the first ends all it started at once, however many.
   */
  readonly join?: number;
  /** Megabytes of the run's own /tmp, and of its /var/tmp and /dev/shm each, where ROOM_MB does not do. */
  readonly room?: { readonly tmp: number; readonly small: number };
}

/**
 * The command line one run executes: `argv` inside every layer the slot
 * allows, outermost first (see the top of this file). Every run, and the
 * probe `main.ts` runs at start (`selftest.ts`), is wrapped by this alone, so
 * the probe tests exactly what candidate code gets.
 */
export function sandboxed(argv: readonly string[], options: WrapOptions): string[] {
  const { limits, slot } = options;
  const meter = options.driver ?? METER;
  const own = options.process ?? { files: MAX_OPEN_FILES, processes: MAX_PROCESSES, fileBytes: MAX_FILE_BYTES, cpuSeconds: cpuSeconds(limits) };
  return [
    ...(slot === null
      ? []
      : options.join !== undefined
        ? // Whoever made the joined namespaces has made their places too, as ROOM does.
          ["nsenter", "-t", String(options.join), "--mount", "--net", "--uts", "--pid", "--", "unshare", "--ipc", "--pid", "--fork", "--"]
        : [
            ...["unshare", "--mount", "--net", "--ipc", "--uts", "--pid", "--fork", "--kill-child", "--"],
            ...["python3", "-I", "-S", "-c", ROOM, String((options.room ?? ROOM_MB).tmp), String((options.room ?? ROOM_MB).small)],
          ]),
    "prlimit",
    `--cpu=${own.cpuSeconds}:${own.cpuSeconds + 1}`,
    `--fsize=${own.fileBytes}`,
    `--nofile=${own.files}`,
    "--core=0",
    ...(slot === null ? [] : [`--nproc=${own.processes}`]),
    ...(options.addressSpace ? [`--as=${limits.memoryMb * 1024 * 1024}`] : []),
    "--",
    ...(slot === null
      ? []
      : ["setpriv", `--reuid=${slot.uid}`, `--regid=${slot.gid}`, "--clear-groups", "--no-new-privs", "--"]),
    // The filter and the meter share one Python, so a measured run starts no more of them than before.
    ...(slot === null
      ? options.measure === true
        ? ["python3", "-I", "-S", "-c", meter]
        : []
      : ["python3", "-I", "-S", "-c", `${NO_NAMESPACES}\n${options.measure === true ? meter : EXEC}`]),
    ...argv,
  ];
}

/**
 * `argv` under the run's seccomp filter alone, without the other layers: for
 * the filter's own tests, which need no root (an unprivileged process may
 * install a filter once it has no_new_privs, which the filter sets itself).
 */
export const underFilter = (argv: readonly string[]): string[] => ["python3", "-I", "-S", "-c", `${NO_NAMESPACES}\n${EXEC}`, ...argv];

/** How long a slot's run, stopped by its namespace's first process, has to end before it is stopped again, then whole. */
const STOP_GRACE_MS = 1000;

/** What `together` made: the tests that ended well, from the first, in order. None where its report is not whole. */
export function framesOf(raw: Buffer, tests: number): readonly { readonly stdout: string; readonly stderr: string; readonly memoryKb: number; readonly timeMs: number }[] {
  const out: { stdout: string; stderr: string; memoryKb: number; timeMs: number }[] = [];
  let at = 0;
  while (at < raw.length) {
    const line = raw.indexOf(10, at);
    const fields = line < 0 || line - at > 100 ? null : /^(\d+) (\d+) (\d+) (\d+) (\d+)$/.exec(raw.toString("latin1", at, line));
    if (fields === null) return [];
    const [place, outBytes, errBytes, memoryKb, timeMs] = fields.slice(1).map(Number) as [number, number, number, number, number];
    const middle = line + 1 + outBytes;
    const end = middle + errBytes;
    if (place !== out.length || place >= tests || end > raw.length) return [];
    out.push({ stdout: raw.toString("utf8", line + 1, middle), stderr: raw.toString("utf8", middle, end), memoryKb, timeMs });
    at = end;
  }
  return out;
}

/** The tests of a `together` request that ran well in one sandbox, from the first (TOGETHER); none when it could not. */
async function together(argv: readonly string[], request: RunRequest, limits: Limits, cwd: string, slot: Slot | null): Promise<ReturnType<typeof framesOf>> {
  if (!canMeasure()) return [];
  let raw: Buffer = Buffer.alloc(0);
  await contained([], {
    cwd,
    stdin: `${JSON.stringify({ argv, timeMs: limits.timeMs, cap: OUTPUT_CAP, inputs: request.tests.map((t) => t.input) })}\n`,
    limits,
    addressSpace: true,
    slot,
    measure: true,
    driver: TOGETHER,
    // Each test has its own time inside; this is for a driver that hangs.
    wallMs: request.tests.length * (limits.timeMs + 250) + 5_000,
    report: (whole) => (raw = whole),
  });
  await sweep(slot);
  return framesOf(raw, request.tests.length);
}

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
    /** A program of ours in the meter's place, what it reports, and how long it has (else the limits' time). */
    readonly driver?: string;
    readonly report?: (whole: Buffer) => void;
    readonly wallMs?: number;
  },
): Promise<Outcome> {
  const { limits, slot } = options;
  const measure = options.measure === true && canMeasure();
  const wrapper = sandboxed(measure ? argv : argv.filter((arg, i) => i > 0 || arg !== PEAK), { limits, addressSpace: options.addressSpace, slot, measure, ...(options.driver === undefined ? {} : { driver: options.driver }) });

  return new Promise((resolve, reject) => {
    const started = process.hrtime.bigint();
    const child = spawn(wrapper[0]!, wrapper.slice(1), {
      cwd: options.cwd,
      // Nothing of the runner's own environment — no token, no proxy settings,
      // no JAVA_TOOL_OPTIONS — reaches candidate code.
      env: { PATH: process.env["PATH"] ?? "/usr/local/bin:/usr/bin:/bin", HOME: options.cwd, TMPDIR: options.cwd, LANG: "C.UTF-8", ...ONE_THREAD },
      detached: true,
      stdio: measure ? ["pipe", "pipe", "pipe", "pipe"] : ["pipe", "pipe", "pipe"],
    });

    const reported: Buffer[] = [];
    if (measure) child.stdio[3]?.on("data", (chunk: Buffer) => reported.push(chunk));

    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let outputExceeded = false;
    const killWhole = () => {
      try {
        if (child.pid !== undefined) process.kill(-child.pid, "SIGKILL");
      } catch {
        // Already gone.
      }
    };
    // How a run is stopped (its time limit, the output cap). A slot's run is stopped by the first process of its own
    // PID namespace, which unshare (--fork) started and waits for: the kernel then ends every other process in that
    // namespace, and unshare reaps the first one and exits. Killed along with the rest of the group, unshare would
    // leave that process to the container's process 1, the runner itself, which reaps no orphan: its zombie, owned by
    // the slot's uid, then failed every later run's cleanup on that slot (`sweep`: "survived cleanup", a 500 for
    // every request there; staging, import run 46619167377, 1 Dec 2026). The whole group goes too when the run has
    // not ended a while later: unshare had not started that process yet, or it would not die.
    let ended = false;
    child.once("close", () => (ended = true));
    /** How much the program had said on stderr when its run was stopped. */
    let stoppedAt: number | null = null;
    const stopNamespace = () => {
      if (child.pid !== undefined) spawnSync("pkill", ["-KILL", "-P", String(child.pid)]);
    };
    const killGroup = () => {
      if (slot === null) return killWhole();
      stoppedAt ??= stderr.length;
      stopNamespace();
      setTimeout(() => {
        if (ended) return;
        stopNamespace();
        setTimeout(() => ended || killWhole(), STOP_GRACE_MS).unref();
      }, STOP_GRACE_MS).unref();
    };

    const timer = setTimeout(() => {
      timedOut = true;
      killGroup();
    }, options.wallMs ?? limits.timeMs + (slot === null ? 0 : ROOM_MS));

    // A letter of several bytes may come in two chunks: each stream keeps the start of one for the next.
    const letters = { stdout: new StringDecoder("utf8"), stderr: new StringDecoder("utf8") };
    const collect = (which: "stdout" | "stderr") => (chunk: Buffer) => {
      const text = letters[which].write(chunk);
      if (which === "stdout") stdout += text;
      else stderr += text;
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
      stdout += letters.stdout.end();
      stderr += letters.stderr.end();
      // Once a slot's run is stopped, unshare's own word on it ("unshare: sigprocmask unblock failed", as it passes
      // the SIGKILL on, written in pieces) is no part of the program's output.
      if (stoppedAt !== null) stderr = stderr.slice(0, stoppedAt) + stderr.slice(stoppedAt).replace(/(^|\n)unshare: [^\n]*\n?/g, "$1");
      const wall = Number((process.hrtime.bigint() - started) / 1_000_000n);
      // Nothing of the candidate's ran: the meter, which reports on whatever it started, was never reached. A build has
      // no meter, and a compiler that ends so says no such thing.
      if (slot !== null && exitCode === NO_ROOM && reported.length === 0 && stderr.startsWith("room: ")) {
        reject(new NoRoom(stderr.trim()));
        return;
      }
      const whole = Buffer.concat(reported);
      options.report?.(whole);
      const report = measure && options.driver === undefined ? meterReport(whole.toString("utf8"), exitCode, signal) : null;
      if (report === null) {
        resolve({ exitCode, signal, stdout, stderr, timeMs: wall, cpuMs: null, memoryKb: null, timedOut, outputExceeded });
        return;
      }
      resolve({
        // How the program ended, as the meter saw it: see METER for why not the wrapper's status.
        exitCode: report.signal === 0 ? report.code : null,
        signal: report.signal === 0 ? null : signalName(report.signal),
        stdout,
        stderr,
        // The meter's own clock leaves out the wrappers' start-up.
        timeMs: report.ranMs,
        cpuMs: report.cpuMs,
        memoryKb: report.maxRssKb === 0 ? null : report.maxRssKb,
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
 * Whether the kernel stopped the program at the processor-time limit (a
 * program with several threads gets there before the wall clock runs out):
 * SIGXCPU at the soft limit, or SIGKILL at the hard one for a program that
 * ignores SIGXCPU. That SIGKILL is told from others by the processor time the
 * meter saw, which may fall short of what the kernel counted, so the test
 * allows the whole second between the two limits.
 */
const atCpuLimit = (outcome: Outcome, limits: Limits): boolean =>
  outcome.signal === "SIGXCPU" ||
  (outcome.signal === "SIGKILL" && outcome.cpuMs !== null && outcome.cpuMs >= cpuSeconds(limits) * 1000);

/**
 * Whether a run held nearly all the memory it may (nine tenths of the limit):
 * its peak resident memory, or its fixed-size data, which C and C++ map whole
 * under the address-space limit before main runs. Such a program can fail in
 * the loader or at its first allocation having touched little of its arrays.
 *
 * Only for a language whose address space is limited (`capped`). Java's and
 * JavaScript's own process holds a lot whatever the program does (212 and 126 MB
 * before it does anything, as gVisor counts), and each says so itself when its
 * heap is full: a crash of theirs that says something else is that, unless the
 * kernel killed it. Of 64 MB or more, the last ten count as nearly all: what is
 * taken in whole pieces, or counted a little low, stops short of nine tenths.
 */
const nearCap = (outcome: Outcome, limits: Limits, fixedKb: number | null, capped: boolean): boolean => {
  const cap = limits.memoryMb * 1024;
  const from = limits.memoryMb >= 64 ? Math.min(cap * 0.9, cap - 10 * 1024) : cap * 0.9;
  return (capped || outcome.signal === "SIGKILL") && Math.max(outcome.memoryKb ?? 0, fixedKb ?? 0) >= from;
};

/**
 * How a run ended, before its output is judged; null when it ended normally.
 *
 * Time and output first: the runner itself stopped those. Then the program's
 * own end: a non-zero exit or a death by any other signal (a division by zero,
 * an abort, a segfault) is a runtime error, or a memory limit when the program
 * said it ran out of memory or held nearly all it may.
 */
function failure(outcome: Outcome, limits: Limits, fixedKb: number | null, capped: boolean): TestStatus | null {
  if (outcome.outputExceeded) return "output_limit";
  if (outcome.timedOut || atCpuLimit(outcome, limits)) return "time_limit";
  if (outcome.exitCode === 0 && outcome.signal === null) return null;
  return crashVerdict(outcome.stderr, nearCap(outcome, limits, fixedKb, capped));
}

/** KiB as whole MB, for a learner's note. */
const megabytes = (kb: number): number => Math.round(kb / 1024);

/**
 * A native program's fixed-size data once loaded, in KiB: the memory sizes of
 * its ELF file's loadable segments added up (its code, its initialised data,
 * and the zero-filled global and static arrays, which take no room in the
 * file). Null when the file is not an ELF file this can read.
 *
 * The file is the compiler's output, read before any test runs, without
 * following a link and without waiting on a pipe.
 */
export async function loadedKb(path: string): Promise<number | null> {
  let file: FileHandle | undefined;
  try {
    file = await open(path, fsConstants.O_RDONLY | fsConstants.O_NOFOLLOW | fsConstants.O_NONBLOCK);
    const head = Buffer.alloc(64);
    const { bytesRead } = await file.read(head, 0, head.length, 0);
    // "\x7fELF", then the class (1: 32-bit, 2: 64-bit) and the byte order (1: little-endian, 2: big).
    if (bytesRead < 52 || head.readUInt32BE(0) !== 0x7f454c46) return null;
    const wide = head[4] === 2;
    const little = head[5] === 1;
    if ((!wide && head[4] !== 1) || (!little && head[5] !== 2) || (wide && bytesRead < 64)) return null;
    const read16 = (b: Buffer, at: number) => (little ? b.readUInt16LE(at) : b.readUInt16BE(at));
    const readWord = (b: Buffer, at: number) =>
      wide ? Number(little ? b.readBigUInt64LE(at) : b.readBigUInt64BE(at)) : little ? b.readUInt32LE(at) : b.readUInt32BE(at);
    const tableAt = readWord(head, wide ? 0x20 : 0x1c);
    const entrySize = read16(head, wide ? 0x36 : 0x2a);
    const entries = read16(head, wide ? 0x38 : 0x2c);
    if (entries === 0 || entries > 512 || entrySize < (wide ? 56 : 32)) return null;
    const table = Buffer.alloc(entrySize * entries);
    if ((await file.read(table, 0, table.length, tableAt)).bytesRead < table.length) return null;
    let bytes = 0;
    for (let i = 0; i < entries; i++) {
      const at = i * entrySize;
      const type = little ? table.readUInt32LE(at) : table.readUInt32BE(at);
      if (type === 1) bytes += readWord(table, at + (wide ? 0x28 : 0x14)); // PT_LOAD: its p_memsz
    }
    return Math.ceil(bytes / 1024);
  } catch {
    return null;
  } finally {
    await file?.close();
  }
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
 * non-zero exit code with nothing printed. For a memory limit it says so
 * instead of what the signal usually means: a SIGSEGV there is a failed
 * allocation, not a bad index. Empty for every other end.
 */
function endNote(outcome: Outcome, status: TestStatus, limits: Limits, fixedKb: number | null, capped: boolean): string {
  if (outcome.timedOut || outcome.outputExceeded) return "";
  if (status === "time_limit") return `Stopped at the processor-time limit of ${cpuSeconds(limits)} s (${outcome.signal ?? "killed"}).`;
  if (status === "memory_limit") {
    const ended = outcome.signal !== null ? `Killed by signal ${outcome.signal}` : `Exited with code ${outcome.exitCode ?? "unknown"}`;
    const limit = limits.memoryMb;
    if (fixedKb !== null && fixedKb >= limit * 1024 * 0.9) {
      return `${ended}: the program's global and static arrays take ${megabytes(fixedKb)} MB of the ${limit} MB memory limit, which leaves too little for the rest of the program.`;
    }
    // A crash with no word of its own (malloc gave NULL, and the program used it): memory, not an index.
    if (outcome.signal !== null && nearCap(outcome, limits, fixedKb, capped)) {
      return `${ended} after using nearly all of the ${limit} MB memory limit: it most likely ran out of memory.`;
    }
  }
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
export async function sweep(slot: Slot | null): Promise<void> {
  if (slot === null) return;
  const uid = String(slot.uid);
  for (let round = 0; round < 100; round++) {
    spawnSync("pkill", ["-STOP", "-u", uid]);
    spawnSync("pkill", ["-KILL", "-u", uid]);
    if (spawnSync("pgrep", ["-u", uid]).status !== 0) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  throw new SlotUnclean(slot.uid);
}

/** A slot whose uid still owns processes after `sweep`: the server takes it out of service (server.ts). */
export class SlotUnclean extends Error {
  constructor(readonly uid: number) {
    super(`Processes of uid ${uid} survived cleanup; this slot must not be reused`);
    this.name = "SlotUnclean";
  }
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

/**
 * What a runtime holds of its own files, KiB by language: Python's, Node's or Java's program and libraries, mapped to be
 * read. They are no memory of the learner's program, and one copy serves every run, but the kernel's peak counts them,
 * and gVisor's counts them whole (30, 112 and 165 MB). Measured once, by `measureRuntimes`; none until then.
 */
const runtimes = new Map<string, number>();
/** A run's memory as a learner reads it: without its runtime's own files. */
const ownKb = (language: string, memoryKb: number | null): number | null => (memoryKb === null ? null : Math.max(0, memoryKb - (runtimes.get(language) ?? 0)));

/** For each language, a program that does nothing but print how its own memory is mapped. */
const MAPPED: Readonly<Record<Language, string>> = {
  python: "print(open('/proc/self/smaps').read())",
  javascript: "process.stdout.write(require('fs').readFileSync('/proc/self/smaps', 'utf8'));",
  java: "public class Main{public static void main(String[] a)throws Exception{System.out.write(java.nio.file.Files.readAllBytes(java.nio.file.Path.of(\"/proc/self/smaps\")));System.out.flush();}}",
  c: '#include <stdio.h>\nint main(void){FILE*f=fopen("/proc/self/smaps","r");int c;while((c=getc(f))!=EOF)putchar(c);return 0;}',
  cpp: '#include <fstream>\n#include <iostream>\nint main(){std::ifstream f("/proc/self/smaps");std::cout<<f.rdbuf();}',
  bash: "mapfile -t all </proc/self/smaps; printf '%s\\n' \"${all[@]}\"",
  sql: "",
};

/** The KiB of a process's memory that are files mapped to be read, from its smaps, leaving out those under `/tmp` (a run's own). */
export function readOnlyFilesKb(smaps: string): number {
  let counts = false;
  let kb = 0;
  for (const line of smaps.split("\n")) {
    const mapping = /^[0-9a-f]+-[0-9a-f]+ (\S{4}) \S+ \S+ \d+\s*(.*)$/.exec(line);
    if (mapping !== null) counts = !mapping[1]!.includes("w") && mapping[2]!.startsWith("/") && !mapping[2]!.startsWith("/tmp/");
    else if (counts) kb += Number(/^Rss:\s+(\d+) kB/.exec(line)?.[1] ?? 0);
  }
  return kb;
}

/** Measures what each runtime holds of its own files, for the memory every run after shows. One it cannot measure keeps none. */
export async function measureRuntimes(options: SandboxOptions): Promise<Readonly<Record<string, number>>> {
  for (const [language, source] of Object.entries(MAPPED) as [Language, string][]) {
    if (source === "") continue;
    try {
      const r = await execute({ language, source, tests: [{ id: "mapped", input: "", expected: "" }], limits: { timeMs: 10_000, memoryMb: 256 }, fullOutput: true }, options);
      const kb = r.compiled ? readOnlyFilesKb(r.tests[0]?.stdout ?? "") : 0;
      if (kb > 0) runtimes.set(language, kb);
    } catch {
      // As it was: the memory shown counts the runtime too.
    }
  }
  const python = runtimes.get("python");
  if (python !== undefined) runtimes.set("sql", python);
  return Object.fromEntries(runtimes);
}

/** Build the program, then run it against each test in turn. */
export async function execute(request: RunRequest, options: SandboxOptions): Promise<RunResult> {
  // `stop.wallMs` counts from here: the compile is part of what the learner waits for.
  const began = process.hrtime.bigint();
  if (request.language === WEB) throw new Error("The code runner does not run web projects: the web judge does");
  const spec = SPECS[request.language];
  const limits = clampLimits(request.limits);
  const { dir, remove } = await runDirectory(options.workRoot, "run-", options.slot);

  try {
    await writeFile(join(dir, spec.file), request.source, { mode: 0o600 });
    if (options.slot !== null) {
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
    const fixedKb = spec.binary !== undefined && spec.addressSpaceLimit ? await loadedKb(join(dir, spec.binary)) : null;
    if (fixedKb !== null && fixedKb >= limits.memoryMb * 1024) {
      // It cannot start: the kernel kills it with SIGSEGV inside execve, before
      // main, which would read as an invalid memory access. A DSA learner's
      // oversized global array is the commonest way past the memory limit.
      const note = `Not run: the program's global and static arrays need ${megabytes(fixedKb)} MB before it starts, and the memory limit is ${limits.memoryMb} MB.\n`;
      const failing = request.stop === undefined ? request.tests : stopApplied(request.tests.map(() => ({ status: "memory_limit" as const })), request.stop).ran.map((r) => request.tests[r.index]!);
      return {
        compiled: true,
        ...(request.stop === undefined ? {} : { stoppedEarly: failing.length < request.tests.length }),
        ...(failing.length < request.tests.length ? { stopped: "failures" as const } : {}),
        tests: failing.map((test) => ({
          id: test.id,
          status: "memory_limit" as const,
          timeMs: 0,
          memoryKb: null,
          stdout: "",
          stderr: note,
          ...(marker === undefined ? {} : { result: null }),
        })),
      };
    }
    const tests: TestResult[] = [];
    const backToBuilt = request.tests.length > 1 ? await keepBuilt(dir) : async () => undefined;
    const ms = (): number => Number(process.hrtime.bigint() / 1_000_000n);
    const stop = request.stop === undefined ? null : new StopTracker(request.stop, ms, { started: Number(began / 1_000_000n), testMs: limits.timeMs });
    if (request.together === true && request.language === "python" && request.fullOutput === true && request.tests.length > 1 && checker.kind === "exact" && marker === undefined && stop === null) {
      for (const [index, made] of (await together(spec.run(limits.memoryMb), request, limits, dir, options.slot)).entries()) {
        const test = request.tests[index]!;
        tests.push({
          id: test.id,
          status: accepts(checker, test.expected, made.stdout) ? "passed" : "wrong_answer",
          timeMs: made.timeMs,
          memoryKb: ownKb(request.language, made.memoryKb),
          stdout: made.stdout,
          stderr: withNote(made.stderr, ""),
        });
      }
    }
    for (const [index, test] of request.tests.entries()) {
      // Made together with others already.
      if (index < tests.length && stop === null) continue;
      const step = stop?.next(index) ?? "run";
      if (step === "stop") break;
      if (step === "skip") continue;
      await backToBuilt(); // Before the first too: running together may have got nowhere.
      const outcome = await contained(spec.binary === undefined && request.language !== "bash" ? spec.run(limits.memoryMb) : [PEAK, ...spec.run(limits.memoryMb)], {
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
      let status = failure(outcome, limits, fixedKb, spec.addressSpaceLimit);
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
        memoryKb: ownKb(request.language, outcome.memoryKb),
        stdout: request.fullOutput === true ? printed : truncate(printed),
        stderr: withNote(outcome.stderr, endNote(outcome, status, limits, fixedKb, spec.addressSpaceLimit)),
        ...(marker === undefined ? {} : { result: result === null ? null : truncate(result) }),
        ...(checkerMessage === undefined || checkerMessage === "" ? {} : { checkerMessage: truncate(checkerMessage, 1024) }),
      });
      stop?.record(index, status);
    }
    if (stop === null) return { compiled: true, tests };
    return { compiled: true, tests, stoppedEarly: stop.stoppedEarly, ...(stop.stopped === undefined ? {} : { stopped: stop.stopped }) };
  } finally {
    await sweep(options.slot);
    await remove();
  }
}
