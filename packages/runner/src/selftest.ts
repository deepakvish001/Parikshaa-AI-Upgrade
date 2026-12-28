import { spawnSync } from "node:child_process";
import { chmod, chown, copyFile, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { DEFAULT_LIMITS, runDirectory, sandboxed, truncate, type Slot } from "./execute.js";

/**
 * The sandbox, tried once before the runner serves (`main.ts`, under gVisor).
 *
 * A runner whose wrapper cannot start a program still answers /health, and
 * then fails every run as a runtime error. On staging on 1 Dec 2026 that was
 * all 888 DSA problems of a content import, each "unshare: unshare failed:
 * Operation not permitted": the container lacked CAP_SYS_ADMIN, which gVisor's
 * kernel wants before it makes namespaces. So the runner first runs one tiny
 * program through the very wrapper every run gets (`sandboxed`, on slot 0),
 * from a directory of the slot's own under the work root, as a compiled C or
 * C++ program runs. It does not start unless the program ran as candidate code
 * must:
 *
 *   - at all, from that directory: a work root on a noexec mount (Docker mounts
 *     every tmpfs noexec unless told `exec`) fails every C and C++ run;
 *   - as the slot's uid and gid, with no supplementary group;
 *   - as process 1 of a fresh PID namespace;
 *   - holding no capability, and with no_new_privs, without which a setuid-root
 *     program in the image (su, mount, passwd) would make it root again, with
 *     the container's CAP_SYS_ADMIN;
 *   - unable to make a user namespace: the run's seccomp filter (execute.ts)
 *     is in place, since the container's own profile allows it;
 *   - able to write in its own places alone (ROOM, execute.ts): a place it
 *     shares with other runs would pass one learner's answer to the next.
 *
 * Anything it cannot see counts as a failure: a probe that reports no
 * capability sets has proved nothing.
 */

/** Where it failed: a layer of the wrapper, the work directory, the probe's own report, or the clock. */
export type SelfTestStep = "unshare" | "room" | "prlimit" | "setpriv" | "seccomp" | "workdir" | "probe" | "timeout";

export type SelfTestResult =
  | { readonly ok: true }
  | {
      readonly ok: false;
      readonly step: SelfTestStep;
      /** What happened, with the wrapper's own words. */
      readonly detail: string;
      /** The likely cause, and where to fix it. */
      readonly hint: string;
    };

/** How a command line ended. */
export interface ProbeOutcome {
  readonly status: number | null;
  readonly signal: NodeJS.Signals | null;
  readonly stdout: string;
  readonly stderr: string;
  /** The first program could not be started (`ENOENT`), or was killed for taking too long (`ETIMEDOUT`). */
  readonly error?: { readonly code?: string; readonly message: string };
}

/** Runs a command line to its end, in `cwd`. Tests replace it; gVisor is not here. */
export type ProbeSpawner = (command: readonly string[], cwd: string) => ProbeOutcome;

const MARK = "parikshaa-sandbox-probe";
/** The probe is a copy of this shell, run from the slot's own directory as a compiled program is. */
export const PROBE_SHELL = "/bin/sh";
export const PROBE_PROGRAM = "./probe";
const USERNS_REFUSED = "userns: refused";
const WRITABLE = "writable: ";
/** Where a run may write, each place its own (ROOM in execute.ts), besides its directory. */
const OWN_PLACES: ReadonlySet<string> = new Set(["/tmp", "/var/tmp", "/dev/shm", "/run/lock", "/run/shm"]);
/**
 * Every directory and file on a file system mounted for writing that the probe may write in, one to a line; the
 * container's own root is mounted read-only, so this looks through little. /proc and /sys hold no file of anyone's.
 */
const FIND_WRITABLE =
  'while read -r _ at _ how _; do case "$at,$how," in /proc,*|/proc/*|/sys,*|/sys/*|*,ro,*) ;; ' +
  `*) find "$at" -xdev "(" -type d -o -type f ")" -writable -printf "${WRITABLE}%p\\n" 2>/dev/null;; esac; done < /proc/self/mounts; echo "${WRITABLE}end"`;
/**
 * What the probe prints: a mark; its uid, gid, groups and pid; its capability
 * sets and no_new_privs as /proc reports them; whether it could make a user
 * namespace; its directory, and all it may write in. No single quote in it, so its command line quotes simply.
 */
export const PROBE: readonly string[] = [
  PROBE_PROGRAM,
  "-c",
  [
    `echo ${MARK}`,
    "id -u",
    "id -g",
    "id -G",
    "echo $$",
    'grep -E "^(Cap(Inh|Prm|Eff|Amb)|NoNewPrivs):" /proc/self/status',
    `if unshare --user true 2>/dev/null; then echo "userns: made"; else echo "${USERNS_REFUSED}"; fi`,
    'echo "own: $(pwd -P)"',
    FIND_WRITABLE,
  ].join("; "),
];
export const PROBE_TIMEOUT_MS = 15_000;

/** The probe's command line: the probe inside the same layers as any run, a short Python test's limits. */
export const probeCommand = (slot: Slot): string[] =>
  sandboxed(PROBE, { limits: DEFAULT_LIMITS, addressSpace: true, slot });

export const spawnProbe: ProbeSpawner = (command, cwd) => {
  const result = spawnSync(command[0]!, command.slice(1), {
    cwd,
    // As for a run: nothing of the runner's environment, its token least of all.
    env: { PATH: process.env["PATH"] ?? "/usr/local/bin:/usr/bin:/bin", HOME: cwd, TMPDIR: cwd, LANG: "C.UTF-8" },
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    timeout: PROBE_TIMEOUT_MS,
    killSignal: "SIGKILL",
  });
  const error = result.error as NodeJS.ErrnoException | undefined;
  return {
    status: result.status,
    signal: result.signal,
    stdout: result.stdout ?? "",
    stderr: result.stderr ?? "",
    ...(error === undefined ? {} : { error: { ...(error.code === undefined ? {} : { code: error.code }), message: error.message } }),
  };
};

/** One argument as a POSIX shell reads it back: bare when safe, else in single quotes. */
export const shellQuote = (arg: string): string => (/^[\w@%+=:,./-]+$/.test(arg) ? arg : `'${arg.replaceAll("'", `'\\''`)}'`);

const MISSING = (program: string) =>
  `${program} is not in the runner's image. Dockerfile.runner installs util-linux (unshare, prlimit, setpriv), procps, and python3 (the run's seccomp filter); rebuild it.`;
const NO_SYS_ADMIN =
  "The runner's container most likely lacks CAP_SYS_ADMIN, which gVisor's own kernel checks before it makes namespaces " +
  "(it grants nothing on the host; candidate code never holds it, and the run's seccomp filter refuses it the calls the grant opens). " +
  "Start the runner with cap_add: [SYS_ADMIN] next to runtime: runsc (docker-compose.yml), or --cap-add SYS_ADMIN next to " +
  "--runtime runsc (deploy/aws/modules/stack/host/parikshaa-start). Never with runc, where it is the host's.";
const NOEXEC =
  "The slot could not run a program from its own directory under the work root (RUNNER_WORKDIR), so every C and C++ run would fail " +
  "\"Permission denied\" too. Most likely the work root is on a noexec mount: Docker mounts every tmpfs noexec unless told exec. " +
  "Give the runner's /tmp exec (docker-compose.yml: - /tmp:size=512m,mode=1777,exec; parikshaa-start: --tmpfs /tmp:exec,size=512m,mode=1777). " +
  "Otherwise the work root's permissions keep the slot out: it must be 0711.";
const HINTS: Record<"unshare" | "room" | "prlimit" | "setpriv" | "seccomp", string> = {
  unshare: "unshare could not make the run's namespaces. Check the container's capabilities (it needs CAP_SYS_ADMIN under gVisor).",
  room:
    "The run could not be given a /tmp of its own (ROOM in packages/runner/src/execute.ts), and without one it does not start. It mounts tmpfs and proc " +
    "in the run's own mount namespace, which needs CAP_SYS_ADMIN in gVisor's kernel (cap_add: [SYS_ADMIN] next to runtime: runsc).",
  prlimit:
    "prlimit could not set the run's limits: a hard limit on the container itself (docker run --ulimit) may be lower than the runner's, " +
    "and raising one needs CAP_SYS_RESOURCE. Remove that ulimit.",
  setpriv:
    "setpriv could not drop to the slot's uid: the container needs CAP_SETUID and CAP_SETGID (Docker gives them by default; look for a cap_drop).",
  seccomp:
    "The run's seccomp filter (NO_NAMESPACES in packages/runner/src/execute.ts) could not be installed: it needs python3 with ctypes, " +
    "and prctl and seccomp allowed by the container's own profile (Docker's default allows both).",
};

/** The wrapper's own complaint: util-linux prefixes each with the tool's name, and the run's filter with "seccomp". */
const COMPLAINT = /^(unshare|room|prlimit|setpriv|seccomp): (.*)$/m;
const LAYERS: readonly string[] = ["unshare", "prlimit", "setpriv"];

/** Why a probe that did not exit cleanly failed. */
function failedRun(outcome: ProbeOutcome): Extract<SelfTestResult, { ok: false }> {
  const said = truncate(`${outcome.stderr}${outcome.stdout}`.trim(), 1024) || "(no output)";
  if (outcome.error?.code === "ETIMEDOUT") {
    return {
      ok: false,
      step: "timeout",
      detail: `the probe did not finish in ${PROBE_TIMEOUT_MS / 1000} s`,
      hint: "Something in the wrapper hangs, or the machine is starved of CPU or memory. Run the probe by hand (docs/STAGING.md, \"Code runner\").",
    };
  }
  if (outcome.error !== undefined) {
    return {
      ok: false,
      step: "unshare",
      detail: `could not start unshare: ${outcome.error.message}`,
      hint: outcome.error.code === "ENOENT" ? MISSING("unshare") : HINTS.unshare,
    };
  }
  const complaint = COMPLAINT.exec(outcome.stderr);
  if (complaint !== null) {
    const tool = complaint[1] as keyof typeof HINTS;
    const message = complaint[2] ?? "";
    // "unshare: failed to execute prlimit: …" is the next layer that could not start, not unshare failing.
    const unstarted = /failed to execute (\S+?): (.*)$/.exec(message);
    if (unstarted !== null) {
      const [, program = "", why = ""] = unstarted;
      if (program === PROBE_PROGRAM) {
        return { ok: false, step: "workdir", detail: said, hint: /Permission denied/i.test(why) ? NOEXEC : "The probe could not start from the slot's own directory." };
      }
      const step: SelfTestStep = program === "python3" ? "seccomp" : LAYERS.includes(program) ? (program as SelfTestStep) : "probe";
      return { ok: false, step, detail: said, hint: MISSING(program) };
    }
    const denied = /Operation not permitted/i.test(message);
    return { ok: false, step: tool, detail: said, hint: tool === "unshare" && denied ? NO_SYS_ADMIN : HINTS[tool] };
  }
  const ended = outcome.signal !== null ? `was killed by ${outcome.signal}` : `exited ${outcome.status}`;
  return { ok: false, step: "probe", detail: `the probe ${ended}: ${said}`, hint: "The wrapper ran, but the probe program itself failed." };
}

const NEVER = "Never serve like this.";

/** Judge what the probe reported, run on `slot`. */
export function judgeProbe(outcome: ProbeOutcome, slot: Slot): SelfTestResult {
  if (outcome.error !== undefined || outcome.status !== 0 || outcome.signal !== null) return failedRun(outcome);

  const lines = outcome.stdout.split("\n").map((line) => line.trim());
  const at = lines.indexOf(MARK);
  if (at < 0) {
    return { ok: false, step: "probe", detail: `the probe exited 0 but printed no report: ${truncate(outcome.stdout.trim(), 512) || "(nothing)"}`, hint: "The wrapper ran something other than the probe." };
  }
  const [uid, gid, groups, pid] = lines.slice(at + 1, at + 5);
  if (uid !== String(slot.uid) || gid !== String(slot.gid)) {
    return {
      ok: false,
      step: "setpriv",
      detail: `the probe ran as uid ${uid ?? "?"} gid ${gid ?? "?"}, not the slot's ${slot.uid}/${slot.gid}`,
      hint: `setpriv did not drop privileges: candidate code would run as the runner. ${NEVER}`,
    };
  }
  if (groups !== String(slot.gid)) {
    return {
      ok: false,
      step: "setpriv",
      detail: `the probe's groups were ${groups || "(none reported)"}, not the slot's ${slot.gid} alone`,
      hint: `setpriv did not clear the supplementary groups (--clear-groups): candidate code would keep the runner's. ${NEVER}`,
    };
  }
  if (pid !== "1") {
    return {
      ok: false,
      step: "unshare",
      detail: `the probe was process ${pid ?? "?"}, not process 1 of a fresh PID namespace`,
      hint: "unshare did not give the run namespaces of its own: it would see the runner's processes and network.",
    };
  }

  const status = new Map<string, string>();
  for (const line of lines) {
    const field = /^(Cap(?:Inh|Prm|Eff|Amb)|NoNewPrivs):\s*(\S+)$/.exec(line);
    if (field !== null) status.set(field[1]!, field[2]!);
  }
  const unseen = ["CapPrm", "CapEff", "NoNewPrivs"].filter((name) => !status.has(name));
  if (unseen.length > 0) {
    return {
      ok: false,
      step: "probe",
      detail: `/proc/self/status did not show the probe's ${unseen.join(", ")}: ${truncate(outcome.stdout.trim(), 512)}`,
      hint: `Without them nothing shows that candidate code holds no capability and cannot regain one. ${NEVER}`,
    };
  }
  const held = ["CapInh", "CapPrm", "CapEff", "CapAmb"].filter((name) => status.has(name) && !/^0+$/.test(status.get(name)!));
  if (held.length > 0) {
    return {
      ok: false,
      step: "setpriv",
      detail: `the probe holds capabilities: ${held.map((name) => `${name} ${status.get(name)}`).join(", ")}`,
      hint: `Candidate code must hold none: with them the CAP_SYS_ADMIN the container has would be theirs too. ${NEVER}`,
    };
  }
  if (status.get("NoNewPrivs") !== "1") {
    return {
      ok: false,
      step: "setpriv",
      detail: `the probe ran without no_new_privs (NoNewPrivs: ${status.get("NoNewPrivs")})`,
      hint:
        "setpriv must keep --no-new-privs: without it a setuid-root program in the image (su, mount, passwd) makes candidate code " +
        `root again, with the container's CAP_SYS_ADMIN. ${NEVER}`,
    };
  }
  if (!lines.includes(USERNS_REFUSED)) {
    return {
      ok: false,
      step: "seccomp",
      detail: "the probe could make a user namespace (unshare --user)",
      hint:
        "The run's seccomp filter (NO_NAMESPACES in packages/runner/src/execute.ts) is missing or lets unshare through. With CAP_SYS_ADMIN " +
        "the container's own profile allows it, and in a user namespace of its own candidate code can make mount and network namespaces " +
        `and reach far more of gVisor's kernel. ${NEVER}`,
    };
  }
  const own = lines.find((line) => line.startsWith("own: "))?.slice(5);
  const writable = lines.filter((line) => line.startsWith(WRITABLE)).map((line) => line.slice(WRITABLE.length));
  if (own === undefined || writable.at(-1) !== "end") {
    return { ok: false, step: "room", detail: "the probe did not say where it may write", hint: `Nothing shows that a run's places are its own. ${NEVER}` };
  }
  const shared = [...new Set(writable.slice(0, -1))].filter((at) => at !== own && !at.startsWith(`${own}/`) && !OWN_PLACES.has(at));
  if (shared.length > 0) {
    return {
      ok: false,
      step: "room",
      detail: `the probe may write outside its own places: ${truncate(shared.slice(0, 8).join(", "), 512)}`,
      hint:
        "What one learner's program leaves there, another's can read. Run the container read-only, or add the place to ROOM " +
        `(packages/runner/src/execute.ts). ${NEVER}`,
    };
  }
  return { ok: true };
}

/** The directory the probe runs from, as a run's own: made under `workRoot`, the slot's, holding a copy of the shell. */
async function probeDirectory(workRoot: string, slot: Slot): Promise<string> {
  const dir = await mkdtemp(join(workRoot, "selftest-"));
  const program = join(dir, PROBE_PROGRAM);
  await copyFile(PROBE_SHELL, program);
  await chmod(program, 0o755);
  // As execute() does for a run. Only root can give a file away: the runner
  // under gVisor always is (main.ts); this module's unit tests may not be.
  if (process.getuid?.() === 0) {
    await chmod(workRoot, 0o711);
    await chown(dir, slot.uid, slot.gid);
    await chown(program, slot.uid, slot.gid);
  }
  return dir;
}

/** Run the probe on `slot`, from a directory of its own under `workRoot`, and judge what it reports. */
export async function sandboxSelfTest(slot: Slot, workRoot: string, spawn: ProbeSpawner = spawnProbe): Promise<SelfTestResult> {
  let dir: string;
  try {
    dir = await probeDirectory(workRoot, slot);
  } catch (error) {
    return {
      ok: false,
      step: "workdir",
      detail: `could not prepare the probe's directory under ${workRoot}: ${(error as Error).message}`,
      hint: "Each run needs a directory of its own there: the work root (RUNNER_WORKDIR) must be writable by the runner, as /tmp is.",
    };
  }
  try {
    const probed = judgeProbe(spawn(probeCommand(slot), dir), slot);
    if (!probed.ok) return probed;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
  // A run's directory is a file system of its own (`runDirectory`), made by the runner itself.
  if (process.getuid?.() === 0) {
    try {
      await (await runDirectory(workRoot, "selftest-", slot)).remove();
    } catch (error) {
      return { ok: false, step: "room", detail: (error as Error).message, hint: `${HINTS.room} The runner mounts one for each run with mount(8), which Dockerfile.runner installs.` };
    }
  }
  return { ok: true };
}

/** The message `main.ts` exits with: what failed, why, and the probe's command line to paste into a shell. */
export function explainSelfTest(result: Extract<SelfTestResult, { ok: false }>, slot: Slot, workRoot: string): string {
  const dir = join(workRoot, "by-hand");
  const owner = `${slot.uid}:${slot.gid}`;
  return [
    `The sandbox self-test failed at ${result.step}: ${result.detail}`,
    `Likely cause: ${result.hint}`,
    "Every run would fail the same way, so the runner will not start.",
    `To try it by hand, as root in a shell in the runner's container (docs/STAGING.md, "Code runner"), paste from the next line to the end: ` +
      "the probe's directory, then the probe as every run gets it (several lines: the run's seccomp filter is Python).",
    `  mkdir -p ${shellQuote(dir)} && cp ${PROBE_SHELL} ${shellQuote(join(dir, PROBE_PROGRAM))} && chown -R ${owner} ${shellQuote(dir)} && cd ${shellQuote(dir)}`,
    `  ${probeCommand(slot).map(shellQuote).join(" ")}`,
  ].join("\n");
}
