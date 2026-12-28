import { HttpCodeRunner, RunnerUnavailable, type CodeRunner } from "./client.js";
import type { RunRequest, RunResult } from "./execute.js";
import { FallbackCodeRunner, Judge0CodeRunner } from "./judge0.js";
import { SERVER, WEB } from "./languages.js";

/** Every program to the code runner, every web project to the web judge; whichever is not set up says so. */
export class WebRoutedRunner implements CodeRunner {
  readonly #code: CodeRunner | undefined;
  readonly #web: CodeRunner | undefined;

  constructor(code: CodeRunner | undefined, web: CodeRunner | undefined) {
    this.#code = code;
    this.#web = web;
  }

  run(request: RunRequest): Promise<RunResult> {
    const web = request.language === WEB || request.language === SERVER;
    const runner = web ? this.#web : this.#code;
    if (runner === undefined) return Promise.reject(new RunnerUnavailable(web ? "No web judge is configured (WEB_RUNNER_URL)" : "No code runner is configured"));
    return runner.run(request);
  }

  ahead(language: RunRequest["language"]): Promise<number | null> {
    return (language === WEB || language === SERVER ? this.#web : this.#code)?.ahead?.(language) ?? Promise.resolve(null);
  }
}

/** The web judge at `WEB_RUNNER_URL`, with `WEB_RUNNER_TOKEN` (or `RUNNER_TOKEN`); undefined when it is not set. */
export function webRunnerFromEnv(env: Readonly<Record<string, string | undefined>>): CodeRunner | undefined {
  const url = env["WEB_RUNNER_URL"];
  if (url === undefined || url === "") return undefined;
  const token = env["WEB_RUNNER_TOKEN"] || env["RUNNER_TOKEN"];
  if (token === undefined || token === "") throw new Error("Missing required environment variable: WEB_RUNNER_TOKEN (or RUNNER_TOKEN)");
  return new HttpCodeRunner(url, token);
}

/** A runner with the web judge beside it, where there is one; the runner itself where there is none. */
export function withWebRunner(code: CodeRunner, env: Readonly<Record<string, string | undefined>>): CodeRunner {
  const web = webRunnerFromEnv(env);
  return web === undefined ? code : new WebRoutedRunner(code, web);
}

/**
 * Which runner the API uses, from its environment (docs/F1-GO-LIVE-PLAN.md §5.1):
 *
 * - `RUNNER_BACKEND=gvisor` (the default): the in-house runner at `RUNNER_URL`,
 *   with `RUNNER_TOKEN`; none at all when `RUNNER_URL` is not set.
 * - `RUNNER_BACKEND=judge0`: Judge0 at `JUDGE0_URL`, with `JUDGE0_TOKEN`; and,
 *   when `RUNNER_URL` is set too, the in-house runner whenever Judge0 cannot
 *   be reached.
 *
 * With `WEB_RUNNER_URL`, web projects (Code Studio) go to the web judge there, whatever the backend; without it they
 * cannot be judged, and everything else is as it was.
 *
 * A setting that names a backend without what it needs fails at boot.
 */
export function runnerFromEnv(
  env: Readonly<Record<string, string | undefined>>,
  onFallback: (error: RunnerUnavailable) => void = () => undefined,
): CodeRunner | undefined {
  const value = (name: string) => (env[name] === undefined || env[name] === "" ? undefined : env[name]);
  const required = (name: string) => {
    const found = value(name);
    if (found === undefined) throw new Error(`Missing required environment variable: ${name}`);
    return found;
  };
  const backend = value("RUNNER_BACKEND") ?? "gvisor";
  if (backend !== "gvisor" && backend !== "judge0") throw new Error(`RUNNER_BACKEND must be gvisor or judge0, not ${backend}`);

  const runnerUrl = value("RUNNER_URL");
  const inHouse = runnerUrl === undefined ? undefined : new HttpCodeRunner(runnerUrl, required("RUNNER_TOKEN"));
  if (backend === "gvisor") return inHouse === undefined ? undefined : withWebRunner(inHouse, env);

  const timeout = value("JUDGE0_TIMEOUT_MS");
  const judge0 = new Judge0CodeRunner(required("JUDGE0_URL"), required("JUDGE0_TOKEN"), timeout === undefined ? {} : { timeoutMs: Number.parseInt(timeout, 10) });
  return withWebRunner(inHouse === undefined ? judge0 : new FallbackCodeRunner(judge0, inHouse, { onFallback }), env);
}

/**
 * How long one content-gate request may take: the gates send batches of about
 * 90 seconds of running (content-gates.ts), and a compile before them.
 */
export const CONTENT_RUNNER_TIMEOUT_MS = 150_000;

/**
 * Where the content upload's gates run (Learn PLAN P16, D26): always the own
 * runner image (Python 3.11), never Judge0, whose Python is another version.
 *
 * - `CONTENT_RUNNER_URL` set: that runner, with `CONTENT_RUNNER_TOKEN` (or
 *   `RUNNER_TOKEN`); the judge's content lane has its own slots on it.
 * - Otherwise, with `RUNNER_BACKEND=judge0`: the in-house runner at
 *   `RUNNER_URL` (the one behind Judge0), in slots of its own; null when it is
 *   not set, and content gates have no runner.
 * - Otherwise `undefined`: content gates share the learners' runner (the
 *   in-house one, or none), behind every learner's program, through a client
 *   of their own (`sharedContentClientFromEnv`).
 */
export function contentRunnerFromEnv(env: Readonly<Record<string, string | undefined>>): CodeRunner | null | undefined {
  const value = (name: string) => (env[name] === undefined || env[name] === "" ? undefined : env[name]);
  const own = value("CONTENT_RUNNER_URL");
  if (own !== undefined) {
    const token = value("CONTENT_RUNNER_TOKEN") ?? value("RUNNER_TOKEN");
    if (token === undefined) throw new Error("Missing required environment variable: CONTENT_RUNNER_TOKEN (or RUNNER_TOKEN)");
    return withWebRunner(new HttpCodeRunner(own, token, { timeoutMs: CONTENT_RUNNER_TIMEOUT_MS }), env);
  }
  if ((value("RUNNER_BACKEND") ?? "gvisor") !== "judge0") return undefined;
  const runnerUrl = value("RUNNER_URL");
  if (runnerUrl === undefined) return null;
  const token = value("RUNNER_TOKEN");
  if (token === undefined) throw new Error("Missing required environment variable: RUNNER_TOKEN");
  return withWebRunner(new HttpCodeRunner(runnerUrl, token, { timeoutMs: CONTENT_RUNNER_TIMEOUT_MS }), env);
}

/**
 * When content gates share the learners' in-house runner (`contentRunnerFromEnv`
 * gave `undefined`, and `RUNNER_URL` is set): a client of content's own for
 * it, with `CONTENT_RUNNER_TIMEOUT_MS`. The same runner and the same slots as
 * the learners' (the judge counts them together); only the patience differs,
 * as a content request can outlast a learner's 120 s. `undefined` otherwise.
 */
export function sharedContentClientFromEnv(env: Readonly<Record<string, string | undefined>>): CodeRunner | undefined {
  const value = (name: string) => (env[name] === undefined || env[name] === "" ? undefined : env[name]);
  if (value("CONTENT_RUNNER_URL") !== undefined || (value("RUNNER_BACKEND") ?? "gvisor") !== "gvisor") return undefined;
  const runnerUrl = value("RUNNER_URL");
  if (runnerUrl === undefined) return undefined;
  const token = value("RUNNER_TOKEN");
  if (token === undefined) throw new Error("Missing required environment variable: RUNNER_TOKEN");
  return withWebRunner(new HttpCodeRunner(runnerUrl, token, { timeoutMs: CONTENT_RUNNER_TIMEOUT_MS }), env);
}
