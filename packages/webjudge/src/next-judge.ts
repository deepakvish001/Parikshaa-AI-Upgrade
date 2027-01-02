import { decodeNextSettings, decodeWebFiles, readNextCheck, runNextCheck, type NextHost, type NextSettings, type ServerOutcome, type WebFiles } from "@parikshaa/core";
import { StopTracker, type RunRequest, type RunResult, type SandboxOptions, type TestResult } from "@parikshaa/runner";
import { BrowserGone, CdpTimeout, inTime, PageHung, TooLate } from "./cdp.js";
import { NEXT_ORIGIN, NextSite, type NextOptions } from "./next.js";
import type { OpenPage } from "./page.js";
import { shown } from "./server/judge.js";
import { CRASHED, HUNG, SiteBrowser, tooLong } from "./site.js";
import type { Stage } from "./server/stage.js";

/**
 * A Next.js submission, judged (docs/content/NEXT-PROBLEM.md): one build, one server, one browser, and for each check a
 * browser context of its own. A check marked `fresh` gets the server as the build left it, and so does the one after it.
 *
 * The browser and the site are in sandboxes of their own, each without a network: what a page asks of its site is handed over by the
 * judge, one request at a time (page.ts, `Site`). A result's `stdout` is a server problem's: `{"message"?, "step"?, "seen", "log"}`.
 */

/** The most the checks of one submission may take, its build apart. */
const WALL_MS = 90_000;
/** A server draws a page anew where a plain page has it already, so what is expected is given longer to come. */
const SETTLE_MS = 3_000;
/** The most one check may take in all, the site's start apart (`CHECK_MS`, judge.ts). */
const CHECK_MS = 45_000;

/** One project, built and served. */
export class NextRun {
  readonly #site: NextSite;
  readonly #files: WebFiles;
  readonly #browser: SiteBrowser;
  /** The server is not as the build left it (or not up yet): the next check gets it anew. */
  #used = true;

  private constructor(site: NextSite, files: WebFiles, chromium: string, options: SandboxOptions) {
    this.#site = site;
    this.#files = files;
    this.#browser = new SiteBrowser(chromium, options);
  }

  /** Builds a project on a stage, which stays its caller's to close: the errors when it does not build. */
  static async make(files: WebFiles, settings: NextSettings, chromium: string, options: SandboxOptions, stage: Stage, how?: NextOptions): Promise<NextRun | { readonly errors: string }> {
    const site = new NextSite(stage, settings, how);
    const errors = await site.build(files);
    return errors === null ? new NextRun(site, files, chromium, options) : { errors };
  }

  async checks(tests: RunRequest["tests"], rule: RunRequest["stop"]): Promise<{ readonly tests: TestResult[]; readonly stop: StopTracker }> {
    const done: { readonly index: number; readonly result: TestResult }[] = [];
    const wallMs = Math.min(rule?.wallMs ?? WALL_MS, WALL_MS);
    const stop = new StopTracker({ ...rule, wallMs }, () => performance.now(), { testMs: 3_000 });
    // Those marked `fresh` last: each start of the server is a second under gVisor, and one between two others would cost two.
    const fresh = (index: number): boolean => readNextCheck(tests[index]!.input)?.fresh === true;
    const order = [...tests.keys()];
    for (const [at, index] of [...order.filter((i) => !fresh(i)), ...order.filter(fresh)].entries()) {
      const step = stop.next(at);
      if (step === "stop") break;
      if (step === "skip") continue;
      const result = await this.#check(tests[index]!, Math.min(CHECK_MS, wallMs));
      done.push({ index, result });
      stop.record(at, result.status);
    }
    return { tests: done.sort((a, b) => a.index - b.index).map((d) => d.result), stop };
  }

  async #check(test: RunRequest["tests"][number], checkMs: number): Promise<TestResult> {
    const check = readNextCheck(test.input);
    const began = performance.now();
    const site = this.#site;
    const result = (status: TestResult["status"], stdout = "", stderr = ""): TestResult => ({ id: test.id, status, timeMs: Math.round(performance.now() - began), memoryKb: null, stdout, stderr });
    const told = (status: TestResult["status"], o: Omit<ServerOutcome, "ok">) => result(status, shown({ ok: status === "passed", ...o }, site.log));
    if (check === null) return result("checker_error", "", "This check could not be read.");
    site.clearLog();
    if (this.#used || check.fresh === true || !site.well) {
      const wrong = await site.fresh();
      if (wrong !== null) return told("wrong_answer", { message: wrong, seen: [] });
      // Next.js's own words of its start are not the learner's log.
      site.clearLog();
    }
    this.#used = check.fresh === true;
    let page: OpenPage | null = null;
    /** Once its time is up nothing more of a check happens: what it still waits for never comes. */
    let over = false;
    const unlessOver = <T>(what: () => Promise<T>): Promise<T> => (over ? new Promise<never>(() => undefined) : what());
    const host: NextHost = {
      page: () => unlessOver(async () => (page ??= await this.#browser.open(check, { origin: NEXT_ORIGIN, path: check.path ?? "/", ask: site.ask }))),
      send: (requests) => unlessOver(() => site.send(requests)),
      restart: () =>
        unlessOver(() => {
          this.#used = true;
          return site.restart();
        }),
      ended: () => site.ended,
      log: () => site.log,
      sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    };
    try {
      const outcome = await inTime(checkMs, runNextCheck(check, host, this.#files, SETTLE_MS));
      return told(outcome.ok ? "passed" : "wrong_answer", outcome);
    } catch (error) {
      if (error instanceof CdpTimeout || !(error instanceof BrowserGone)) throw error;
      page = null;
      await this.#browser.end();
      if (error instanceof TooLate) {
        // What it was waiting for may still be going on in the site.
        this.#used = true;
        return told("time_limit", { message: tooLong(checkMs), seen: [] });
      }
      if (!(error instanceof PageHung)) process.stderr.write(`A page took its browser down: ${error.message}\n`);
      return error instanceof PageHung ? told("time_limit", { message: HUNG, seen: [] }) : told("runtime_error", { message: CRASHED, seen: [] });
    } finally {
      over = true;
      await (page as OpenPage | null)?.close();
    }
  }

  async close(): Promise<void> {
    await this.#site.stop();
    await this.#browser.end();
  }
}

/** The judge of Next.js submissions, in the runner's shape: each on a stage of its own, gone with it. */
export function nextJudge(chromium: string, stageOf: (options: SandboxOptions) => Promise<Stage>, buildMs?: number): (request: RunRequest, options: SandboxOptions) => Promise<RunResult> {
  return async (request, options) => {
    const files = decodeWebFiles(request.source, "next");
    if (files === null) return { compiled: false, compileOutput: "The project could not be read: its files stand in app/, components/, lib/ and public/, with lowercase names." };
    const stage = await stageOf(options);
    let run: NextRun | null = null;
    try {
      const made = await NextRun.make(files, decodeNextSettings(request.source), chromium, options, stage, buildMs === undefined ? {} : { buildMs });
      if ("errors" in made) return { compiled: false, compileOutput: made.errors };
      run = made;
      const { tests, stop } = await run.checks(request.tests, request.stop);
      return { compiled: true, tests, stoppedEarly: stop.stoppedEarly, ...(stop.stopped === undefined ? {} : { stopped: stop.stopped }) };
    } finally {
      try {
        await run?.close();
      } finally {
        await stage.close();
      }
    }
  };
}
