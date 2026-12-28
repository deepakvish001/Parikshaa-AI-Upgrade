import { mkdir, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { encodeWebFiles, SERVER_LANGUAGE, serverCheckProblems, WEB_LANGUAGE, webCheckProblems, webSetupProblems, type WebFiles } from "@parikshaa/core";
import { chromiumPath } from "./browser.js";
import { webJudge } from "./judge.js";
import { judgeServer } from "./server/judge.js";

/**
 * For whoever writes a web problem: `node packages/webjudge/dist/check-cli.js <item folder>…`. Runs the reference (every
 * check must pass), the starter and each wrong solution (at least one must fail) in Chromium on this machine, and says
 * which check caught what. For our own content only: as root it uses a slot's uid, but there is no gVisor here.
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
const judge = webJudge(chromiumPath());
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
    setup: { runtime?: "node"; entry: string; allow_new: boolean; files: (FileEntry & { read_only?: boolean })[] };
    reference: FileEntry[];
    wrong: { id: string; why: string; files: FileEntry[] }[];
    checks: { id: string; hidden: boolean; title: { en: string; hg: string }; width?: number; height?: number; steps: unknown[] }[];
  };
  process.stdout.write(`${item.slug}\n`);
  const node = item.setup.runtime === "node";
  const starter = await files(dir, item.setup.files);
  for (const p of webSetupProblems({ ...(node ? { runtime: "node" } : {}), entry: item.setup.entry, allowNew: item.setup.allow_new, files: Object.entries(starter).map(([name, content]) => ({ path: name, content })) })) bad(`setup: ${p}`);
  const reference = { ...starter, ...(await files(dir, item.reference)) };
  let unread = false;
  const tests = item.checks.map(({ id, hidden: _hidden, ...check }) => {
    for (const p of node ? serverCheckProblems(check) : webCheckProblems(check)) (unread = true), bad(`check ${id}: ${p}`);
    return { id, input: JSON.stringify(check), expected: "" };
  });
  if (unread) continue;
  const run = async (name: string, project: WebFiles, mustPass: boolean, why = "") => {
    const began = Date.now();
    const result = await (node ? judgeServer : judge)({ language: node ? SERVER_LANGUAGE : WEB_LANGUAGE, source: encodeWebFiles(project), tests, stop: { wallMs: 90_000, timeLimits: 99 } }, { workRoot, slot });
    if (!result.compiled) {
      // A wrong answer (or a starter) with a type error is caught by the build.
      if (mustPass) return bad(`${name} does not build\n    ${result.compileOutput}`);
      process.stdout.write(`  ok   ${name} does not build${why}\n    ${result.compileOutput.split("\n")[0]}\n`);
      return;
    }
    const off = result.tests.filter((t) => t.status !== "passed");
    const say = (t: (typeof off)[number]) => {
      const m = t.stdout === "" ? t.stderr : ((JSON.parse(t.stdout) as { message?: { en: string } }).message?.en ?? "");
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
}
process.exit(failed ? 1 : 0);
