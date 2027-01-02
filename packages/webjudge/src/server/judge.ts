import { isServerStep, readServerCheck, runPageStep, runsPython, runServerCheck, type PageOwnStep, type WebStep, SERVER_PROGRAM_MS, type ServerCheck, type ServerDatabaseView, type ServerHost, type ServerOutcome, type ServerRan, type ServerRun, type ServerSeen, type WebFiles, type WebWords } from "@parikshaa/core";
import { StopTracker, type RunRequest, type RunResult, type SandboxOptions, type TestResult } from "@parikshaa/runner";
import { BrowserGone, CdpTimeout, PageHung } from "../cdp.js";
import type { OpenPage } from "../page.js";
import { askSite, CRASHED, HUNG, SiteBrowser } from "../site.js";
import { MEMORY_MB } from "./sandbox.js";
import { TEXT_BYTES, type Database, type Program, type Stage } from "./stage.js";

/**
 * A submission with a server side, judged: for each check a folder of its own with the learner's files, the problem's
 * database if it has one, and their program started afresh in it. The checks and what they expect stay here; the
 * program sees requests as they come.
 *
 * A result's `stdout` holds, for the Requests panel, `{"message"?, "step"?, "seen": [each request and its answer], "log", "db"?}`.
 */
export const SERVER_WALL_MS = 60_000;
const START_MS = 10_000;
const ELSEWHERE_MS = 1_500;
/** How long a server told to stop has to finish what it is doing. */
const STOP_MS = 3_000;
/** The most one check may take in all: a server that answers each request late must not hold the queue. */
const CHECK_MS = 25_000;
/** What a page shows may wait for an answer of its server. */
const PAGE_SETTLE_MS = 2_000;
/** How long what a program left behind may still write once it has ended. */
const LEFT_MS = 300;
/** How long a server's end may take to be known once its connections closed or a limit ended it: on a busy machine, long after. */
const GONE_MS = 1_500;
/** The same after any other failure, when nothing says that it ended: its answer may have been cut short by that. */
const MOMENT_MS = 50;
/** Of each text a learner is shown; less of each when all of a check's together are too long. */
const SHOWN = [4_000, 1_000, 200] as const;
const SHOWN_BYTES = 150_000;
const HEADER = 300;

/** What a process wrote, up to a limit; past it `over` is called once. */
class Written {
  #chunks: Buffer[] = [];
  #size = 0;
  add(chunk: Buffer, over: () => void): void {
    if (this.#size >= TEXT_BYTES) return;
    this.#chunks.push(chunk.subarray(0, TEXT_BYTES - this.#size));
    this.#size += chunk.length;
    if (this.#size >= TEXT_BYTES) over();
  }
  text(): string {
    if (this.#chunks.length > 1) this.#chunks = [Buffer.concat(this.#chunks)];
    return this.#chunks[0]?.toString("utf8") ?? "";
  }
}

/** What a sandbox's first process says of a program a signal ended: 128 and the signal's number, for those a crash or a limit sends. */
const BY_SIGNAL: Readonly<Record<number, NodeJS.Signals>> = { 132: "SIGILL", 133: "SIGTRAP", 134: "SIGABRT", 135: "SIGBUS", 136: "SIGFPE", 137: "SIGKILL", 139: "SIGSEGV", 143: "SIGTERM", 152: "SIGXCPU", 153: "SIGXFSZ" };
const exitOf = (code: number | null): number | null => (code !== null && code in BY_SIGNAL ? null : code);

const words = (en: string, hg: string): WebWords => ({ en, hg });
/** Why a server did not come up, in words, from what it wrote. `port`: how its language reads the port it is given. */
function notUp(log: string, exit: number | null | undefined, port: string): WebWords {
  const missing = /(?:Cannot find (?:package|module)|No module named) '([^'./][^']*)'/.exec(log)?.[1];
  if (missing !== undefined) return words(`There is no package ${missing} here. This problem gives only the packages its statement names.`, `Yahan ${missing} package nahi hai. Is problem me wahi packages milte hain jo statement me likhe hain.`);
  if (exit === undefined) return words(`The server did not listen on ${port} in 10 seconds.`, `Server ne 10 second me ${port} par sunna shuru nahi kiya.`);
  // Python's last word is the error itself; what it was handling when that came stands above it.
  const lines = log.split("\n");
  const why = (log.includes("Traceback (most recent call last)") ? lines.reverse() : lines).find((l) => /^\s*(?:\w*Error|Error \[)/.test(l))?.trim();
  const said = why === undefined ? "" : `: ${why.slice(0, 200)}`;
  return words(`The server stopped before it was ready${said}`, `Server taiyaar hone se pehle hi ruk gaya${said}`);
}

/** What a learner is shown of their database: so many collections, so many documents of each, and for no longer than this. */
const VIEW = { collections: 12, docs: 20, bytes: 30_000, ms: 2_000 } as const;
/** The database as a check left it; undefined when it does not say. A problem's own verdict never hangs on it. */
export async function viewOf(db: Database): Promise<ServerDatabaseView | undefined> {
  const look = async (): Promise<ServerDatabaseView | undefined> => {
    const batch = (r: Record<string, unknown>) => (r["cursor"] as { firstBatch: unknown[] }).firstBatch;
    const long = (what: unknown): boolean => JSON.stringify(what).length > VIEW.bytes;
    const names = batch(await db.command({ listCollections: 1, nameOnly: true })).map((c) => String((c as { name: unknown }).name)).sort();
    const all: [string, { count: number; docs: unknown[] }][] = [];
    for (const name of names.slice(0, VIEW.collections)) {
      const { n } = await db.command({ count: name });
      const found = await db.command({ find: name, limit: VIEW.docs, singleBatch: true });
      // Too much to be told at all: the count alone. And no more of one is kept than may be shown, before the next is asked for.
      const docs = found["ok"] === 1 ? batch(found) : [];
      while (docs.length > 0 && long(docs)) docs.length = Math.floor(docs.length / 2);
      all.push([name, { count: Number(n), docs }]);
    }
    // Too long: fewer of each, down to the counts alone.
    for (let most: number = VIEW.docs; most > 0 && long(all); ) {
      most = Math.floor(most / 2);
      for (const [, c] of all) c.docs.length = Math.min(c.docs.length, most);
    }
    return long(all) ? undefined : Object.fromEntries(all);
  };
  let timer: NodeJS.Timeout | undefined;
  const late = new Promise<undefined>((resolve) => (timer = setTimeout(() => resolve(undefined), VIEW.ms)));
  const view = look().catch(() => undefined);
  return Promise.race([view, late]).finally(() => clearTimeout(timer));
}

interface Judged {
  readonly outcome: ServerOutcome;
  readonly db?: ServerDatabaseView;
  readonly late?: boolean;
  readonly log: string;
}

/** One check, on a stage made fresh for it. */
async function judgeCheck(check: ServerCheck, files: WebFiles, run: ServerRun, stage: Stage, browser: SiteBrowser): Promise<Judged> {
  await stage.fresh({ ...files, ...(check.files ?? {}) }, run.packages);
  const { dir } = stage;
  const seed = check.seed ?? run.seed;
  const db: Database | null = run.seed === undefined || seed === undefined ? null : await stage.database(seed);
  const python = runsPython(run.start);
  const env = {
    PATH: "/usr/local/bin:/usr/bin:/bin",
    HOME: dir,
    TMPDIR: dir,
    LANG: "C.UTF-8",
    TZ: "UTC",
    // Its log as it is written, and no files of its own making in the project's folder.
    ...(python ? { PYTHONUNBUFFERED: "1", PYTHONDONTWRITEBYTECODE: "1", PYTHONUTF8: "1" } : {}),
    ...(run.env ?? {}),
    ...(check.env ?? {}),
    ...(run.runs === "server" ? { PORT: String(stage.port) } : {}),
    ...(db === null ? {} : { MONGO_URL: db.url }),
  };
  // `-s`: nothing of the machine's own user. Never isolated (`-I`): the project's files import each other from its folder.
  const argv = python ? ["python3", "-s", ...run.start.split(" ").slice(1)] : [process.execPath, ...run.start.split(" ").slice(1)];
  const port = python ? 'os.environ["PORT"]' : "process.env.PORT";
  const log = new Written();
  /** What stopped a program that did not end of itself, for its own log. */
  let note = "";
  const why = (p: Program): string => (p.over() === "memory" ? `\n[stopped: over ${MEMORY_MB} MB of memory]\n` : (p.child.signalCode ?? BY_SIGNAL[p.child.exitCode ?? 0]) === "SIGXCPU" ? "\n[stopped: over 10 seconds of processor time]\n" : "");
  /** Once a check's time is up nothing more of it happens: what it still waits for never comes. */
  let over = false;
  const never = () => new Promise<never>(() => undefined);
  let program: Program | null = null;
  let exit: number | null | undefined;
  /** Settles once the program's end is known, with the last of its log. */
  let gone: Promise<void> = Promise.resolve();
  let address = "127.0.0.1";
  let page: OpenPage | null = null;
  /** It did not come up in its time: a few such checks are enough to know. */
  let late = false;
  /** Files as they were read since the last deed: whatever is done may change them. */
  const read = new Map<string, Promise<string | null>>();

  /** Waits for the program's end to be known, for so long at the most. */
  const end = async (ms: number): Promise<void> => {
    let timer: NodeJS.Timeout | undefined;
    await Promise.race([gone, new Promise<void>((resolve) => (timer = setTimeout(resolve, ms)))]);
    clearTimeout(timer);
  };

  const ended = (p: Program): Promise<number | null> =>
    new Promise((resolve) => {
      if (p.child.exitCode !== null || p.child.signalCode !== null) return resolve(p.child.exitCode);
      p.child.once("exit", (code) => resolve(code)).once("error", () => resolve(null));
    });

  const up = async (): Promise<WebWords | null> => {
    exit = undefined;
    const now = (program = stage.spawn(argv, env));
    now.child.stdin?.on("error", () => undefined).end();
    for (const stream of [now.child.stdout, now.child.stderr]) stream?.on("data", (chunk: Buffer) => log.add(chunk, () => ((note ||= "\n[stopped: its log passed 1 MB]\n"), now.kill())));
    // A process that is gone may still have words on their way: those are read before it counts as ended.
    gone = new Promise((resolve) => {
      now.child.once("close", (code) => {
        note ||= why(now);
        if (now === program) exit = exitOf(code);
        resolve();
      }).once("error", () => {
        if (now === program) exit = null;
        resolve();
      });
    });
    let usual: number | null | undefined;
    for (const began = performance.now(); performance.now() - began < START_MS; ) {
      if (over) return never();
      if (exit !== undefined) return notUp(log.text(), exit, port);
      const found = await stage.listening();
      if (found !== null) return (address = found), null;
      // A small server is up in less: is it up in the wrong place? Then there is no use in waiting on.
      if (usual === undefined && performance.now() - began > ELSEWHERE_MS) usual = (await stage.elsewhere?.()) ?? null;
      // One that opens a second port of its own may still come to the right one: it has a moment more.
      if (typeof usual === "number" && performance.now() - began > 2 * ELSEWHERE_MS) {
        return words(`The server listens on port ${usual}, not on ${port}, the port it is given.`, `Server port ${usual} par sun raha hai, ${port} par nahi, jo port use diya gaya hai.`);
      }
      await new Promise((r) => setTimeout(r, 25));
    }
    late = true;
    return notUp(log.text(), undefined, port);
  };
  const down = async () => {
    const last = program;
    program = null;
    if (last === null) return;
    last.stop();
    const late = setTimeout(() => last.kill(), STOP_MS);
    await ended(last);
    clearTimeout(late);
    last.kill();
  };

  const host: ServerHost = {
    send: async (requests) => {
      read.clear();
      if (over) return never();
      const answers = await stage.send(address, requests);
      // The check fails here either way. Whether the server ended, and why, is worth a moment: it is what the learner needs to know.
      if (answers.some((a) => "failed" in a && a.failed === "closed")) await end(GONE_MS);
      return answers;
    },
    restart: async () => (read.clear(), over ? never() : (await down(), over ? never() : up())),
    run: async (args, stdin) => {
      read.clear();
      if (over) return never();
      const now = stage.spawn([...argv, ...args], env);
      const [out, err] = [new Written(), new Written()];
      let stopped: ServerRan["stopped"];
      const stop = (why: NonNullable<ServerRan["stopped"]>) => ((stopped ??= why), now.kill());
      now.child.stdout?.on("data", (chunk: Buffer) => out.add(chunk, () => stop("large")));
      now.child.stderr?.on("data", (chunk: Buffer) => err.add(chunk, () => stop("large")));
      now.child.stdin?.on("error", () => undefined).end(stdin);
      const timer = setTimeout(() => stop("slow"), SERVER_PROGRAM_MS);
      // Its streams close with it, unless a process it left behind holds them: that one is given a moment, then ended.
      now.child.once("exit", () => setTimeout(() => now.kill(), LEFT_MS).unref());
      const code = await new Promise<number | null>((resolve) => now.child.once("close", (c) => resolve(c)).once("error", () => resolve(null)));
      clearTimeout(timer);
      now.kill();
      return { stdout: out.text(), stderr: `${err.text()}${why(now)}`, exit: exitOf(code), ...(stopped === undefined ? {} : { stopped }) };
    },
    log: () => log.text() + note,
    ended: () => (exit === undefined ? null : { exit }),
    file: async (path, again = false) => {
      if (over) return never();
      // Each reading is a process in the sandbox: several expectations of one file, one after the other, share one.
      if (again || !read.has(path)) read.set(path, stage.read(path));
      return read.get(path)!;
    },
    find: async (collection, filter) => {
      if (db === null) throw new Error("This problem has no database");
      return db.find(collection, filter);
    },
    sleep: (ms) => {
      read.clear();
      return new Promise((r) => setTimeout(r, ms));
    },
    // The address is one name for the browser, whichever of the two the server listens on.
    other: async (step) => {
      read.clear();
      page ??= await browser.open(check, { origin: `http://localhost:${stage.port}`, path: check.path ?? "/", ask: askSite((requests) => stage.send(address, requests)) });
      return runPageStep(step as WebStep | PageOwnStep, page, files, PAGE_SETTLE_MS);
    },
  };

  if (run.runs === "server") {
    const wrong = await up();
    if (wrong !== null) return { outcome: { ok: false, message: wrong, seen: [] }, log: log.text() + note, late };
  }
  let timer: NodeJS.Timeout | undefined;
  const tooLong = new Promise<ServerOutcome>((resolve) => {
    timer = setTimeout(() => resolve({ ok: false, message: words(`This check took over ${CHECK_MS / 1000} seconds in all.`, `Is check me kul ${CHECK_MS / 1000} second se zyada lage.`), seen: [] }), CHECK_MS);
  });
  // A page that hangs the browser, or takes it down, is that check's verdict; the next gets a new browser.
  const done = runServerCheck(check, host, files).catch(async (error: unknown): Promise<ServerOutcome> => {
    if (error instanceof CdpTimeout || !(error instanceof BrowserGone)) throw error;
    page = null;
    await browser.end();
    if (!(error instanceof PageHung)) process.stderr.write(`A page took its browser down: ${error.message}\n`);
    return { ok: false, message: error instanceof PageHung ? HUNG : CRASHED, seen: [] };
  });
  let outcome: ServerOutcome;
  try {
    outcome = await Promise.race([done, tooLong]);
  } finally {
    clearTimeout(timer);
    over = true;
    done.catch(() => undefined);
    // One still busy when the time ran out goes with its browser: closing its page could wait for it.
    if (page !== null) await (page as OpenPage).close().catch(() => browser.end());
  }
  // An answer without a length ends with its connection: cut short by the server's end it looks whole. The log still says why.
  if (!outcome.ok && run.runs === "server") await end((program as Program | null)?.over() === "memory" ? GONE_MS : MOMENT_MS);
  const view = db === null ? undefined : await viewOf(db);
  return { outcome, log: log.text() + note, ...(view === undefined ? {} : { db: view }) };
}

const cut = (s: string, n: number): string => (s.length > n ? `${s.slice(0, n)}…` : s);
const brief = (s: ServerSeen, n: number): ServerSeen =>
  "ran" in s
    ? { ...s, run: { ...s.run, stdin: cut(s.run.stdin, n) }, ran: { ...s.ran, stdout: cut(s.ran.stdout, n), stderr: cut(s.ran.stderr, n) } }
    : {
        ...s,
        request: { ...s.request, ...(s.request.body === undefined ? {} : { body: cut(s.request.body, n) }) },
        ...(s.answer === undefined ? {} : { answer: { ...s.answer, headers: s.answer.headers.slice(0, 40).map(([name, v]) => [name, cut(v, HEADER)] as const), body: cut(s.answer.body, n) } }),
      };
/** What a learner is shown of a check: why it failed, each request and its answer, the end of the log, and what the database holds. */
export function shown({ message, step, seen }: ServerOutcome, log: string, db?: ServerDatabaseView): string {
  let text = "";
  for (const n of SHOWN) {
    text = JSON.stringify({ ...(message === undefined ? {} : { message }), ...(step === undefined ? {} : { step }), seen: seen.slice(0, 40).map((s) => brief(s, n)), log: log.length > 2 * n ? `…${log.slice(-2 * n)}` : log, ...(db === undefined ? {} : { db }) });
    if (text.length <= SHOWN_BYTES) break;
  }
  return text;
}

export async function judgeServer(files: WebFiles, run: ServerRun, request: RunRequest, options: SandboxOptions, stageOf: (options: SandboxOptions) => Promise<Stage>, chromium: () => string): Promise<RunResult> {
  const stage = await stageOf(options);
  const looks = request.tests.some((t) => readServerCheck(t.input)?.steps.some((s) => !isServerStep(s)) === true);
  const browser = new SiteBrowser(looks ? chromium() : "", options);
  try {
    return await judgeAll(files, run, request, stage, browser);
  } finally {
    try {
      await browser.end();
    } finally {
      await stage.close();
    }
  }
}

async function judgeAll(files: WebFiles, run: ServerRun, request: RunRequest, stage: Stage, browser: SiteBrowser): Promise<RunResult> {
  const tests: TestResult[] = [];
  const stop = new StopTracker({ ...request.stop, wallMs: Math.min(request.stop?.wallMs ?? SERVER_WALL_MS, SERVER_WALL_MS) }, () => performance.now(), { testMs: 2_000 });
  for (const [index, test] of request.tests.entries()) {
    const next = stop.next(index);
    if (next === "stop") break;
    if (next === "skip") continue;
    const check = readServerCheck(test.input);
    const began = performance.now();
    const result = (status: TestResult["status"], stdout = "", stderr = ""): TestResult => ({ id: test.id, status, timeMs: Math.round(performance.now() - began), memoryKb: null, stdout, stderr });
    let found: TestResult;
    if (check === null) found = result("checker_error", "", "This check could not be read.");
    else {
      const { outcome, log, db, late } = await judgeCheck(check, files, run, stage, browser);
      found = result(outcome.ok ? "passed" : late === true ? "time_limit" : "wrong_answer", shown(outcome, log, db));
    }
    tests.push(found);
    stop.record(index, found.status);
  }
  return { compiled: true, tests, stoppedEarly: stop.stoppedEarly, ...(stop.stopped === undefined ? {} : { stopped: stop.stopped }) };
}
