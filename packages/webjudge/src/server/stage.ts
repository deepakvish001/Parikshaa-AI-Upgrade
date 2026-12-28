import type { ChildProcess } from "node:child_process";
import { spawn } from "node:child_process";
import { constants } from "node:fs";
import { cp, mkdir, mkdtemp, open, readdir, rename, rm, symlink, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { dirname, join } from "node:path";
import { SERVER_PACKAGES, type ServerPackage, type ServerSeed, type ServerSent, type WebFiles } from "@parikshaa/core";
import { start } from "@parikshaa/mongo-lite";
import { call, listening, type Called } from "./call.js";

/** The most that is read of a log, an output, a file: each by itself. */
export const TEXT_BYTES = 1024 * 1024;

/** A learner's program while it runs. */
export interface Program {
  readonly child: ChildProcess;
  /** To the program alone. */
  stop(): void;
  /** At once, with all it started. */
  kill(): void;
  /** Which limit ended it, if one did. */
  over(): "memory" | null;
}

/** A problem's database for one check, holding its seed (packages/mongo-lite). */
export interface Database {
  readonly url: string;
  /** The documents a filter finds, both in extended JSON (relaxed). */
  find(collection: string, filter: Readonly<Record<string, unknown>>): Promise<readonly unknown[]>;
}

/** For a project that needs more than a small server does (a Next.js site and its build: next.ts). */
export interface Room {
  /** In MB: what the disk holds in all, what the program and all it starts may use, and the heap one Node process gets. */
  readonly diskMb: number;
  readonly memoryMb: number;
  readonly heapMb: number;
  readonly process: { readonly files: number; readonly processes: number; readonly fileBytes: number; readonly cpuSeconds: number };
  /** The folder the project's `node_modules` is, whole and read-only, in place of a link a package. */
  readonly modules: string;
  /** Copied into the project's folder with its files: from there, to here. */
  readonly copy?: readonly [from: string, to: string];
  /** On this machine without a sandbox: always this folder, where what is under `keep` stays from one project to the next. */
  readonly local?: { readonly dir: string; readonly keep: string };
}

/** Where a submission's processes run: in a sandbox of their own (sandbox.ts), or, for our own code alone, on this machine. */
export interface Stage {
  /** The port the program is told to listen on. */
  readonly port: number;
  /** The project's folder, as the program sees it. */
  readonly dir: string;
  /** For the next check: nothing of the last one runs or is kept, and the folder holds these files and packages. */
  fresh(files: WebFiles, packages: readonly ServerPackage[]): Promise<void>;
  /** A file of the project's folder as it is now; null when there is none. */
  read(path: string): Promise<string | null>;
  spawn(argv: readonly string[], env: Readonly<Record<string, string>>): Program;
  /** The address the port answers on, once something listens there. */
  listening(): Promise<string | null>;
  /** Each request with its answer; the ones given together are sent together. */
  send(host: string, requests: readonly ServerSent[]): Promise<readonly Called[]>;
  database(seed: ServerSeed): Promise<Database>;
  /** Ends everything that was started here. */
  close(): Promise<void>;
}

/** The folder of a given package, by our own lock file. */
const require = createRequire(import.meta.url);
function packageFolder(name: string): string {
  for (const base of require.resolve.paths(name) ?? []) {
    try {
      return dirname(require.resolve(join(base, name, "package.json")));
    } catch {
      // Not in this one.
    }
  }
  throw new Error(`The package ${name} is not installed`);
}
/** What the project's `node_modules` holds: a link for each package it is given, and nothing else. */
export const packageLinks = (packages: readonly ServerPackage[]): Record<string, string> => Object.fromEntries(packages.filter((p) => SERVER_PACKAGES.includes(p)).map((p) => [p, packageFolder(p)]));

/** The name of a problem's database, which its address holds: a program says `client.db()`. */
export const DATABASE = "app";

const freePort = (): Promise<number> =>
  new Promise((resolve, reject) => {
    const server = createServer().once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address() as { port: number };
      server.close(() => resolve(port));
    });
  });

/** On this machine, with no sandbox: for whoever writes a problem, and their own code alone. */
export async function localStage(workRoot: string, room?: Room): Promise<Stage> {
  const port = await freePort();
  let dir = room?.local?.dir ?? "";
  let running: Program[] = [];
  let db: Awaited<ReturnType<typeof start>> | null = null;
  const clear = async () => {
    for (const p of running) p.kill();
    running = [];
    await db?.close();
    db = null;
    if (dir === "") return;
    const keep = room?.local?.keep;
    const kept = `${dir}.kept`;
    if (keep !== undefined) {
      await rm(kept, { recursive: true, force: true });
      await rename(join(dir, keep), kept).catch(() => undefined);
    }
    await rm(dir, { recursive: true, force: true, maxRetries: 3 });
  };
  return {
    port,
    get dir() {
      return dir;
    },
    async fresh(files, packages) {
      await clear();
      if (room?.local === undefined) dir = await mkdtemp(join(workRoot, "server-"));
      else await mkdir(dir, { recursive: true });
      for (const [path, text] of Object.entries(files)) {
        if (path.includes("/")) await mkdir(join(dir, dirname(path)), { recursive: true });
        await writeFile(join(dir, path), text);
      }
      if (room !== undefined) {
        await symlink(room.modules, join(dir, "node_modules"), "dir");
        const at = room.copy === undefined ? "" : join(dir, room.copy[1]);
        if (at !== "") await mkdir(dirname(at), { recursive: true });
        // What was kept of the last project is newer than what every project is given.
        const kept = `${dir}.kept`;
        if (room.local !== undefined && (await readdir(kept).catch(() => null)) !== null) await mkdir(dirname(join(dir, room.local.keep)), { recursive: true }).then(() => rename(kept, join(dir, room.local!.keep)));
        else if (at !== "") await cp(room.copy![0], at, { recursive: true });
        return;
      }
      await mkdir(join(dir, "node_modules"));
      for (const [name, folder] of Object.entries(packageLinks(packages))) await symlink(folder, join(dir, "node_modules", name), "dir");
    },
    async read(path) {
      let handle;
      try {
        handle = await open(join(dir, path), constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
      } catch {
        return null;
      }
      try {
        const about = await handle.stat();
        if (!about.isFile()) return null;
        const buffer = Buffer.alloc(Math.min(about.size, TEXT_BYTES));
        const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
        return buffer.subarray(0, bytesRead).toString("utf8");
      } finally {
        await handle.close();
      }
    },
    spawn(argv, env) {
      const child = spawn(argv[0]!, argv.slice(1), { cwd: dir, env: { ...env }, detached: true, stdio: ["pipe", "pipe", "pipe"] });
      const signal = (pid: number, name: "SIGTERM" | "SIGKILL") => {
        try {
          process.kill(pid, name);
        } catch {
          // Already gone.
        }
      };
      const program: Program = {
        child,
        stop: () => child.pid !== undefined && signal(child.pid, "SIGTERM"),
        kill: () => child.pid !== undefined && signal(-child.pid, "SIGKILL"),
        over: () => null,
      };
      running.push(program);
      return program;
    },
    listening: () => listening(port),
    send: (host, requests) => Promise.all(requests.map((r) => call(host, port, r))),
    database: async (seed) => (db = await start({ port: 0, db: DATABASE, seed: JSON.stringify(seed) })),
    close: clear,
  };
}
