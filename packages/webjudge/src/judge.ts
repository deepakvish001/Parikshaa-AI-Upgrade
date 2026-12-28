import { chmod, chown, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { decodeWebFiles, readWebCheck, runWebCheck, WEB_SCREEN, webFileKind, type WebFiles } from "@parikshaa/core";
import { StopTracker, sweep, type RunRequest, type RunResult, type SandboxOptions, type TestResult } from "@parikshaa/runner";
import { startBrowser, type Browser } from "./browser.js";
import { BrowserGone, CdpTimeout } from "./cdp.js";
import { openPage } from "./page.js";

/**
 * A submission, judged: the learner's files as `source` (web-project.ts), each check as a test's `input`
 * (web-checks.ts). One browser for the submission and a fresh context for each check; the browser is ended when the
 * last check is done, or when a check hangs it (the next check then gets a new one).
 *
 * A failed check's `stdout` says why, as `{"message": {en, hg}, "step": n}`: for a visible check the page shows it, for
 * a hidden one the API drops it (practice.ts), so a hidden check tells its verdict alone.
 */

/** The most one check may take, its page's loading included. */
export const CHECK_MS = 12_000;
/** The most one submission may take, unless its stop rule says less. */
export const WALL_MS = 60_000;

/** The page a project opens on: `index.html`, else its first page. */
export const entryOf = (files: WebFiles): string | undefined => (Object.hasOwn(files, "index.html") ? "index.html" : Object.keys(files).find((p) => webFileKind(p) === "html"));

const HUNG = {
  en: "The page stopped answering: look for a loop that never ends.",
  hg: "Page ne jawab dena band kar diya: aisa loop dekho jo kabhi khatam nahi hota.",
};

class CheckTimeout extends Error {}
const within = <T>(work: Promise<T>, ms: number): Promise<T> =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new CheckTimeout()), ms);
    work.then(resolve, reject).finally(() => clearTimeout(timer));
  });

export function webJudge(chromium: string): (request: RunRequest, options: SandboxOptions) => Promise<RunResult> {
  return async (request, options) => {
    const files = decodeWebFiles(request.source);
    const entry = files === null ? undefined : entryOf(files);
    if (files === null || entry === undefined) return { compiled: false, compileOutput: "The project could not be read: it needs an index.html, and only html, css, js, json, svg and txt files." };
    if (options.slot !== null) await chmod(options.workRoot, 0o711);

    const tests: TestResult[] = [];
    const stop = new StopTracker({ ...request.stop, wallMs: Math.min(request.stop?.wallMs ?? WALL_MS, WALL_MS) }, () => performance.now(), { testMs: CHECK_MS / 2 });
    let browser: Browser | null = null;
    let dir: string | null = null;
    const end = async () => {
      const last = browser;
      browser = null;
      await last?.stop();
      await sweep(options.slot);
      if (dir !== null) await rm(dir, { recursive: true, force: true, maxRetries: 3 });
      dir = null;
    };
    const start = async (): Promise<Browser> => {
      if (browser !== null) return browser;
      dir = await mkdtemp(join(options.workRoot, "web-"));
      if (options.slot !== null) await chown(dir, options.slot.uid, options.slot.gid);
      return (browser = await startBrowser({ dir, slot: options.slot, path: chromium }));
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
          try {
            found = await within(
              (async () => {
                const page = await openPage(cdp, files, entry, { width: check.width ?? WEB_SCREEN.width, height: check.height ?? WEB_SCREEN.height });
                try {
                  const outcome = await runWebCheck(check, page, files);
                  return outcome.ok ? result("passed") : result("wrong_answer", JSON.stringify({ message: outcome.message, step: outcome.step }));
                } finally {
                  await page.close();
                }
              })(),
              CHECK_MS,
            );
          } catch (error) {
            const hung = error instanceof CdpTimeout || error instanceof CheckTimeout;
            if (!hung && !(error instanceof BrowserGone)) throw error;
            // Hung, or its page took the browser down with it (memory): a new browser for what is left.
            found = hung ? result("time_limit", JSON.stringify({ message: HUNG })) : result("runtime_error", JSON.stringify({ message: { en: "The page crashed the browser.", hg: "Page ne browser ko crash kar diya." } }));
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
