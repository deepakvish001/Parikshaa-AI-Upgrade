import { spawnSync } from "node:child_process";
import { mkdir, readFile, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { encodeWebFiles, nextCheckProblems, readNextCheck, readWebCheck, webCheckProblems, webSetupProblems, type WebFiles } from "@parikshaa/core";
import type { RunResult } from "@parikshaa/runner";
import { chromiumPath } from "./browser.js";
import { webJudge } from "./judge.js";
import { NEXT_KIT, nextInstalled } from "./next.js";
import { NextRun } from "./next-judge.js";

/**
 * For whoever writes a web problem: `node packages/webjudge/dist/check-cli.js <item folder>…`. Runs the reference (every
 * check must pass), the starter and each wrong solution (at least one must fail) in Chromium on this machine, and says
 * which check caught what. For our own content only: as root it uses a slot's uid, but there is no gVisor here.
 *
 * A Next.js problem (`setup.runs` is `next`, docs/content/NEXT-PROBLEM.md) is built and served instead. Its solutions are built one
 * after another in one folder, so the compiler's cache makes each after the first quick, and the reference's checks are done
 * a second time in the other order: one that passes only after another says so, and wants `fresh`.
 */
interface FileEntry {
  readonly path: string;
  readonly content: string | { readonly $file: string };
}
const files = async (dir: string, list: readonly FileEntry[]): Promise<WebFiles> =>
  Object.fromEntries(await Promise.all(list.map(async (f) => [f.path, typeof f.content === "string" ? f.content : await readFile(join(dir, f.content.$file), "utf8")] as const)));

const verbose = process.argv.includes("--verbose");
const folders = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (folders.length === 0) {
  process.stderr.write("usage: check-cli.js [--verbose] <item folder or item.json>…\n");
  process.exit(2);
}
const chromium = chromiumPath();
const judge = webJudge(chromium);
/** Next.js is not among the repository's packages (400 MB): it is fetched the first time a problem needs it. */
const installNext = () => {
  if (nextInstalled()) return;
  process.stdout.write("  installing Next.js, once (packages/webjudge/next-kit)…\n");
  const done = spawnSync("npm", ["ci", "--no-audit", "--no-fund", "--ignore-scripts"], { cwd: NEXT_KIT, encoding: "utf8" });
  if (done.status !== 0) throw new Error(`npm ci in ${NEXT_KIT} failed: ${done.stderr.slice(-800)}`);
};
const workRoot = "/tmp/parikshaa-web-cli";
await mkdir(workRoot, { recursive: true, mode: 0o711 });
const slot = process.getuid?.() === 0 ? { uid: 63000 + (process.pid % 900), gid: 63000 + (process.pid % 900) } : null;

let failed = false;
const bad = (text: string) => {
  failed = true;
  process.stdout.write(`  FAIL ${text}\n`);
};
for (const folder of folders) {
  const path = resolve(folder.endsWith(".json") ? folder : join(folder, "item.json"));
  const dir = dirname(path);
  const item = JSON.parse(await readFile(path, "utf8")) as {
    slug: string;
    setup: { entry: string; allow_new: boolean; runs?: "next"; files: (FileEntry & { read_only?: boolean })[] };
    reference: FileEntry[];
    wrong: { id: string; why: string; files: FileEntry[] }[];
    checks: { id: string; hidden: boolean; title: { en: string; hg: string }; width?: number; height?: number; steps: unknown[] }[];
  };
  process.stdout.write(`${item.slug}\n`);
  const runs = item.setup.runs;
  const starter = await files(dir, item.setup.files);
  for (const p of webSetupProblems({ ...(runs === undefined ? {} : { runs }), entry: item.setup.entry, allowNew: item.setup.allow_new, files: Object.entries(starter).map(([name, content]) => ({ path: name, content })) })) bad(`setup: ${p}`);
  const reference = { ...starter, ...(await files(dir, item.reference)) };
  const tests = item.checks.map(({ id, hidden: _hidden, ...check }) => {
    for (const p of (runs === "next" ? nextCheckProblems : webCheckProblems)(check)) bad(`check ${id}: ${p}`);
    return { id, input: JSON.stringify(check), expected: "" };
  });
  if (tests.some((t) => (runs === "next" ? readNextCheck : readWebCheck)(t.input) === null)) continue;
  if (runs === "next") installNext();
  const project = join(NEXT_KIT, "work", `cli-${process.pid}`);
  /** One solution's verdict; the reference of a Next.js problem is asked twice, the second time from the last check to the first. */
  const judged = async (source: WebFiles, twice: boolean): Promise<RunResult> => {
    const stop = { wallMs: 90_000, timeLimits: 99 };
    if (runs !== "next") return judge({ language: "web", source: encodeWebFiles(source), tests, stop }, { workRoot, slot });
    const made = await NextRun.make(source, chromium, { workRoot, slot: null }, NEXT_KIT, project);
    if ("errors" in made) return { compiled: false, compileOutput: made.errors };
    try {
      const first = await made.checks(tests, stop);
      if (twice && first.tests.length === tests.length && first.tests.every((t) => t.status === "passed")) {
        const again = await made.checks([...tests].reverse(), stop);
        for (const t of again.tests) if (t.status !== "passed") bad(`check ${t.id} passes only after the checks before it: a check that changes what the server keeps needs "fresh": true (${t.stdout})`);
      }
      return { compiled: true, tests: first.tests, stoppedEarly: first.stop.stoppedEarly };
    } finally {
      await made.close();
    }
  };
  const run = async (name: string, source: WebFiles, mustPass: boolean, why = "") => {
    const began = Date.now();
    const result = await judged(source, mustPass);
    if (!result.compiled) {
      // A wrong answer (or a starter) with a type error is caught by the build.
      if (mustPass) return bad(`${name} does not build\n    ${result.compileOutput}`);
      process.stdout.write(`  ok   ${name} does not build${why}\n    ${result.compileOutput.split("\n")[0]}\n`);
      return;
    }
    const off = result.tests.filter((t) => t.status !== "passed");
    const say = (t: (typeof off)[number]) => {
      const m = t.stdout === "" ? t.stderr : ((JSON.parse(t.stdout) as { message: { en: string } }).message.en ?? "");
      return `${t.id}${item.checks.find((c) => c.id === t.id)?.hidden === true ? " (hidden)" : ""}: ${m}`;
    };
    if (mustPass) {
      if (off.length > 0) bad(`${name}\n    ${off.map(say).join("\n    ")}`);
      else process.stdout.write(`  ok   ${name}: all ${tests.length} checks pass, ${Date.now() - began} ms\n`);
    } else if (off.length === 0) bad(`${name} passes every check${why}`);
    else process.stdout.write(`  ok   ${name} fails ${off.length}${why}${verbose || name !== "starter" ? `\n    ${off.map(say).join("\n    ")}` : ""}\n`);
  };
  await run("reference", reference, true);
  await run("starter", starter, false);
  for (const w of item.wrong) await run(`wrong ${w.id}`, { ...reference, ...(await files(dir, w.files)) }, false, ` (${w.why})`);
  await rm(project, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
