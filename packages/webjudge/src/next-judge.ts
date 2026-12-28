import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { decodeWebFiles, readNextCheck, runNextCheck, WEB_SCREEN, type NextHost, type WebFiles } from "@parikshaa/core";
import { StopTracker, sweep, type RunRequest, type RunResult, type SandboxOptions, type TestResult } from "@parikshaa/runner";
import { startBrowser, type Browser } from "./browser.js";
import { BrowserGone, CdpTimeout, PageHung } from "./cdp.js";
import { buildNext, layProject, NEXT_KIT, NEXT_ORIGIN, NextServer } from "./next.js";
import { openPage, type OpenPage } from "./page.js";

/**
 * A Next.js submission, judged (docs/content/NEXT-PROBLEM.md): one build, one server, one browser, and for each check a
 * browser context of its own. A check marked `fresh` gets the server as the build left it, and so does the one after it.
 */

/** The most the checks of one submission may take, its build apart. */
const WALL_MS = 90_000;
/** A server draws a page anew where a plain page has it already, so what is expected is given longer to come. */
const SETTLE_MS = 3_000;

const HUNG = { en: "The page stopped answering: look for a loop that never ends.", hg: "Page ne jawab dena band kar diya: aisa loop dekho jo kabhi khatam nahi hota." };

/** One project, built and served. */
export class NextRun {
  readonly #server: NextServer;
  readonly #files: WebFiles;
  readonly #chromium: string;
  readonly #options: SandboxOptions;
  #browser: Browser | null = null;
  #profile: string | null = null;
  /** The server is not as the build left it (or not up yet): the next check gets it anew. */
  #used = true;

  private constructor(server: NextServer, files: WebFiles, chromium: string, options: SandboxOptions) {
    this.#server = server;
    this.#files = files;
    this.#chromium = chromium;
    this.#options = options;
  }

  /** Builds a project in `dir`, a folder of `<kit>/work`: the errors when it does not build. */
  static async make(files: WebFiles, chromium: string, options: SandboxOptions, kit: string, dir: string): Promise<NextRun | { readonly errors: string }> {
    await layProject(kit, dir, files);
    const errors = await buildNext(kit, dir);
    return errors === null ? new NextRun(new NextServer(kit, dir), files, chromium, options) : { errors };
  }

  async checks(tests: RunRequest["tests"], rule: RunRequest["stop"]): Promise<{ readonly tests: TestResult[]; readonly stop: StopTracker }> {
    const done: TestResult[] = [];
    const stop = new StopTracker({ ...rule, wallMs: Math.min(rule?.wallMs ?? WALL_MS, WALL_MS) }, () => performance.now(), { testMs: 3_000 });
    for (const [index, test] of tests.entries()) {
      const step = stop.next(index);
      if (step === "stop") break;
      if (step === "skip") continue;
      const result = await this.#check(test);
      done.push(result);
      stop.record(index, result.status);
    }
    return { tests: done, stop };
  }

  async #check(test: RunRequest["tests"][number]): Promise<TestResult> {
    const check = readNextCheck(test.input);
    const began = performance.now();
    const result = (status: TestResult["status"], stdout = "", stderr = ""): TestResult => ({ id: test.id, status, timeMs: Math.round(performance.now() - began), memoryKb: null, stdout, stderr });
    if (check === null) return result("checker_error", "", "This check could not be read.");
    if (this.#used || check.fresh === true || !this.#server.running) await this.#server.fresh();
    this.#used = check.fresh === true;
    this.#server.clearLog();
    let page: OpenPage | null = null;
    const host: NextHost = {
      page: async () =>
        (page ??= await openPage((await this.#start()).cdp, { files: {}, modules: [], line: (_path, line) => line }, "", { width: check.width ?? WEB_SCREEN.width, height: check.height ?? WEB_SCREEN.height }, { origin: NEXT_ORIGIN, path: check.path ?? "/", ask: (r) => this.#server.ask(r) })),
      send: (requests) => Promise.all(requests.map((r) => this.#server.send(r))),
      restart: async () => {
        this.#used = true;
        await this.#server.restart();
        return null;
      },
      ended: () => this.#server.ended,
      log: () => this.#server.log,
      sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    };
    try {
      const outcome = await runNextCheck(check, host, this.#files, SETTLE_MS);
      return outcome.ok ? result("passed") : result("wrong_answer", JSON.stringify({ message: outcome.message, step: outcome.step }));
    } catch (error) {
      if (error instanceof CdpTimeout || !(error instanceof BrowserGone)) throw error;
      const found = error instanceof PageHung ? result("time_limit", JSON.stringify({ message: HUNG })) : result("runtime_error", JSON.stringify({ message: { en: "The page crashed the browser.", hg: "Page ne browser ko crash kar diya." } }));
      await this.#endBrowser();
      page = null;
      return found;
    } finally {
      await (page as OpenPage | null)?.close();
    }
  }

  async #start(): Promise<Browser> {
    if (this.#browser !== null) return this.#browser;
    this.#profile = await mkdtemp(join(this.#options.workRoot, "web-"));
    return (this.#browser = await startBrowser({ dir: this.#profile, slot: null, path: this.#chromium }));
  }
  async #endBrowser(): Promise<void> {
    const last = this.#browser;
    this.#browser = null;
    await last?.stop();
    if (this.#profile !== null) await rm(this.#profile, { recursive: true, force: true, maxRetries: 3 });
    this.#profile = null;
  }

  async close(): Promise<void> {
    await this.#server.stop();
    await this.#endBrowser();
    await sweep(this.#options.slot);
  }
}

/** The judge of Next.js submissions, in the runner's shape. Each is built in a folder of its own, gone with it. */
export function nextJudge(chromium: string, kit: string = NEXT_KIT): (request: RunRequest, options: SandboxOptions) => Promise<RunResult> {
  return async (request, options) => {
    const files = decodeWebFiles(request.source, "next");
    if (files === null) return { compiled: false, compileOutput: "The project could not be read: its files stand in app/, components/, lib/ and public/, with lowercase names." };
    await mkdir(join(kit, "work"), { recursive: true });
    const dir = await mkdtemp(join(kit, "work", "p-"));
    let run: NextRun | null = null;
    try {
      const made = await NextRun.make(files, chromium, options, kit, dir);
      if ("errors" in made) return { compiled: false, compileOutput: made.errors };
      run = made;
      const { tests, stop } = await run.checks(request.tests, request.stop);
      return { compiled: true, tests, stoppedEarly: stop.stoppedEarly, ...(stop.stopped === undefined ? {} : { stopped: stop.stopped }) };
    } finally {
      await run?.close();
      await rm(dir, { recursive: true, force: true, maxRetries: 3 });
    }
  };
}
