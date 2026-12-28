import { chown, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { decodeWebFiles, readNextCheck, runNextCheck, WEB_SCREEN, type NextHost, type ServerOutcome, type WebFiles } from "@parikshaa/core";
import { StopTracker, sweep, type RunRequest, type RunResult, type SandboxOptions, type Slot, type TestResult } from "@parikshaa/runner";
import { startBrowser, type Browser } from "./browser.js";
import { BrowserGone, CdpTimeout, PageHung } from "./cdp.js";
import { NEXT_ORIGIN, NextSite } from "./next.js";
import { openPage, type OpenPage } from "./page.js";
import { brief, tail } from "./server/judge.js";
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

/** The browser's uid: neither the learner's program's nor the caller's (server/sandbox.ts). */
const browserOf = (slot: Slot | null): Slot | null => (slot === null ? null : { uid: slot.uid + 3000, gid: slot.gid + 3000 });

const HUNG = { en: "The page stopped answering: look for a loop that never ends.", hg: "Page ne jawab dena band kar diya: aisa loop dekho jo kabhi khatam nahi hota." };
const CRASHED = { en: "The page crashed the browser.", hg: "Page ne browser ko crash kar diya." };

/** One project, built and served. */
export class NextRun {
  readonly #site: NextSite;
  readonly #files: WebFiles;
  readonly #chromium: string;
  readonly #options: SandboxOptions;
  #browser: Browser | null = null;
  #profile: string | null = null;
  /** The server is not as the build left it (or not up yet): the next check gets it anew. */
  #used = true;

  private constructor(site: NextSite, files: WebFiles, chromium: string, options: SandboxOptions) {
    this.#site = site;
    this.#files = files;
    this.#chromium = chromium;
    this.#options = options;
  }

  /** Builds a project on a stage, which stays its caller's to close: the errors when it does not build. */
  static async make(files: WebFiles, chromium: string, options: SandboxOptions, stage: Stage, keeps = false, buildMs?: number): Promise<NextRun | { readonly errors: string }> {
    const site = new NextSite(stage, keeps, buildMs);
    const errors = await site.build(files);
    return errors === null ? new NextRun(site, files, chromium, options) : { errors };
  }

  async checks(tests: RunRequest["tests"], rule: RunRequest["stop"]): Promise<{ readonly tests: TestResult[]; readonly stop: StopTracker }> {
    const done: { readonly index: number; readonly result: TestResult }[] = [];
    const stop = new StopTracker({ ...rule, wallMs: Math.min(rule?.wallMs ?? WALL_MS, WALL_MS) }, () => performance.now(), { testMs: 3_000 });
    // Those marked `fresh` last: each start of the server is a second under gVisor, and one between two others would cost two.
    const fresh = (index: number): boolean => readNextCheck(tests[index]!.input)?.fresh === true;
    const order = [...tests.keys()];
    for (const [at, index] of [...order.filter((i) => !fresh(i)), ...order.filter(fresh)].entries()) {
      const step = stop.next(at);
      if (step === "stop") break;
      if (step === "skip") continue;
      const result = await this.#check(tests[index]!);
      done.push({ index, result });
      stop.record(at, result.status);
    }
    return { tests: done.sort((a, b) => a.index - b.index).map((d) => d.result), stop };
  }

  async #check(test: RunRequest["tests"][number]): Promise<TestResult> {
    const check = readNextCheck(test.input);
    const began = performance.now();
    const site = this.#site;
    const result = (status: TestResult["status"], stdout = "", stderr = ""): TestResult => ({ id: test.id, status, timeMs: Math.round(performance.now() - began), memoryKb: null, stdout, stderr });
    const told = (status: TestResult["status"], o: Omit<ServerOutcome, "ok">) =>
      result(status, JSON.stringify({ ...(o.message === undefined ? {} : { message: o.message }), ...(o.step === undefined ? {} : { step: o.step }), seen: o.seen.slice(0, 40).map(brief), log: tail(site.log) }));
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
    const host: NextHost = {
      page: async () =>
        (page ??= await openPage((await this.#start()).cdp, { files: {}, modules: [], line: (_path, line) => line }, "", { width: check.width ?? WEB_SCREEN.width, height: check.height ?? WEB_SCREEN.height }, { origin: NEXT_ORIGIN, path: check.path ?? "/", ask: (r) => site.ask(r) })),
      send: (requests) => site.send(requests),
      restart: () => {
        this.#used = true;
        return site.restart();
      },
      ended: () => site.ended,
      log: () => site.log,
      sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    };
    try {
      const outcome = await runNextCheck(check, host, this.#files, SETTLE_MS);
      return told(outcome.ok ? "passed" : "wrong_answer", outcome);
    } catch (error) {
      if (error instanceof CdpTimeout || !(error instanceof BrowserGone)) throw error;
      page = null;
      await this.#endBrowser();
      return error instanceof PageHung ? told("time_limit", { message: HUNG, seen: [] }) : told("runtime_error", { message: CRASHED, seen: [] });
    } finally {
      await (page as OpenPage | null)?.close();
    }
  }

  async #start(): Promise<Browser> {
    if (this.#browser !== null) return this.#browser;
    const slot = browserOf(this.#options.slot);
    this.#profile = await mkdtemp(join(this.#options.workRoot, "web-"));
    if (slot !== null) await chown(this.#profile, slot.uid, slot.gid);
    return (this.#browser = await startBrowser({ dir: this.#profile, slot, path: this.#chromium }));
  }
  async #endBrowser(): Promise<void> {
    const last = this.#browser;
    this.#browser = null;
    await last?.stop();
    await sweep(browserOf(this.#options.slot));
    if (this.#profile !== null) await rm(this.#profile, { recursive: true, force: true, maxRetries: 3 });
    this.#profile = null;
  }

  async close(): Promise<void> {
    await this.#site.stop();
    await this.#endBrowser();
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
      const made = await NextRun.make(files, chromium, options, stage, false, buildMs);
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
