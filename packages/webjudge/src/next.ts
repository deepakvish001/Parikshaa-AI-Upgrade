import { spawn, type ChildProcess } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { request as httpRequest } from "node:http";
import { connect, createServer } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SERVER_REQUEST_MS, type ServerAnswer, type ServerSent, type ServerSilence, type WebFiles } from "@parikshaa/core";
import type { SiteAnswer, SiteRequest } from "./page.js";

/**
 * A learner's Next.js project (docs/content/NEXT-PROBLEM.md): their files laid over ours (`next-kit/base`), built once with
 * `next build`, then served by `next start` for its checks.
 *
 * A project stands in `<kit>/work/<name>`, because Turbopack takes nothing from outside its root and finds the packages in
 * `<kit>/node_modules`. Its `.next` as the build left it is kept beside it: a fresh start is that copy put back and the
 * server started again, a fraction of a second, never a second build.
 */
export const NEXT_KIT = process.env["NEXT_KIT"] || fileURLToPath(new URL("../next-kit", import.meta.url));
/** The address a learner's page sees: a secure one to a browser, so `secure` cookies work. */
export const NEXT_ORIGIN = "http://localhost:3000";

const BUILD_MS = 120_000;
const START_MS = 30_000;
const ANSWER_MS = 15_000;
const MAX_ANSWER = 8 * 1024 * 1024;
const MAX_LOG = 200_000;

export const nextInstalled = (kit = NEXT_KIT): boolean => existsSync(join(kit, "node_modules", "next", "package.json"));

/** Of the judge's own environment, nothing. */
const env = (dir: string, more: Readonly<Record<string, string>> = {}): NodeJS.ProcessEnv => ({
  PATH: "/usr/local/bin:/usr/bin:/bin",
  HOME: dir,
  TMPDIR: dir,
  LANG: "C.UTF-8",
  TZ: "UTC",
  NODE_ENV: "production",
  NEXT_TELEMETRY_DISABLED: "1",
  NO_COLOR: "1",
  CI: "1",
  ...more,
});
const next = (kit: string, ...args: string[]): string[] => [process.execPath, join(kit, "node_modules", "next", "dist", "bin", "next"), ...args];

const end = (child: ChildProcess): void => {
  try {
    if (child.pid !== undefined) process.kill(-child.pid, "SIGKILL");
  } catch {
    // Already gone.
  }
};

/** Lays a project down: ours, then the learner's. What an earlier one left goes, but for the compiler's own cache. */
export async function layProject(kit: string, dir: string, files: WebFiles): Promise<void> {
  await mkdir(join(dir, ".next"), { recursive: true });
  for (const name of await readdir(dir)) if (name !== ".next") await rm(join(dir, name), { recursive: true, force: true });
  await clearBuild(dir);
  await cp(join(kit, "base"), dir, { recursive: true });
  for (const [path, text] of Object.entries(files)) {
    const at = join(dir, path);
    await mkdir(dirname(at), { recursive: true });
    await writeFile(at, text);
  }
}
/** What a build or a run left in `.next`; the compiler's cache in it stays, what the site itself cached does not. */
async function clearBuild(dir: string): Promise<void> {
  for (const name of await readdir(join(dir, ".next"))) if (name !== "cache") await rm(join(dir, ".next", name), { recursive: true, force: true });
  await rm(join(dir, ".next", "cache", "fetch-cache"), { recursive: true, force: true });
}

/** `next build`: null when it built, else the errors as `file:line:column  what`, the learner's files by their own names. */
export async function buildNext(kit: string, dir: string): Promise<string | null> {
  const child = spawn(process.execPath, next(kit, "build").slice(1), { cwd: dir, env: env(dir), detached: true, stdio: ["ignore", "pipe", "pipe"] });
  let said = "";
  const take = (chunk: Buffer) => (said = (said + chunk.toString("utf8")).slice(-MAX_LOG));
  child.stdout.on("data", take);
  child.stderr.on("data", take);
  let late = false;
  const timer = setTimeout(() => ((late = true), end(child)), BUILD_MS);
  const code = await new Promise<number | null>((resolve, reject) => {
    child.once("error", reject);
    child.once("close", resolve);
  });
  clearTimeout(timer);
  if (late) throw new Error(`next build did not end in ${BUILD_MS / 1000} s`);
  if (code !== 0) return nextErrors(said, dir);
  await rm(join(dir, ".built"), { recursive: true, force: true });
  await cp(join(dir, ".next"), join(dir, ".built"), { recursive: true, filter: (from) => from !== join(dir, ".next", "cache") });
  return null;
}

/** What Next.js said of a build that failed, put as the Studio reads errors: `app/page.tsx:3:10  …`. */
export function nextErrors(output: string, dir = ""): string {
  // eslint-disable-next-line no-control-regex
  const text = output.replace(/\u001b\[[0-9;]*m/g, "");
  const work = dir === "" ? "" : dir.split("/").slice(-2).join("/");
  const lines = text.split("\n").map((l) => (work === "" ? l : l.replaceAll(`./${work}/`, "").replaceAll(`${dir}/`, "").replaceAll(`${work}/`, "")).trimEnd());
  const out: string[] = [];
  for (const [i, line] of lines.entries()) {
    // The type checker: `app/page.tsx(10,19): error TS2322: …`.
    const typed = /^\.?\/?(\S+)\((\d+),(\d+)\): error (TS\d+: .*)$/.exec(line);
    if (typed !== null) out.push(`${typed[1]}:${typed[2]}:${typed[3]}  ${typed[4]}`);
    // The compiler: the place on a line of its own, what is wrong on the next.
    const placed = /^\.?\/?([\w@()[\]./-]+\.(?:tsx?|jsx?|css|json)):(\d+):(\d+)$/.exec(line);
    if (placed !== null) {
      const what = (lines[i + 1] ?? "").replace(/^(?:Type )?[Ee]rror: /, "").trim();
      if (what !== "") out.push(`${placed[1]}:${placed[2]}:${placed[3]}  ${what}`);
    }
  }
  const found = [...new Set(out)];
  if (found.length > 0) return found.slice(0, 20).join("\n").slice(0, 8000);
  // No place: a page that threw while it was drawn at build time, most often. Its own words, without Next.js's insides.
  const from = lines.findIndex((l) => /error|failed/i.test(l));
  return lines
    .slice(Math.max(from, 0))
    .filter((l) => l.trim() !== "" && !/^\s+at .*(?:node_modules|node:|\.next)/.test(l))
    .slice(0, 12)
    .join("\n")
    .slice(0, 4000);
}

const freePort = (): Promise<number> =>
  new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const at = server.address();
      server.close(() => resolve(typeof at === "object" && at !== null ? at.port : 0));
    });
  });

/** A built project, served. */
export class NextServer {
  readonly #kit: string;
  readonly #dir: string;
  #child: ChildProcess | null = null;
  #port = 0;
  #log = "";

  constructor(kit: string, dir: string) {
    this.#kit = kit;
    this.#dir = dir;
  }

  /** What the program printed since the check began. */
  get log(): string {
    return this.#log;
  }
  clearLog(): void {
    this.#log = "";
  }
  get running(): boolean {
    return this.#child !== null && this.#child.exitCode === null && this.#child.signalCode === null;
  }

  /** How it ended by itself, or null while it runs. */
  get ended(): { readonly exit: number | null } | null {
    return this.running ? null : { exit: this.#child?.exitCode ?? null };
  }

  async stop(): Promise<void> {
    const child = this.#child;
    this.#child = null;
    if (child === null || child.exitCode !== null || child.signalCode !== null) return;
    const gone = new Promise((resolve) => child.once("close", resolve));
    end(child);
    await gone;
  }

  /** The site as the build left it, in a new process: nothing an earlier check wrote, cached or kept in memory. */
  async fresh(): Promise<void> {
    await this.stop();
    await clearBuild(this.#dir);
    await cp(join(this.#dir, ".built"), join(this.#dir, ".next"), { recursive: true });
    this.#log = "";
    await this.start();
  }

  /** A new process over the same files: memory is gone, what is on the disk stays. */
  async restart(): Promise<void> {
    await this.stop();
    await this.start();
  }

  async start(): Promise<void> {
    this.#port = await freePort();
    const child = spawn(process.execPath, next(this.#kit, "start", "-H", "127.0.0.1", "-p", String(this.#port)).slice(1), { cwd: this.#dir, env: env(this.#dir), detached: true, stdio: ["ignore", "pipe", "pipe"] });
    this.#child = child;
    const take = (chunk: Buffer) => (this.#log = (this.#log + chunk.toString("utf8")).slice(-MAX_LOG));
    child.stdout!.on("data", take);
    child.stderr!.on("data", take);
    let failed: Error | null = null;
    child.once("error", (error) => (failed = error));
    for (const until = Date.now() + START_MS; ; ) {
      if (failed !== null || !this.running) throw new Error(`next start did not start: ${this.#log.trim().slice(-600)}`);
      const up = await new Promise<boolean>((resolve) => {
        const socket = connect(this.#port, "127.0.0.1", () => (socket.destroy(), resolve(true)));
        socket.once("error", () => resolve(false));
      });
      if (up) return;
      if (Date.now() > until) throw new Error(`next start was not up in ${START_MS / 1000} s`);
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
  }

  /** A check's own request, and its answer as text. */
  async send(request: ServerSent): Promise<ServerAnswer | ServerSilence> {
    const { body, headers, ...rest } = request;
    const answer = await this.#exchange({ ...rest, headers, ...(body === undefined ? {} : { body: Buffer.from(body, "utf8") }) }, SERVER_REQUEST_MS);
    return "failed" in answer ? answer : { status: answer.status, headers: answer.headers.map(([n, v]) => [n.toLowerCase(), v] as const), body: answer.body.toString("utf8") };
  }
  /** A request of the browser's; null when it gave no whole answer. */
  async ask(request: SiteRequest): Promise<SiteAnswer | null> {
    const answer = await this.#exchange({ method: request.method, path: request.path, headers: Object.entries(request.headers), ...(request.body === undefined ? {} : { body: Buffer.from(request.body, "base64") }) }, ANSWER_MS);
    return "failed" in answer ? null : { ...answer, body: answer.body.toString("base64") };
  }

  #exchange(request: { readonly method: string; readonly path: string; readonly headers: readonly (readonly [string, string])[]; readonly body?: Buffer }, ms: number): Promise<{ readonly status: number; readonly headers: readonly (readonly [string, string])[]; readonly body: Buffer } | ServerSilence> {
    const headers: Record<string, string> = {};
    for (const [name, value] of request.headers) if (!["connection", "accept-encoding", "content-length", "transfer-encoding"].includes(name.toLowerCase())) headers[name] = value;
    headers["host"] ??= new URL(NEXT_ORIGIN).host;
    if (request.body !== undefined) headers["content-length"] = String(request.body.length);
    return new Promise((resolve) => {
      const failed = (why: ServerSilence["failed"], detail = "") => resolve({ failed: why, detail });
      const sent = httpRequest({ host: "127.0.0.1", port: this.#port, method: request.method, path: request.path, headers, agent: false }, (answer) => {
        const parts: Buffer[] = [];
        let size = 0;
        answer.on("data", (chunk: Buffer) => {
          parts.push(chunk);
          if ((size += chunk.length) > MAX_ANSWER) failed("large"), sent.destroy();
        });
        answer.on("error", () => failed("closed"));
        answer.on("aborted", () => failed("closed"));
        answer.on("end", () => {
          const list: [string, string][] = [];
          for (let i = 0; i + 1 < answer.rawHeaders.length; i += 2) if (!/^(?:connection|keep-alive|transfer-encoding|content-length)$/i.test(answer.rawHeaders[i]!)) list.push([answer.rawHeaders[i]!, answer.rawHeaders[i + 1]!]);
          resolve({ status: answer.statusCode ?? 0, headers: list, body: Buffer.concat(parts) });
        });
      });
      const timer = setTimeout(() => (failed("slow"), sent.destroy()), ms);
      sent.on("close", () => clearTimeout(timer));
      sent.on("error", (error: NodeJS.ErrnoException) => failed(error.code === "ECONNRESET" || error.code === "ECONNREFUSED" ? "closed" : "bad", error.message));
      sent.end(request.body);
    });
  }
}
