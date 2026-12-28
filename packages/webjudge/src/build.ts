import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { chown, mkdtemp, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { needsBuild, webFileKind, type WebFiles } from "@parikshaa/core";
import { sandboxed, sweep, type SandboxOptions } from "@parikshaa/runner";
import { reactModules, usesReact, type ReactKit } from "@parikshaa/studio-kit";

/** What a browser is given of a project: its files as modules, and React's where it imports it. */
export interface Project {
  readonly files: WebFiles;
  /** Our React, by the name a page imports it by; empty when the project does not. */
  readonly modules: readonly (readonly [name: string, text: string])[];
  /** The learner's line of a script's line (both from 1). */
  readonly line: (path: string, line: number) => number;
}
export type BuildOutcome = { readonly project: Project } | { readonly errors: string };

/** Processor time a build may burn: a small project needs a second or two. Past it, the project is to blame. */
const BUILD_CPU_S = 12;
/** The clock's limit. A build that gets here without burning the other is a judge too slow: no verdict, and the learner is asked to try again. */
export const BUILD_MS = 30_000;
const HEAP_MB = 512;
/** Modules are at most a few times their source. */
const MAX_OUT = 4 * 1024 * 1024;
const TOO_LONG = "The project took too long to build. Look for a type that names itself without end, or a very large file.";

const asIs = (files: WebFiles): Project => ({ files, modules: [], line: (_path, line) => line });
let react: ReactKit | undefined;
const reactKit = (): ReactKit => (react ??= JSON.parse(readFileSync(fileURLToPath(import.meta.resolve("@parikshaa/studio-kit/kit/react.json")), "utf8")) as ReactKit);

/**
 * A project made ready for the browser. One without TypeScript or JSX is ready as it is. Else the compiler reads it in a
 * process of its own, in the sandbox a browser gets: what a learner wrote is hostile to a compiler too (it can keep a type
 * checker busy for ever). What comes back is taken as text, under the names that were sent, and nothing more is believed of it.
 */
export async function buildProject(files: WebFiles, options: SandboxOptions): Promise<BuildOutcome> {
  if (!needsBuild(files)) return { project: asIs(files) };
  const dir = await mkdtemp(join(options.workRoot, "build-"));
  try {
    if (options.slot !== null) await chown(dir, options.slot.uid, options.slot.gid);
    const said = await run(files, dir, options);
    if (said === null) return { errors: TOO_LONG };
    const answer = JSON.parse(said) as { errors?: unknown; files?: Record<string, unknown>; lines?: Record<string, unknown> };
    if (typeof answer.errors === "string") return { errors: answer.errors.slice(0, 8192) };
    const made: Record<string, string> = {};
    for (const path of Object.keys(files)) {
      const text = answer.files?.[path];
      // Only a script is the compiler's to change.
      made[path] = ["js", "jsx", "ts", "tsx"].includes(webFileKind(path)) && typeof text === "string" ? text : files[path]!;
    }
    const lines = answer.lines ?? {};
    return {
      project: {
        files: made,
        modules: usesReact(made) ? reactModules(reactKit()) : [],
        line: (path, line) => {
          const known = Object.hasOwn(lines, path) ? lines[path] : undefined;
          const from = Array.isArray(known) ? (known[line - 1] as unknown) : undefined;
          return typeof from === "number" ? from : line;
        },
      },
    };
  } finally {
    await sweep(options.slot);
    await rm(dir, { recursive: true, force: true, maxRetries: 3 });
  }
}

/** The child's output; null when it burned its processor time, filled its heap or said too much: the project's doing. */
function run(files: WebFiles, dir: string, { slot }: SandboxOptions): Promise<string | null> {
  const command = sandboxed([process.execPath, `--max-old-space-size=${HEAP_MB}`, fileURLToPath(new URL("./compile-child.js", import.meta.url))], {
    limits: { timeMs: BUILD_MS, memoryMb: HEAP_MB },
    addressSpace: false,
    slot,
    process: { files: 128, processes: 64, fileBytes: 1024 * 1024, cpuSeconds: BUILD_CPU_S },
  });
  return new Promise((resolve, reject) => {
    const child = spawn(command[0]!, command.slice(1), { cwd: dir, env: { PATH: "/usr/local/bin:/usr/bin:/bin", HOME: dir, TMPDIR: dir, LANG: "C.UTF-8" }, detached: true, stdio: ["pipe", "pipe", "pipe"] });
    let out = "";
    let err = "";
    let stopped: "output" | "clock" | null = null;
    const stop = (why: "output" | "clock") => {
      stopped ??= why;
      try {
        if (child.pid !== undefined) process.kill(-child.pid, "SIGKILL");
      } catch {
        // Already gone.
      }
    };
    const timer = setTimeout(() => stop("clock"), BUILD_MS);
    child.stdout.on("data", (chunk: Buffer) => (out += chunk.toString("utf8")).length > MAX_OUT && stop("output"));
    child.stderr.on("data", (chunk: Buffer) => (err = (err + chunk.toString("utf8")).slice(-2000)));
    child.stdin.on("error", () => undefined);
    child.stdin.end(JSON.stringify({ files }));
    child.once("error", (error) => (clearTimeout(timer), reject(error)));
    child.once("close", (code) => {
      clearTimeout(timer);
      if (stopped === "clock") reject(new Error(`The build did not end in ${BUILD_MS / 1000} s`));
      else if (stopped === "output" || /heap out of memory|Maximum call stack/.test(err)) resolve(null);
      else if (code === 0) resolve(out);
      // Killed at its processor-time limit; unshare, passing the signal on, may stumble over it and say so (execute.ts).
      else if (code === null || code >= 128 || /unshare: sigprocmask/.test(err)) resolve(null);
      else reject(new Error(`The build failed (${code}): ${err.trim().split("\n").slice(-4).join(" | ")}`));
    });
  });
}
