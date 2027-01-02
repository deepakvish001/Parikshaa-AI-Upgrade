import { decodeRun, decodeWebFiles, readWebCheck, runWebCheck, WEB_SCREEN, webFileKind, type ServerRuns, type WebFiles } from "@parikshaa/core";
import { runDirectory, StopTracker, sweep, type RunRequest, type RunResult, type SandboxOptions, type TestResult } from "@parikshaa/runner";
import { startBrowser, type Browser } from "./browser.js";
import { buildProject } from "./build.js";
import { BrowserGone, CdpTimeout, inTime, PageHung, TooLate } from "./cdp.js";
import { openPage } from "./page.js";
import { judgeServer } from "./server/judge.js";
import { CRASHED, HUNG, tooLong } from "./site.js";
import type { Stage } from "./server/stage.js";

/**
 * A submission, judged: the learner's files as `source` (web-project.ts), each check as a test's `input`
 * (web-checks.ts). One browser for the submission and a fresh context for each check; the browser is ended when the
 * last check is done, or when a check hangs it (the next check then gets a new one).
 *
 * A failed check's `stdout` says why, as `{"message": {en, hg}, "step": n}`: for a visible check the page shows it, for
 * a hidden one the API drops it (practice.ts), so a hidden check tells its verdict alone.
 */

/** The most one submission may take, unless its stop rule says less. */
export const WALL_MS = 60_000;

/** The most one check may take in all, past what one slow answer of a busy judge's browser may (`PATIENCE_S`): a page that answers each question late must not hold the queue. */
const CHECK_MS = 40_000;

/** The page a project opens on: `index.html`, else its first page. */
export const entryOf = (files: WebFiles): string | undefined => (Object.hasOwn(files, "index.html") ? "index.html" : Object.keys(files).find((p) => webFileKind(p) === "html"));

/** What a project says it runs: a page's says nothing, and nor does what cannot be read. */
const runsOf = (source: string): ServerRuns | undefined => {
  try {
    return decodeRun(source)?.runs;
  } catch {
    return undefined;
  }
};

/** Asked for a server's checks where they are not switched on: the asker is told the judge is not there, not that it failed. */
export class ServersOff extends Error {
  readonly statusCode = 503;
  constructor() {
    super("This web judge runs no servers: JUDGE_SERVERS is not on, or its sandbox did not pass at start");
    this.name = "ServersOff";
  }
}

/** `server`: where a project with a server side runs (docs/content/SERVER-PROBLEM.md); without it such a project is refused. */
export function webJudge(chromium: () => string, server?: (options: SandboxOptions) => Promise<Stage>): (request: RunRequest, options: SandboxOptions) => Promise<RunResult> {
  return async (request, options) => {
    const files = decodeWebFiles(request.source, runsOf(request.source));
    const run = files === null ? null : decodeRun(request.source);
    if (files !== null && run !== null) {
      if (server === undefined) throw new ServersOff();
      return judgeServer(files, run, request, options, server, chromium);
    }
    const entry = files === null ? undefined : entryOf(files);
    if (files === null || entry === undefined) return { compiled: false, compileOutput: "The project could not be read: it needs an index.html, and only html, css, js, jsx, ts, tsx, json, svg and txt files." };
    // Built once, before any check: a project that does not build is judged by that alone, as a program that does not compile.
    const built = await buildProject(files, options);
    if ("errors" in built) return { compiled: false, compileOutput: built.errors };

    const tests: TestResult[] = [];
    const wallMs = Math.min(request.stop?.wallMs ?? WALL_MS, WALL_MS);
    const checkMs = Math.min(CHECK_MS, wallMs);
    const stop = new StopTracker({ ...request.stop, wallMs }, () => performance.now(), { testMs: 3_000 });
    let browser: Browser | null = null;
    let own: Awaited<ReturnType<typeof runDirectory>> | null = null;
    const end = async () => {
      const last = browser;
      browser = null;
      await last?.stop();
      await sweep(options.slot);
      await own?.remove();
      own = null;
    };
    const start = async (): Promise<Browser> => {
      if (browser !== null) return browser;
      own = await runDirectory(options.workRoot, "web-", options.slot);
      return (browser = await startBrowser({ dir: own.dir, slot: options.slot, path: chromium() }));
    };

    try {
      for (const [index, test] of request.tests.entries()) {
        const step = stop.next(index);
        if (step === "stop") break;
        if (step === "skip") continue;
        const check = readWebCheck(test.input);
        const began = performance.now();
        const result = (status: TestResult["status"], stdout = "", stderr = ""): TestResult => ({ id: test.id, status, timeMs: Math.round(performance.now() - began), memoryKb: null, stdout, stderr });
        let found: TestResult;
        if (check === null) found = result("checker_error", "", "This check could not be read.");
        else {
          // A browser that does not start is the judge's fault: it is thrown, and the learner is told to try again.
          const { cdp } = await start();
          const look = async () => {
            const page = await openPage(cdp, built.project, entry, { width: check.width ?? WEB_SCREEN.width, height: check.height ?? WEB_SCREEN.height });
            try {
              return await runWebCheck(check, page, files);
            } finally {
              await page.close();
            }
          };
          try {
            const outcome = await inTime(checkMs, look());
            found = outcome.ok ? result("passed") : result("wrong_answer", JSON.stringify({ message: outcome.message, step: outcome.step }));
          } catch (error) {
            // The judge itself was too slow, or a fault of its own: no verdict on the learner's page.
            if (error instanceof CdpTimeout || !(error instanceof BrowserGone)) throw error;
            const late = error instanceof TooLate ? tooLong(checkMs) : error instanceof PageHung ? HUNG : null;
            if (!(error instanceof TooLate || error instanceof PageHung)) process.stderr.write(`A page took its browser down: ${error.message}\n`);
            // Hung, late, or its page took the browser down with it (memory): a new browser for what is left.
            found = late !== null ? result("time_limit", JSON.stringify({ message: late })) : result("runtime_error", JSON.stringify({ message: CRASHED }));
            await end();
          }
        }
        tests.push(found);
        stop.record(index, found.status);
      }
      return { compiled: true, tests, stoppedEarly: stop.stoppedEarly, ...(stop.stopped === undefined ? {} : { stopped: stop.stopped }) };
    } finally {
      await end();
    }
  };
}
