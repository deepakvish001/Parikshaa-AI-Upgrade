import type { ChildProcess } from "node:child_process";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { constants } from "node:fs";
import { cp, mkdir, mkdtemp, open, readdir, readFile, rename, rm, symlink, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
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
  /** Any command, in extended JSON; its answer as it is, `ok: 0` among them. */
  command(command: Readonly<Record<string, unknown>>): Promise<Record<string, unknown>>;
}

/** For a project that needs more than a small server does (a Next.js site and its build: next.ts). */
export interface Room {
  /** Where the site listens in the sandbox; on a writer's machine it is any free one. */
  readonly port: number;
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
  /** The port the program is told to listen on; known once `fresh` has run. */
  readonly port: number;
  /** The project's folder, as the program sees it. */
  readonly dir: string;
  /** For the next check: nothing of the last one runs or is kept, and the folder holds these files and packages. */
  fresh(files: WebFiles, packages: readonly ServerPackage[]): Promise<void>;
  /**
   * Puts the project's folder away as it stands, all but `but` (a build's cache), where no program can change it: once a build
   * is done. `again` lays it out as it was then, whatever a program has done to it or left in it since. Nothing may run at either.
   */
  keep(but: string): Promise<void>;
  again(): Promise<void>;
  /** A file of the project's folder as it is now; null when there is none. */
  read(path: string): Promise<string | null>;
  spawn(argv: readonly string[], env: Readonly<Record<string, string>>): Program;
  /** The address the port answers on, once something listens there. */
  listening(): Promise<string | null>;
  /** One of the usual ports that something listens on in place of the one it was told; only where nobody else could be listening there. */
  elsewhere?(): Promise<number | null>;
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

/** Below the ports the system gives to outgoing connections, so none of those can take one in between. */
const PORTS = { from: 20_000, count: 12_000 } as const;
const PORT_CLAIMS = join(tmpdir(), "parikshaa-ports");
const alive = (pid: number): boolean => {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === "EPERM";
  }
};
const bindable = (port: number): Promise<boolean> =>
  new Promise((resolve) => {
    const server = createServer().once("error", () => resolve(false));
    // As a learner's server binds: every address.
    server.listen(port, () => server.close(() => resolve(true)));
  });
/**
 * A port nobody has, claimed by a file while it is ours: many runs share a writer's machine, and a port that is only
 * looked at may be another run's by the time the program listens on it. `free` gives it back.
 */
async function claimPort(): Promise<{ readonly port: number; free(): Promise<void> }> {
  await mkdir(PORT_CLAIMS, { recursive: true });
  for (let i = 0; i < 500; i++) {
    const port = PORTS.from + Math.floor(Math.random() * PORTS.count);
    const claim = join(PORT_CLAIMS, String(port));
    try {
      await writeFile(claim, String(process.pid), { flag: "wx" });
    } catch {
      // Another's, unless the run that claimed it is gone without giving it back.
      const owner = Number(await readFile(claim, "utf8").catch(() => ""));
      if (owner > 0 && !alive(owner)) await rm(claim, { force: true });
      continue;
    }
    if (await bindable(port)) return { port, free: () => rm(claim, { force: true }) };
    await rm(claim, { force: true });
  }
  throw new Error("There is no free port on this machine");
}

/** On this machine, with no sandbox: for whoever writes a problem, and their own code alone. */
export async function localStage(workRoot: string, room?: Room): Promise<Stage> {
  let claimed: Awaited<ReturnType<typeof claimPort>> | null = null;
  let dir = room?.local?.dir ?? "";
  let running: Program[] = [];
  let db: Awaited<ReturnType<typeof start>> | null = null;
  const clear = async () => {
    // Killed is not yet gone: until it is, the next check's requests could still reach it.
    await Promise.all(
      running.map(async ({ child, kill }) => {
        const gone = child.exitCode !== null || child.signalCode !== null || child.pid === undefined ? null : once(child, "exit");
        kill();
        await gone;
      }),
    );
    running = [];
    await claimed?.free();
    claimed = null;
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
    await rm(`${dir}.built`, { recursive: true, force: true, maxRetries: 3 });
  };
  let apart = "";
  const port = () => claimed?.port ?? 0;
  return {
    get port() {
      return port();
    },
    get dir() {
      return dir;
    },
    async fresh(files, packages) {
      await clear();
      claimed = await claimPort();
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
    async keep(but) {
      apart = but;
      await rm(`${dir}.built`, { recursive: true, force: true });
      await cp(dir, `${dir}.built`, { recursive: true, verbatimSymlinks: true, filter: (from) => from !== join(dir, but) });
    },
    async again() {
      // The cache is the next build's, and stays.
      const cache = `${dir}.cache`;
      const there = await rename(join(dir, apart), cache).then(() => true, () => false);
      await rm(dir, { recursive: true, force: true, maxRetries: 3 });
      await cp(`${dir}.built`, dir, { recursive: true, verbatimSymlinks: true });
      if (there) await rename(cache, join(dir, apart));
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
    listening: () => listening(port()),
    send: (host, requests) => Promise.all(requests.map((r) => call(host, port(), r))),
    database: async (seed) => (db = await start({ port: 0, db: DATABASE, seed: JSON.stringify(seed) })),
    close: clear,
  };
}
