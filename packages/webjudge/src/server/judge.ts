import { constants } from "node:fs";
import { mkdir, mkdtemp, open, rm, symlink, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { readServerCheck, runServerCheck, SERVER_PACKAGES, SERVER_PROGRAM_MS, type ServerCheck, type ServerHost, type ServerOutcome, type ServerRan, type ServerRun, type ServerSeen, type WebFiles, type WebWords } from "@parikshaa/core";
import { StopTracker, type RunRequest, type RunResult, type SandboxOptions, type TestResult } from "@parikshaa/runner";
import type { Database, Program, Stage } from "./stage.js";

/**
 * A submission with a server side, judged: for each check a folder of its own with the learner's files, the problem's
 * database if it has one, and their program started afresh in it. The checks and what they expect stay here; the
 * program sees requests as they come.
 *
 * A result's `stdout` holds, for the Requests panel, `{"message"?, "step"?, "seen": [each request and its answer], "log"}`.
 */
export const SERVER_WALL_MS = 60_000;
const START_MS = 10_000;
/** How long a server told to stop has to finish what it is doing. */
const STOP_MS = 3_000;
export const LOG_BYTES = 1024 * 1024;
/** Of each text a learner is shown. */
const SHOWN = 4_000;

/** The folder of a given package, by our own lock file. */
const require = createRequire(import.meta.url);
export function packageFolder(name: string): string {
  for (const base of require.resolve.paths(name) ?? []) {
    try {
      return dirname(require.resolve(join(base, name, "package.json")));
    } catch {
      // Not in this one.
    }
  }
  throw new Error(`The package ${name} is not installed`);
}

/** What a process wrote, up to a limit; past it `over` is called once. */
class Written {
  #chunks: Buffer[] = [];
  #size = 0;
  add(chunk: Buffer, over: () => void): void {
    if (this.#size >= LOG_BYTES) return;
    this.#chunks.push(chunk.subarray(0, LOG_BYTES - this.#size));
    this.#size += chunk.length;
    if (this.#size >= LOG_BYTES) over();
  }
  text(): string {
    if (this.#chunks.length > 1) this.#chunks = [Buffer.concat(this.#chunks)];
    return this.#chunks[0]?.toString("utf8") ?? "";
  }
}

const words = (en: string, hg: string): WebWords => ({ en, hg });
/** Why a server did not come up, in words, from what it wrote. */
function notUp(log: string, exit: number | null | undefined): WebWords {
  const missing = /Cannot find (?:package|module) '([^'./][^']*)'/.exec(log)?.[1];
  if (missing !== undefined) return words(`There is no package ${missing} here. This problem gives only the packages its statement names.`, `Yahan ${missing} package nahi hai. Is problem me wahi packages milte hain jo statement me likhe hain.`);
  if (exit === undefined) return words("The server did not listen on process.env.PORT in 10 seconds.", "Server ne 10 second me process.env.PORT par sunna shuru nahi kiya.");
  const why = log.split("\n").find((l) => /^\s*(?:\w*Error|Error \[)/.test(l))?.trim();
  const said = why === undefined ? "" : `: ${why.slice(0, 200)}`;
  return words(`The server stopped before it was ready${said}`, `Server taiyaar hone se pehle hi ruk gaya${said}`);
}

/** A file a learner's program may have made: never through a link, never something other than a file, never past the limit. */
async function readMade(path: string): Promise<string | null> {
  let handle;
  try {
    handle = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  } catch {
    return null;
  }
  try {
    const about = await handle.stat();
    if (!about.isFile()) return null;
    const buffer = Buffer.alloc(Math.min(about.size, LOG_BYTES));
    const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
    return buffer.subarray(0, bytesRead).toString("utf8");
  } finally {
    await handle.close();
  }
}

export async function layOut(dir: string, files: WebFiles, run: ServerRun): Promise<void> {
  for (const [path, text] of Object.entries(files)) {
    if (path.includes("/")) await mkdir(join(dir, dirname(path)), { recursive: true });
    await writeFile(join(dir, path), text);
  }
  await mkdir(join(dir, "node_modules"));
  for (const name of run.packages) if (SERVER_PACKAGES.includes(name)) await symlink(packageFolder(name), join(dir, "node_modules", name), "dir");
}

interface Judged {
  readonly outcome: ServerOutcome;
  readonly log: string;
}

/** One check, in a folder and on a stage of its own. */
async function judgeCheck(check: ServerCheck, files: WebFiles, run: ServerRun, dir: string, stage: Stage): Promise<Judged> {
  const all = { ...files, ...(check.files ?? {}) };
  await layOut(dir, all, run);
  const seed = check.seed ?? run.seed;
  const db: Database | null = run.seed === undefined || seed === undefined ? null : await stage.database(seed);
  const env = {
    PATH: "/usr/local/bin:/usr/bin:/bin",
    HOME: dir,
    TMPDIR: dir,
    LANG: "C.UTF-8",
    TZ: "UTC",
    ...(run.env ?? {}),
    ...(check.env ?? {}),
    ...(run.runs === "server" ? { PORT: String(stage.port) } : {}),
    ...(db === null ? {} : { MONGO_URL: db.url }),
  };
  const argv = [process.execPath, ...run.start.split(" ").slice(1)];
  const log = new Written();
  let program: Program | null = null;
  let exit: number | null | undefined;
  let address = "127.0.0.1";

  const ended = (p: Program): Promise<number | null> =>
    new Promise((resolve) => {
      if (p.child.exitCode !== null || p.child.signalCode !== null) return resolve(p.child.exitCode);
      p.child.once("exit", (code) => resolve(code)).once("error", () => resolve(null));
    });

  const up = async (): Promise<WebWords | null> => {
    exit = undefined;
    const now = (program = stage.spawn(argv, { cwd: dir, env }));
    now.child.stdin?.on("error", () => undefined).end();
    for (const stream of [now.child.stdout, now.child.stderr]) stream?.on("data", (chunk: Buffer) => log.add(chunk, () => now.signal("SIGKILL")));
    // A process that is gone may still have words on their way: those are read before it counts as ended.
    now.child.once("close", (code) => now === program && (exit = code)).once("error", () => now === program && (exit = null));
    for (const began = performance.now(); performance.now() - began < START_MS; ) {
      if (exit !== undefined) return notUp(log.text(), exit);
      const found = await stage.listening();
      if (found !== null) return (address = found), null;
      await new Promise((r) => setTimeout(r, 25));
    }
    return notUp(log.text(), undefined);
  };
  const down = async () => {
    const last = program;
    program = null;
    if (last === null) return;
    last.signal("SIGTERM");
    const late = setTimeout(() => last.signal("SIGKILL"), STOP_MS);
    await ended(last);
    clearTimeout(late);
    last.signal("SIGKILL");
  };

  const host: ServerHost = {
    send: (requests) => stage.send(address, requests),
    restart: async () => (await down(), up()),
    run: async (args, stdin) => {
      const now = stage.spawn([...argv, ...args], { cwd: dir, env });
      const [out, err] = [new Written(), new Written()];
      let stopped: ServerRan["stopped"];
      const stop = (why: NonNullable<ServerRan["stopped"]>) => ((stopped ??= why), now.signal("SIGKILL"));
      now.child.stdout?.on("data", (chunk: Buffer) => out.add(chunk, () => stop("large")));
      now.child.stderr?.on("data", (chunk: Buffer) => err.add(chunk, () => stop("large")));
      now.child.stdin?.on("error", () => undefined).end(stdin);
      const timer = setTimeout(() => stop("slow"), SERVER_PROGRAM_MS);
      // `close` waits for its streams too, which a process it left behind may hold: not longer than the program's time.
      const code = await new Promise<number | null>((resolve) => now.child.once("close", (c) => resolve(c)).once("error", () => resolve(null)));
      clearTimeout(timer);
      now.signal("SIGKILL");
      return { stdout: out.text(), stderr: err.text(), exit: code, ...(stopped === undefined ? {} : { stopped }) };
    },
    log: () => log.text(),
    ended: () => (exit === undefined ? null : { exit }),
    file: (path) => readMade(join(dir, path)),
    find: async (collection, filter) => {
      if (db === null) throw new Error("This problem has no database");
      return db.find(collection, filter);
    },
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
  };

  if (run.runs === "server") {
    const wrong = await up();
    if (wrong !== null) return { outcome: { ok: false, message: wrong, seen: [] }, log: log.text() };
  }
  const outcome = await runServerCheck(check, host, files);
  return { outcome, log: log.text() };
}

const short = (s: string): string => (s.length > SHOWN ? `${s.slice(0, SHOWN)}…` : s);
const tail = (s: string): string => (s.length > 2 * SHOWN ? `…${s.slice(-2 * SHOWN)}` : s);
/** What a learner is shown, short enough to keep with the submission. */
const brief = (s: ServerSeen): ServerSeen =>
  "ran" in s
    ? { ...s, run: { ...s.run, stdin: short(s.run.stdin) }, ran: { ...s.ran, stdout: short(s.ran.stdout), stderr: short(s.ran.stderr) } }
    : { ...s, request: { ...s.request, ...(s.request.body === undefined ? {} : { body: short(s.request.body) }) }, ...(s.answer === undefined ? {} : { answer: { ...s.answer, headers: s.answer.headers.slice(0, 40).map(([n, v]) => [n, short(v)] as const), body: short(s.answer.body) } }) };

export async function judgeServer(files: WebFiles, run: ServerRun, request: RunRequest, options: SandboxOptions, stageOf: () => Promise<Stage>): Promise<RunResult> {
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
      const dir = await mkdtemp(join(options.workRoot, "server-"));
      const stage = await stageOf();
      try {
        const { outcome, log } = await judgeCheck(check, files, run, dir, stage);
        found = result(outcome.ok ? "passed" : "wrong_answer", JSON.stringify({ ...(outcome.message === undefined ? {} : { message: outcome.message }), ...(outcome.step === undefined ? {} : { step: outcome.step }), seen: outcome.seen.slice(0, 40).map(brief), log: tail(log) }));
      } finally {
        await stage.close();
        await rm(dir, { recursive: true, force: true, maxRetries: 3 });
      }
    }
    tests.push(found);
    stop.record(index, found.status);
  }
  return { compiled: true, tests, stoppedEarly: stop.stoppedEarly, ...(stop.stopped === undefined ? {} : { stopped: stop.stopped }) };
}
