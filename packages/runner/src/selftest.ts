import { spawnSync } from "node:child_process";
import { DEFAULT_LIMITS, sandboxed, truncate, type Slot } from "./execute.js";

/**
 * The sandbox, tried once before the runner serves (`main.ts`, under gVisor).
 *
 * A runner whose wrapper cannot start a program still answers /health, and
 * then fails every run as a runtime error. On staging on 1 Dec 2026 that was
 * all 888 DSA problems of a content import, each "unshare: unshare failed:
 * Operation not permitted": the container lacked CAP_SYS_ADMIN, which gVisor's
 * kernel wants before it makes namespaces. So the runner first runs one tiny program
 * through the very wrapper every run gets (`sandboxed`, on slot 0), and does
 * not start unless the program ran as candidate code must: as the slot's uid
 * and gid, as process 1 of a fresh PID namespace, holding no capabilities.
 */

/** Where it failed: a layer of the wrapper, the probe's own report, or the clock. */
export type SelfTestStep = "unshare" | "prlimit" | "setpriv" | "probe" | "timeout";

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

/** Runs a command line to its end. Tests replace it; gVisor is not here. */
export type ProbeSpawner = (command: readonly string[]) => ProbeOutcome;

const MARK = "parikshaa-sandbox-probe";
/** What the probe prints: a mark, its uid, gid and pid, then its capability sets as /proc reports them. */
export const PROBE: readonly string[] = [
  "sh",
  "-c",
  `echo ${MARK}; id -u; id -g; echo $$; grep -E '^Cap(Prm|Eff|Amb):' /proc/self/status || true`,
];
export const PROBE_TIMEOUT_MS = 15_000;

/** The probe's command line: the probe inside the same layers as any run, a short Python test's limits. */
export const probeCommand = (slot: Slot): string[] =>
  sandboxed(PROBE, { limits: DEFAULT_LIMITS, addressSpace: true, slot });

export const spawnProbe: ProbeSpawner = (command) => {
  const result = spawnSync(command[0]!, command.slice(1), {
    cwd: "/",
    // As for a run: nothing of the runner's environment, its token least of all.
    env: { PATH: process.env["PATH"] ?? "/usr/local/bin:/usr/bin:/bin", LANG: "C.UTF-8" },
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

const MISSING = (program: string) =>
  `${program} is not in the runner's image. Dockerfile.runner installs util-linux (unshare, prlimit, setpriv) and procps; rebuild it.`;
const NO_SYS_ADMIN =
  "The runner's container most likely lacks CAP_SYS_ADMIN, which gVisor's own kernel checks before it makes namespaces " +
  "(it grants nothing on the host, and candidate code never holds it). Start the runner with cap_add: [SYS_ADMIN] next to " +
  "runtime: runsc (docker-compose.yml), or --cap-add SYS_ADMIN next to --runtime runsc (deploy/aws/modules/stack/host/parikshaa-start). " +
  "Never with runc, where it is the host's.";
const HINTS: Record<"unshare" | "prlimit" | "setpriv", string> = {
  unshare: "unshare could not make the run's namespaces. Check the container's capabilities (it needs CAP_SYS_ADMIN under gVisor).",
  prlimit:
    "prlimit could not set the run's limits: a hard limit on the container itself (docker run --ulimit) may be lower than the runner's, " +
    "and raising one needs CAP_SYS_RESOURCE. Remove that ulimit.",
  setpriv:
    "setpriv could not drop to the slot's uid: the container needs CAP_SETUID and CAP_SETGID (Docker gives them by default; look for a cap_drop).",
};

/** The wrapper's own complaint: util-linux prefixes each with the tool's name. */
const COMPLAINT = /^(unshare|prlimit|setpriv): (.*)$/m;
const NAMES = ["unshare", "prlimit", "setpriv"] as const;

/** Why a probe that did not exit cleanly failed. */
function failedRun(outcome: ProbeOutcome): Extract<SelfTestResult, { ok: false }> {
  const said = truncate(`${outcome.stderr}${outcome.stdout}`.trim(), 1024) || "(no output)";
  if (outcome.error?.code === "ETIMEDOUT") {
    return {
      ok: false,
      step: "timeout",
      detail: `the probe did not finish in ${PROBE_TIMEOUT_MS / 1000} s`,
      hint: "Something in the wrapper hangs, or the machine is starved of CPU or memory. Run the probe by hand (docs/STAGING.md).",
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
    const tool = complaint[1] as (typeof NAMES)[number];
    const message = complaint[2] ?? "";
    // "unshare: failed to execute prlimit: …" is the next layer missing, not unshare failing.
    const missing = /failed to execute (\S+?):/.exec(message)?.[1];
    if (missing !== undefined) {
      const step: SelfTestStep = (NAMES as readonly string[]).includes(missing) ? (missing as SelfTestStep) : "probe";
      return { ok: false, step, detail: said, hint: MISSING(missing) };
    }
    const denied = /Operation not permitted/i.test(message);
    return { ok: false, step: tool, detail: said, hint: tool === "unshare" && denied ? NO_SYS_ADMIN : HINTS[tool] };
  }
  const ended = outcome.signal !== null ? `was killed by ${outcome.signal}` : `exited ${outcome.status}`;
  return { ok: false, step: "probe", detail: `the probe ${ended}: ${said}`, hint: "The wrapper ran, but the probe program itself failed." };
}

/** Run the probe on `slot` and judge what it reports. */
export function sandboxSelfTest(slot: Slot, spawn: ProbeSpawner = spawnProbe): SelfTestResult {
  const outcome = spawn(probeCommand(slot));
  if (outcome.error !== undefined || outcome.status !== 0 || outcome.signal !== null) return failedRun(outcome);

  const lines = outcome.stdout.split("\n").map((line) => line.trim());
  const at = lines.indexOf(MARK);
  if (at < 0) {
    return { ok: false, step: "probe", detail: `the probe exited 0 but printed no report: ${truncate(outcome.stdout.trim(), 512) || "(nothing)"}`, hint: "The wrapper ran something other than the probe." };
  }
  const [uid, gid, pid] = lines.slice(at + 1, at + 4);
  if (uid !== String(slot.uid) || gid !== String(slot.gid)) {
    return {
      ok: false,
      step: "setpriv",
      detail: `the probe ran as uid ${uid ?? "?"} gid ${gid ?? "?"}, not the slot's ${slot.uid}/${slot.gid}`,
      hint: "setpriv did not drop privileges: candidate code would run as the runner. Never serve like this.",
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
  const held = lines.filter((line) => /^Cap(Prm|Eff|Amb):/.test(line) && !/^Cap\w+:\s*0+$/.test(line));
  if (held.length > 0) {
    return {
      ok: false,
      step: "setpriv",
      detail: `the probe holds capabilities: ${held.join(", ")}`,
      hint: "Candidate code must hold none: with them the CAP_SYS_ADMIN the container has would be theirs too. Never serve like this.",
    };
  }
  return { ok: true };
}

/** The message `main.ts` exits with. */
export function explainSelfTest(result: Extract<SelfTestResult, { ok: false }>, slot: Slot): string {
  return [
    `The sandbox self-test failed at ${result.step}: ${result.detail}`,
    `Likely cause: ${result.hint}`,
    `What ran, as every run does: ${probeCommand(slot).join(" ")}`,
    "Every run would fail the same way, so the runner will not start. See docs/STAGING.md, \"Code runner\".",
  ].join("\n");
}
