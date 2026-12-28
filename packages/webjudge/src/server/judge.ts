import { chmod } from "node:fs/promises";
import { decodeWebFiles, notUp, readServerCheck, runsToEnd, runServerCheck, SERVER_ENTRY, type Exchange, type ServerCheck, type ServerHost, type ServerOutcome, type WebFiles } from "@parikshaa/core";
import { StopTracker, type RunRequest, type RunResult, type SandboxOptions, type TestResult } from "@parikshaa/runner";
import { WALL_MS } from "../judge.js";
import { openBox } from "./box.js";

/**
 * A server problem's submission, judged (docs/learn/WEB-STUDIO.md, part three): the learner's files as `source`, each check as a test's
 * `input` (server-checks.ts in core). Each check has a box of its own, with a program just started in it: nothing one check
 * leaves reaches the next.
 *
 * `stdout` of a check, passed or not, is what the learner may be shown of it, as JSON ({@link Shown}). For a hidden one the
 * API drops it, as it does a web problem's.
 */
export interface Shown {
  readonly message?: ServerOutcome["message"];
  readonly step?: number;
  readonly exchanges: readonly Exchange[];
  readonly log: string;
}

/** Of one answer or request, and of the log, as they are shown. */
const BODY_SHOWN = 2_000;
const LOG_SHOWN = 6_000;
const EXCHANGES_SHOWN = 20;
const short = (text: string, most: number): string => (text.length > most ? `${text.slice(0, most)}…` : text);
const shown = ({ step, request, answer }: Exchange): Exchange => ({
  step,
  request: { ...request, body: request.body === null ? null : short(request.body, BODY_SHOWN) },
  answer: "error" in answer ? answer : { ...answer, headers: answer.headers.slice(0, 40).map(([k, v]) => [short(k, 100), short(v, 500)] as const), body: short(answer.body, BODY_SHOWN) },
});

export async function judgeServer(request: RunRequest, options: SandboxOptions): Promise<RunResult> {
  const files = decodeWebFiles(request.source);
  if (files === null || !Object.hasOwn(files, SERVER_ENTRY)) return { compiled: false, compileOutput: `The project could not be read: it needs a ${SERVER_ENTRY}.` };
  if (options.slot !== null) await chmod(options.workRoot, 0o711);
  const tests: TestResult[] = [];
  const stop = new StopTracker({ ...request.stop, wallMs: Math.min(request.stop?.wallMs ?? WALL_MS, WALL_MS) }, () => performance.now(), { testMs: 3_000 });
  for (const [index, test] of request.tests.entries()) {
    const step = stop.next(index);
    if (step === "stop") break;
    if (step === "skip") continue;
    const check = readServerCheck(test.input);
    const began = performance.now();
    const { status, stdout, stderr } = check === null ? { status: "checker_error" as const, stdout: "", stderr: "This check could not be read." } : { ...(await judgeOne(check, files, options)), stderr: "" };
    tests.push({ id: test.id, status, timeMs: Math.round(performance.now() - began), memoryKb: null, stdout, stderr });
    stop.record(index, status);
  }
  return { compiled: true, tests, stoppedEarly: stop.stoppedEarly, ...(stop.stopped === undefined ? {} : { stopped: stop.stopped }) };
}

/** One check in a box of its own. A box that breaks is the judge's fault: it is thrown, and the learner is told to try again. */
async function judgeOne(check: ServerCheck, files: WebFiles, options: SandboxOptions): Promise<{ readonly status: "passed" | "wrong_answer" | "runtime_error" | "memory_limit"; readonly stdout: string }> {
  const box = await openBox({ files, entry: SERVER_ENTRY, workRoot: options.workRoot, slot: options.slot });
  try {
    const say = async (outcome: Omit<ServerOutcome, "ok">): Promise<string> => {
      const more: Shown = { ...(outcome.message === undefined ? {} : { message: outcome.message }), ...(outcome.step === undefined ? {} : { step: outcome.step }), exchanges: outcome.exchanges.slice(-EXCHANGES_SHOWN).map(shown), log: short(await box.log(), LOG_SHOWN) };
      return JSON.stringify(more);
    };
    const env = check.env ?? {};
    if (!runsToEnd(check)) {
      const up = await box.start(env);
      if (up !== "up") return { status: typeof up === "object" && "memory" in up ? "memory_limit" : "runtime_error", stdout: await say({ message: notUp(up), exchanges: [] }) };
    }
    /** How it ended, if it does so in this time: its line is dropped a moment before its end is told. */
    const gone = async (ms: number) => {
      for (const until = Date.now() + ms; box.ended() === null && Date.now() < until; ) await new Promise((r) => setTimeout(r, 20));
      return box.ended();
    };
    const host: ServerHost = {
      ask: async (requests) =>
        (await box.ask(requests.map((r) => ({ ...r, body: r.body === null ? null : Buffer.from(r.body, "utf8") })))).map((a) => ("error" in a ? a : { ...a, body: a.body.toString("utf8") })),
      restart: async () => {
        await box.stop();
        return box.start(env);
      },
      run: async (args, stdin) => {
        const { end, output } = await box.run(args, stdin, env);
        return { code: end !== null && "code" in end ? end.code : null, output, ...(end !== null && "memory" in end ? { memory: true as const } : {}) };
      },
      log: () => box.log(),
      running: async () => (await gone(100)) === null,
      file: (path) => box.file(path),
      sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    };
    const outcome = await runServerCheck(check, host);
    const last = outcome.exchanges.at(-1)?.answer;
    const end = !outcome.ok && last !== undefined && "error" in last && (last.error === "closed" || last.error === "refused") ? await gone(1_000) : box.ended();
    // It broke under a request: said as that, with the step it broke at.
    const status = outcome.ok ? "passed" : end !== null && "memory" in end ? "memory_limit" : end !== null && !runsToEnd(check) ? "runtime_error" : "wrong_answer";
    return { status, stdout: await say(outcome) };
  } finally {
    await box.close();
  }
}
