#!/usr/bin/env node
/**
 * Does Studio's Run say the same as Submit? For each web problem, the reference, the starter and every wrong solution
 * go through the shown checks twice: in Studio's own Run (packages/web/src/learn/studio/run.ts, with its frame and shim,
 * bundled as it is) and on the web judge. Lists each shown check whose verdict differs.
 *
 *   npm ci && npm run build                          once
 *   node scripts/web-qa/run-shown.mjs content/launch/W2/web-tabs/problems/*
 *   node scripts/web-qa/run-shown.mjs --json out.json --jobs 2 <item folder or item.json>…
 *   node scripts/web-qa/run-shown.mjs --repo /tmp/other-checkout …    Studio and judge of another built checkout
 *
 * One line for each problem, then a line for each difference: DIFF <problem> <solution> <check>: Run …, Submit ….
 * A difference is seen twice before it is told; one seen only once is told as FLAKY. A check with a `hover` step is left
 * to Submit by Studio itself: it is counted ("Submit only"), not a difference. Exit code 1 when anything differs.
 *
 * Studio must be at b40500916 or later (a `runChecks` that takes the compiled page). A project that needs Studio's compiler
 * (React, TypeScript) is told as an error: this script does not build it.
 *
 * For our own content on a machine that can be thrown away: as root the judge uses a slot's uid, but there is no gVisor.
 * Chromium is found as the judge finds it (CHROMIUM_PATH when it is not found). The folders may lie outside the repo.
 */
import { chmod, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const option = (name) => {
  const at = args.indexOf(name);
  return at < 0 ? undefined : args.splice(at, 2)[1];
};
const jsonFile = option("--json");
const root = resolve(option("--repo") ?? join(dirname(fileURLToPath(import.meta.url)), "../.."));
const jobs = Number(option("--jobs") ?? 3);
if (args.length === 0 || args.some((a) => a.startsWith("--")) || !Number.isInteger(jobs) || jobs < 1) {
  process.stderr.write("usage: run-shown.mjs [--json file] [--jobs 3] [--repo folder] <item folder or item.json>…\n");
  process.exit(2);
}

const { encodeWebFiles, needsBuild } = await import(pathToFileURL(join(root, "packages/core/dist/index.js")).href);
if (needsBuild === undefined) throw new Error(`${root} has a Studio older than b40500916: name a newer checkout with --repo`);
const { chromiumPath, webJudge } = await import(pathToFileURL(join(root, "packages/webjudge/dist/index.js")).href);
const web = createRequire(join(root, "packages/web/package.json"));
const { build } = await import(pathToFileURL(join(dirname(web.resolve("vite/package.json")), "dist/node/index.js")).href);
const { chromium } = createRequire(join(root, "packages/e2e/package.json"))("@playwright/test");

/** Studio's Run, bundled from its source as it stands. */
const bundled = await build({
  root: join(root, "packages/web"),
  configFile: false,
  publicDir: false,
  logLevel: "error",
  build: { write: false, minify: false, lib: { entry: "src/learn/studio/run.ts", formats: ["es"], fileName: "run" } },
});
const runJs = [bundled].flat()[0].output.find((o) => o.type === "chunk").code;
const preview = await readFile(join(root, "packages/web/public/studio-preview.html"), "utf8");
const { previewHeaders } = await import(pathToFileURL(join(root, "packages/api/dist/page-headers.js")).href);
const offstage = (await readFile(join(root, "packages/web/src/learn/studio/studio.css"), "utf8")).match(/\.sto-offstage\s*{[^}]*}/)?.[0];
if (offstage === undefined) throw new Error("studio.css has no .sto-offstage rule: Run's box is laid out by it");

// A secure address, as the site's own: `crypto.randomUUID` is not there without one.
const SITE = "http://localhost";
const HOST = `<!doctype html><title>Run</title><style>${offstage}</style><script type="module">import { runChecks } from "/run.js"; window.runChecks = runChecks;</script>`;

async function studioPage(browser) {
  const page = await (await browser.newContext()).newPage();
  await page.route("**/*", (route) => {
    const { origin, pathname } = new URL(route.request().url());
    if (origin !== SITE) return route.abort();
    if (pathname === "/") return route.fulfill({ contentType: "text/html", body: HOST });
    if (pathname === "/run.js") return route.fulfill({ contentType: "text/javascript", body: runJs });
    if (pathname === "/studio-preview.html") return route.fulfill({ contentType: "text/html", headers: previewHeaders({}), body: preview });
    return route.abort();
  });
  await page.goto(`${SITE}/`);
  await page.waitForFunction(() => window.runChecks !== undefined);
  return page;
}

const read = async (dir, list) =>
  Object.fromEntries(await Promise.all(list.map(async (f) => [f.path, typeof f.content === "string" ? f.content : await readFile(join(dir, f.content.$file), "utf8")])));

async function problem(path) {
  const file = resolve(path.endsWith(".json") ? path : join(path, "item.json"));
  const dir = dirname(file);
  const item = JSON.parse(await readFile(file, "utf8"));
  const starter = await read(dir, item.setup.files);
  const reference = { ...starter, ...(await read(dir, item.reference)) };
  const solutions = [["reference", reference], ["starter", starter]];
  for (const w of item.wrong) solutions.push([`wrong/${w.id}`, { ...reference, ...(await read(dir, w.files)) }]);
  if (solutions.some(([, files]) => needsBuild(files))) throw new Error("it needs Studio's compiler, which this script does not run");
  return { slug: item.slug, entry: item.setup.entry, shown: item.checks.filter((c) => !c.hidden), solutions };
}

/** In Studio: `passed`, `failed` or `judge` (only Submit can tell) for each check. */
async function byRun(page, checks, files, entry) {
  const seen = await page.evaluate(
    async ([checks, files, entry]) => {
      const out = [];
      await window.runChecks(checks, files, { files, lines: {}, modules: [] }, entry, (i, result) => (out[i] = result));
      return out;
    },
    [checks, files, entry],
  );
  return checks.map((_, i) => ({ state: seen[i]?.state ?? "failed", why: seen[i]?.message?.en ?? "" }));
}

const judge = webJudge(chromiumPath());
const workRoot = await mkdtemp(join(tmpdir(), "parikshaa-run-shown-"));
// The slot's user must reach its own folder inside.
await chmod(workRoot, 0o711);

/** On the judge, as Submit does it. */
async function bySubmit(lane, checks, files) {
  const uid = 62000 + lane * 20 + (process.pid % 20);
  const tests = checks.map(({ id, hidden: _hidden, ...check }) => ({ id, input: JSON.stringify(check), expected: "" }));
  const result = await judge(
    { language: "web", source: encodeWebFiles(files), tests, stop: { wallMs: 90_000, timeLimits: 99 } },
    { workRoot, slot: process.getuid?.() === 0 ? { uid, gid: uid } : null },
  );
  if (!result.compiled) throw new Error(result.compileOutput);
  return checks.map(({ id }) => {
    const t = result.tests.find((x) => x.id === id);
    if (t === undefined) return { state: "failed", why: "the judge gave no answer" };
    return { state: t.status === "passed" ? "passed" : "failed", why: t.status === "passed" ? "" : t.stdout === "" ? t.stderr : (JSON.parse(t.stdout).message?.en ?? "") };
  });
}

const queue = args.map((path, i) => ({ path, i }));
const report = [];
let broken = false;
const browser = await chromium.launch({ executablePath: chromiumPath() });
await Promise.all(
  Array.from({ length: Math.min(jobs, queue.length) }, async (_, lane) => {
    const page = await studioPage(browser);
    for (let next = queue.shift(); next !== undefined; next = queue.shift()) {
      try {
        const { slug, entry, shown, solutions } = await problem(next.path);
        const found = [];
        const both = async (files) => Promise.all([byRun(page, shown, files, entry), bySubmit(lane, shown, files)]);
        const apart = ([run, submit]) => shown.flatMap((c, i) => (run[i].state !== "judge" && run[i].state !== submit[i].state ? [{ check: c.id, run: run[i], submit: submit[i] }] : []));
        let submitOnly = 0;
        for (const [solution, files] of solutions) {
          const first = await both(files);
          if (solution === "reference") submitOnly = first[0].filter((r) => r.state === "judge").length;
          const differ = apart(first);
          if (differ.length === 0) continue;
          const again = new Set(apart(await both(files)).map((d) => d.check));
          for (const d of differ) found.push({ solution, ...d, flaky: !again.has(d.check) });
        }
        report[next.i] = { slug, path: next.path, shown: shown.length, submitOnly, differences: found };
        process.stdout.write(`${found.length === 0 ? "same" : "DIFF"} ${slug}: ${shown.length} shown checks, ${solutions.length} solutions${submitOnly === 0 ? "" : `, ${submitOnly} Submit only`}\n`);
        for (const d of found) process.stdout.write(`  ${d.flaky ? "FLAKY" : "DIFF"} ${slug} ${d.solution} ${d.check}: Run ${d.run.state}${d.run.why && ` (${d.run.why})`}, Submit ${d.submit.state}${d.submit.why && ` (${d.submit.why})`}\n`);
      } catch (error) {
        broken = true;
        process.stdout.write(`ERROR ${basename(resolve(next.path))}: ${error instanceof Error ? error.message : String(error)}\n`);
      }
    }
  }),
);
await browser.close();
await rm(workRoot, { recursive: true, force: true });
const all = report.filter(Boolean);
const differing = all.filter((r) => r.differences.length > 0);
process.stdout.write(`${all.length} of ${args.length} problems done, ${differing.length} with a difference\n`);
if (jsonFile !== undefined) await writeFile(jsonFile, `${JSON.stringify(all, null, 2)}\n`);
process.exit(broken || differing.length > 0 ? 1 : 0);
