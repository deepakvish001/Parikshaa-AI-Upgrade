import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { rm } from "node:fs/promises";
import { join } from "node:path";
import type { NextSettings, WebFiles } from "@parikshaa/core";
import type { RunRequest, RunResult, Slot } from "@parikshaa/runner";
import { NEXT_KIT, nextInstalled, nextRoom } from "./next.js";
import { NextRun } from "./next-judge.js";
import { sandboxStage } from "./server/sandbox.js";
import { localStage } from "./server/stage.js";

/**
 * check-cli's part for Next.js problems. One folder for all the solutions of a problem, so the compiler's cache makes each build after
 * the first quick. The reference's checks are done a second time from last to first: one that passes only after another has done
 * something wants `fresh`, and says so.
 */
const folder = `/tmp/parikshaa-next-${process.pid}`;

/** Next.js is not among the repository's packages (400 MB): it is fetched the first time a problem needs it. */
export function installNext(): void {
  // The kit may have grown since it was installed (zod, 28 Dec 2026).
  if (nextInstalled() && existsSync(join(NEXT_KIT, "node_modules", "zod"))) return;
  process.stdout.write("  installing Next.js, once (packages/webjudge/next-kit)…\n");
  const done = spawnSync("npm", ["ci", "--no-audit", "--no-fund", "--ignore-scripts"], { cwd: NEXT_KIT, encoding: "utf8" });
  if (done.status !== 0) throw new Error(`npm ci in ${NEXT_KIT} failed: ${done.stderr.slice(-800)}`);
}

export async function checkNext(source: WebFiles, settings: NextSettings, tests: RunRequest["tests"], options: { readonly chromium: string; readonly workRoot: string; /** The judge's own sandbox, in a gVisor container alone. */ readonly slot: Slot | null; /** The reference: asked twice. */ readonly twice: boolean; readonly bad: (text: string) => void }): Promise<RunResult> {
  const stop = { wallMs: 90_000, timeLimits: 99 };
  const { workRoot, slot } = options;
  const stage = slot === null ? await localStage(workRoot, nextRoom({ dir: folder, keep: ".next/cache" })) : await sandboxStage({ workRoot, slot }, nextRoom());
  let made: NextRun | null = null;
  try {
    const built = await NextRun.make(source, settings, options.chromium, { workRoot, slot }, stage, { keeps: slot === null });
    if ("errors" in built) return { compiled: false, compileOutput: built.errors };
    made = built;
    const first = await made.checks(tests, stop);
    if (options.twice && first.tests.length === tests.length && first.tests.every((t) => t.status === "passed")) {
      const again = await made.checks([...tests].reverse(), stop);
      for (const t of again.tests) if (t.status !== "passed") options.bad(`check ${t.id} passes only in the order given: a check that changes what the server keeps needs "fresh": true (${t.stdout})`);
    }
    return { compiled: true, tests: first.tests, stoppedEarly: first.stop.stoppedEarly };
  } finally {
    await made?.close();
    await stage.close();
  }
}

export async function doneNext(): Promise<void> {
  for (const at of [folder, `${folder}.kept`]) await rm(at, { recursive: true, force: true });
}
