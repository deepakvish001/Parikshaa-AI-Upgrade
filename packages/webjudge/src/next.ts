import { existsSync, readdirSync, readFileSync } from "node:fs";
import { cp, mkdir, rm, symlink } from "node:fs/promises";
import { spawn } from "node:child_process";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import type { NextSettings, ServerAnswer, ServerSent, ServerSilence, WebFiles, WebWords } from "@parikshaa/core";
import type { SiteAnswer, SiteRequest } from "./page.js";
import type { Program, Room, Stage } from "./server/stage.js";

/**
 * A learner's Next.js project (docs/content/NEXT-PROBLEM.md): their files laid over ours (`next-kit/base`), built once with
 * `next build`, then served by `next start` for its checks. It runs on a server problem's stage (server/stage.ts), with more room.
 *
 * A fresh start is what the build left, put back, and the server started again (`next-kit/run.cjs`): a fraction of a second,
 * never a second build.
 */
export const NEXT_KIT = process.env["NEXT_KIT"] || fileURLToPath(new URL("../next-kit", import.meta.url));
/** The address a learner's page sees: a secure one to a browser, so `secure` cookies work. */
export const NEXT_ORIGIN = "http://localhost:3000";
/** Where a project stands in the sandbox. The build's cache holds paths, so it is made for this one. */
const DIR = "/tmp/project";
const CACHE = join(NEXT_KIT, "cache");

const BUILD_MS = 90_000;
const START_MS = 20_000;
const MAX_LOG = 200_000;

export const nextRoom = (local?: Room["local"]): Room => ({
  diskMb: 200,
  memoryMb: 1100,
  heapMb: 512,
  process: { files: 2048, processes: 128, fileBytes: 64 * 1024 * 1024, cpuSeconds: 60 },
  modules: join(NEXT_KIT, "node_modules"),
  ...(existsSync(CACHE) ? { copy: [CACHE, ".next/cache"] as const } : {}),
  ...(local === undefined ? {} : { local }),
});

export const nextInstalled = (): boolean => existsSync(join(NEXT_KIT, "node_modules", "next", "package.json"));

let base: WebFiles | undefined;
/** Ours, then the learner's: none of theirs has a name of ours (core `isNextPath`). */
const projectOf = (files: WebFiles): WebFiles => ({ ...(base ??= Object.fromEntries(readdirSync(join(NEXT_KIT, "base")).map((name) => [name, readFileSync(join(NEXT_KIT, "base", name), "utf8")]))), ...files });

const envOf = (dir: string, port: number): Record<string, string> => ({
  PATH: "/usr/local/bin:/usr/bin:/bin",
  HOME: dir,
  TMPDIR: dir,
  LANG: "C.UTF-8",
  TZ: "UTC",
  NODE_ENV: "production",
  NEXT_TELEMETRY_DISABLED: "1",
  NO_COLOR: "1",
  CI: "1",
  PORT: String(port),
});
const command = (...args: string[]): string[] => [process.execPath, join(NEXT_KIT, "run.cjs"), ...args];

const closed = (program: Program): Promise<number | null> =>
  new Promise((resolve) => {
    const { child } = program;
    child.once("close", (code) => resolve(code)).once("error", () => resolve(null));
  });

/** What Next.js said of a build that failed, put as the Studio reads errors: `app/page.tsx:3:10  …`. */
export function nextErrors(output: string, dir = DIR): string {
  // eslint-disable-next-line no-control-regex
  const lines = output.replace(/\u001b\[[0-9;]*m/g, "").split("\n").map((l) => l.replaceAll(`.${dir}/`, "").replaceAll(`${dir}/`, "").trimEnd());
  const out: string[] = [];
  for (const [i, line] of lines.entries()) {
    // The type checker: `app/page.tsx(10,19): error TS2322: …`.
    const typed = /^(?:\.\/)?(\S.*?)\((\d+),(\d+)\): error (TS\d+: .*)$/.exec(line);
    if (typed !== null) out.push(`${typed[1]}:${typed[2]}:${typed[3]}  ${typed[4]}`);
    // The compiler: the place on a line of its own, what is wrong on the next.
    const placed = /^(?:\.\/)?([\w@()[\]./-]+\.(?:tsx?|jsx?|css|json)):(\d+):(\d+)$/.exec(line);
    if (placed !== null) {
      const what = (lines[i + 1] ?? "").replace(/^(?:Type )?[Ee]rror: /, "").trim();
      if (what !== "") out.push(`${placed[1]}:${placed[2]}:${placed[3]}  ${what}`);
    }
  }
  const found = [...new Set(out)];
  if (found.length > 0) return found.slice(0, 20).join("\n").slice(0, 8000);
  // No place: a page that threw while it was drawn at build time, most often. Its own words, without Next.js's insides.
  const from = lines.findIndex((l) => /error|failed/i.test(l));
  const said = lines.slice(Math.max(from, 0)).filter((l) => l.trim() !== "" && !/^\s+at .*(?:node_modules|node:|\.next)/.test(l));
  return said.slice(0, 12).join("\n").slice(0, 4000) || "The project did not build, and Next.js did not say why.";
}

export interface NextOptions {
  readonly keeps?: boolean;
  readonly buildMs?: number;
}

/** A project on a stage: built, then served. */
export class NextSite {
  readonly #stage: Stage;
  readonly #settings: NextSettings;
  readonly #keeps: boolean;
  readonly #buildMs: number;
  #program: Program | null = null;
  #exit: number | null | undefined;
  #address = "127.0.0.1";
  #log = "";
  /** It let a request wait too long: it may be in a loop, and the next check should not pay for that. */
  #stuck = false;

  /** `keeps`: the compiler's cache is wanted by a later build (check-next.ts), so it is written: a judge's, never read again, costs two seconds. */
  constructor(stage: Stage, settings: NextSettings, { keeps = false, buildMs = BUILD_MS }: NextOptions = {}) {
    this.#stage = stage;
    this.#settings = settings;
    this.#keeps = keeps;
    this.#buildMs = buildMs;
  }

  #run(...args: string[]): Program {
    const program = this.#stage.spawn(command(...args), { ...this.#settings.env, ...envOf(this.#stage.dir, this.#stage.port), ...(this.#keeps ? {} : { TURBO_ENGINE_READ_ONLY: "1" }), ...(this.#settings.cacheComponents === true ? { KIT_CACHE_COMPONENTS: "1" } : {}) });
    program.child.stdin?.on("error", () => undefined).end();
    for (const stream of [program.child.stdout, program.child.stderr]) stream?.on("data", (chunk: Buffer) => (this.#log = (this.#log + chunk.toString("utf8")).slice(-MAX_LOG)));
    return program;
  }

  /** Lays the project down and builds it: the errors, or null. */
  async build(files: WebFiles): Promise<string | null> {
    await this.stop();
    await this.#stage.fresh(projectOf(files), []);
    this.#log = "";
    const program = this.#run("build");
    let late = false;
    const timer = setTimeout(() => ((late = true), program.kill()), this.#buildMs);
    const code = await closed(program);
    clearTimeout(timer);
    // What it left behind (a worker, a process the learner's own code started while its pages were drawn).
    program.kill();
    if (program.over() === "memory") return "The project took too much memory to build.";
    if (late || program.child.signalCode === "SIGXCPU" || program.child.signalCode === "SIGKILL") return "The project took too long to build. Look for a page that never ends while it is drawn, or a type that names itself without end.";
    return code === 0 ? null : nextErrors(this.#log, this.#stage.dir);
  }

  /** What the program printed since `clearLog`. */
  get log(): string {
    return this.#log;
  }
  clearLog(): void {
    this.#log = "";
  }
  /** How it ended by itself, or null while it runs. */
  get ended(): { readonly exit: number | null } | null {
    return this.#exit === undefined ? null : { exit: this.#exit };
  }

  /** Whether the next check can use it as it is. */
  get well(): boolean {
    return this.#exit === undefined && !this.#stuck;
  }

  async stop(): Promise<void> {
    const last = this.#program;
    this.#program = null;
    if (last === null) return;
    const gone = this.#exit === undefined ? closed(last) : null;
    last.kill();
    await gone;
  }

  /** The site as the build left it, in a new process: nothing an earlier check wrote, cached or kept in memory. */
  fresh = (): Promise<WebWords | null> => this.#start("fresh");
  /** A new process over the same files: memory is gone, what is on the disk stays. */
  restart = (): Promise<WebWords | null> => this.#start();

  async #start(...how: string[]): Promise<WebWords | null> {
    await this.stop();
    this.#exit = undefined;
    this.#stuck = false;
    const program = (this.#program = this.#run("start", ...how));
    void closed(program).then((code) => {
      if (program === this.#program) this.#exit = code;
    });
    for (const until = Date.now() + START_MS; Date.now() < until; ) {
      if (this.#exit !== undefined) break;
      const at = await this.#stage.listening();
      if (at !== null) return (this.#address = at), null;
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    const why = this.#log.split("\n").find((l) => /\bError\b/.test(l))?.trim().slice(0, 200);
    return { en: `The site was built but did not start${why === undefined ? "." : `: ${why}`}`, hg: `Site build hui par chali nahi${why === undefined ? "." : `: ${why}`}` };
  }

  /** The checks' own requests, together. */
  async send(requests: readonly ServerSent[]): Promise<readonly (ServerAnswer | ServerSilence)[]> {
    const answers = await this.#stage.send(this.#address, requests.map((r) => (r.headers.some(([n]) => n === "host") ? r : { ...r, headers: [...r.headers, ["host", new URL(NEXT_ORIGIN).host] as const] })));
    if (answers.some((a) => "failed" in a && a.failed === "slow")) this.#stuck = true;
    return answers;
  }
  /** A request of the browser's; null when it gave no whole answer. */
  async ask(request: SiteRequest): Promise<SiteAnswer | null> {
    const headers = Object.entries(request.headers).map(([n, v]) => [n.toLowerCase(), v] as const).filter(([n]) => !["host", "connection", "accept-encoding", "content-length", "transfer-encoding"].includes(n));
    const [answer] = await this.send([{ method: request.method as ServerSent["method"], path: request.path, headers, ...(request.body === undefined ? {} : { body: Buffer.from(request.body, "base64").toString("utf8") }) }]);
    if (answer === undefined || "failed" in answer) return null;
    return { status: answer.status, headers: answer.headers.filter(([n]) => !/^(?:connection|keep-alive|transfer-encoding|content-length)$/.test(n)), body: Buffer.from(answer.body, "utf8").toString("base64") };
  }
}

/**
 * The framework's part of the compiler's cache, made once from a project of ours that uses what learners' do (`next-kit/warm`). Each project gets a
 * copy of it: a learner writes to theirs, never to this. Made where the sandbox has its project, for the cache holds paths. For the image's build.
 */
export async function warmCache(): Promise<void> {
  await rm(DIR, { recursive: true, force: true });
  await mkdir(DIR, { recursive: true });
  for (const from of ["base", "warm"]) await cp(join(NEXT_KIT, from), DIR, { recursive: true });
  await symlink(join(NEXT_KIT, "node_modules"), join(DIR, "node_modules"), "dir");
  const [node, ...args] = command("build");
  const child = spawn(node!, args, { cwd: DIR, env: envOf(DIR, 0), stdio: ["ignore", "inherit", "inherit"] });
  const code = await new Promise((resolve, reject) => child.once("error", reject).once("close", resolve));
  if (code !== 0) throw new Error(`The warm project (${relative(process.cwd(), join(NEXT_KIT, "warm"))}) did not build`);
  await rm(CACHE, { recursive: true, force: true });
  await cp(join(DIR, ".next", "cache"), CACHE, { recursive: true, filter: (from) => !from.endsWith("/fetch-cache") });
  await rm(DIR, { recursive: true, force: true });
}
