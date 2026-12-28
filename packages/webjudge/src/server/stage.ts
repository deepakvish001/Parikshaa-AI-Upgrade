import { spawn, type ChildProcess } from "node:child_process";
import { createServer } from "node:net";
import type { ServerSeed, ServerSent } from "@parikshaa/core";
import { call, listening, type Called } from "./call.js";

/** A learner's program while it runs. */
export interface Program {
  readonly child: ChildProcess;
  /** To the program and, with SIGKILL, to all it started. */
  signal(name: "SIGTERM" | "SIGKILL"): void;
}

/** A problem's database for one check, holding its seed (session 3B's to provide, packages/mongo-lite). */
export interface Database {
  readonly url: string;
  /** The documents a filter finds, both in extended JSON (relaxed). */
  find(collection: string, filter: Readonly<Record<string, unknown>>): Promise<readonly unknown[]>;
}

/** Where a check's processes run: its own network, or (locally) this machine's. */
export interface Stage {
  /** The port the program is told to listen on. */
  readonly port: number;
  spawn(argv: readonly string[], options: { readonly cwd: string; readonly env: Readonly<Record<string, string>> }): Program;
  /** The address the port answers on, once something listens there. */
  listening(): Promise<string | null>;
  send(host: string, requests: readonly ServerSent[]): Promise<readonly Called[]>;
  database(seed: ServerSeed): Promise<Database>;
  /** Ends everything that was started here. */
  close(): Promise<void>;
}

const freePort = (): Promise<number> =>
  new Promise((resolve, reject) => {
    const server = createServer().once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address() as { port: number };
      server.close(() => resolve(port));
    });
  });

/** On this machine, with no sandbox: for whoever writes a problem, and their own code alone. */
export async function localStage(): Promise<Stage> {
  const port = await freePort();
  const running: Program[] = [];
  return {
    port,
    spawn(argv, { cwd, env }) {
      const child = spawn(argv[0]!, argv.slice(1), { cwd, env: { ...env }, detached: true, stdio: ["pipe", "pipe", "pipe"] });
      const program: Program = {
        child,
        signal(name) {
          try {
            if (child.pid !== undefined) process.kill(name === "SIGKILL" ? -child.pid : child.pid, name);
          } catch {
            // Already gone.
          }
        },
      };
      running.push(program);
      return program;
    },
    listening: () => listening(port),
    send: (host, requests) => Promise.all(requests.map((r) => call(host, port, r))),
    database: () => Promise.reject(new Error("A problem with a seed waits for the database (packages/mongo-lite): it cannot be run yet")),
    async close() {
      for (const p of running) p.signal("SIGKILL");
    },
  };
}
