import { mkdtemp, readdir, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, it } from "vitest";
import { projectLanguagesOf } from "@parikshaa/core";
import { webJudge } from "./judge.js";
import { readProject, tryProject } from "./project.js";
import { localStage } from "./server/stage.js";

/**
 * Every project of ours, in every language it has: the reference gets all the points each time, the starter few, and each
 * wrong answer loses what it is said to lose. Without the sandbox, for the code is ours; `check-cli.js --sandbox` in a
 * gVisor container of the judge's says how long it takes there.
 *
 * Thirty projects take many minutes, so CI gives each of its machines a part: `PROJECTS_PART=2/3` is every third project
 * from the second. Without it, all of them.
 */
const HERE = fileURLToPath(new URL("../../../content/projects", import.meta.url));
const [part, parts] = (process.env["PROJECTS_PART"] ?? "1/1").split("/").map(Number) as [number, number];
if (!(part >= 1 && part <= parts)) throw new Error(`PROJECTS_PART is "part/parts", such as 2/3, not "${process.env["PROJECTS_PART"]}"`);
const folders = (await readdir(HERE, { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => join(HERE, d.name))
  .sort()
  .filter((_, i) => i % parts === part - 1);
const kits = await Promise.all(folders.map(readProject));
let workRoot = "";
beforeAll(async () => void (workRoot = await mkdtemp(join(tmpdir(), "project-"))));
afterAll(() => rm(workRoot, { recursive: true, force: true }));
const judge = webJudge(() => "/none", () => localStage(workRoot));

// A project's two languages side by side: they share nothing, and most of a check is waiting for the program to start.
describe.each(kits.map((kit) => ({ kit, slug: kit.slug })))("$slug", ({ kit }) => {
  for (const language of projectLanguagesOf(kit)) {
    it.skipIf(language === "python" && spawnSync("python3", ["--version"]).status !== 0)(`gives the points it says in ${language}`, { concurrent: true, timeout: 120_000 }, async ({ expect }) => {
      const got: string[] = [];
      let runs = 0;
      for await (const t of tryProject(kit, language, (request) => judge(request, { workRoot, slot: null }))) {
        runs++;
        got.push(...t.problems.map((p) => `${t.name}: ${p}`));
      }
      expect(got).toEqual([]);
      expect(runs).toBe(4 + kit.wrong.length);
    });
  }
});
