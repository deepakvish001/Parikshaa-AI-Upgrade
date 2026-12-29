import { mkdir, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { encodeProject, nextCheckProblems, nextSettingsOf, readNextCheck, readServerCheck, readWebCheck, projectLanguagesOf, serverCheckProblems, serverRunOf, webCheckProblems, webSetupProblems, type ServerPackage, type ServerSeed, type ServerSeen, type WebFiles, type WebRuns, type WebSetup } from "@parikshaa/core";
import { chromiumPath } from "./browser.js";
import { checkNext, doneNext, installNext } from "./check-next.js";
import { webJudge } from "./judge.js";
import { readProject, saidOf, tryProject } from "./project.js";
import { sandboxStage } from "./server/sandbox.js";
import { localStage } from "./server/stage.js";

/**
 * For whoever writes a web problem: `node packages/webjudge/dist/check-cli.js <item folder>…`. Runs the reference (every
 * check must pass), the starter and each wrong solution (at least one must fail) in Chromium on this machine, and says
 * which check caught what. For our own content only: as root it uses a slot's uid, but there is no gVisor here.
 *
 * A Next.js problem (docs/content/NEXT-PROBLEM.md) is built and served instead (check-next.ts); it needs `--unsafe-local` too.
 * A problem with a server side needs `--unsafe-local`: its programs run on this machine as you, with no sandbox at all.
 * A project (docs/content/PROJECT.md) is run in each of its languages and held to its points (project.ts); `--only` takes
 * `reference`, `starter` and wrong answers' ids there, and `--language node` one language.
 * `--verbose` shows every request with its answer, and each program's log. `--only id,id`: these checks alone.
 */
interface FileEntry {
  readonly path: string;
  readonly content: string | { readonly $file: string };
}
const files = async (dir: string, list: readonly FileEntry[]): Promise<WebFiles> =>
  Object.fromEntries(await Promise.all(list.map(async (f) => [f.path, typeof f.content === "string" ? f.content : await readFile(join(dir, f.content.$file), "utf8")] as const)));

const verbose = process.argv.includes("--verbose");
const local = process.argv.includes("--unsafe-local");
/** The judge's own sandbox: as root in a gVisor container alone, where it is timed and tried. */
const sandbox = process.argv.includes("--sandbox");
const onlyAt = process.argv.indexOf("--only");
const only = onlyAt < 0 ? null : (process.argv[onlyAt + 1] ?? "").split(",");
const languageAt = process.argv.indexOf("--language");
const folders = process.argv.slice(2).filter((a, i) => !a.startsWith("--") && ![onlyAt, languageAt].some((at) => at >= 0 && i + 2 === at + 1));
if (folders.length === 0) {
  process.stderr.write("usage: check-cli.js [--unsafe-local] [--verbose] [--only check,check] [--language node|python] <item folder or item.json>…\n");
  process.exit(2);
}
const workRoot = "/tmp/parikshaa-web-cli";
const judge = webJudge(chromiumPath, sandbox ? sandboxStage : local ? () => localStage(workRoot) : undefined);
await mkdir(workRoot, { recursive: true, mode: 0o711 });
const slot = process.getuid?.() === 0 ? { uid: 63000 + (process.pid % 900), gid: 63000 + (process.pid % 900) } : null;

/** A server's check, as it went: each request and its answer, each run and its output, then the log. */
const spoken = (stdout: string): string => {
  if (stdout === "") return "";
  const { seen, log } = JSON.parse(stdout) as { seen: ServerSeen[]; log: string };
  const lines = seen.flatMap((s) =>
    "ran" in s
      ? [`$ … ${s.run.args.join(" ")}`, ...s.ran.stdout.split("\n"), ...(s.ran.stderr === "" ? [] : s.ran.stderr.split("\n").map((l) => `! ${l}`)), `exit ${s.ran.exit}`]
      : [`> ${s.request.method} ${s.request.path} ${s.request.body ?? ""}`, `< ${s.answer === undefined ? s.failed : `${s.answer.status} ${s.answer.body}`}`],
  );
  return [...lines, ...(log === "" ? [] : ["log:", ...log.trimEnd().split("\n")])].map((l) => `         ${l}\n`).join("");
};

const AT_ONCE = 4;
/** A uid for each of those that run beside each other: a browser's end sweeps away all its uid has, another's browser too. */
const slotOf = (n: number) => (slot === null ? null : { uid: slot.uid + n * 10_000, gid: slot.gid + n * 10_000 });
let failed = false;
const bad = (text: string) => {
  failed = true;
  process.stdout.write(`  FAIL ${text}\n`);
};
for (const folder of folders) {
  const path = resolve(folder.endsWith(".json") ? folder : join(folder, "item.json"));
  const dir = dirname(path);
  if ((JSON.parse(await readFile(path, "utf8")) as { schema?: string }).schema === "parikshaa.content/project@2") {
    const kit = await readProject(path);
    process.stdout.write(`${kit.slug}\n`);
    if (!local && !sandbox) {
      bad("it runs a server or a program: give --unsafe-local, and only for code of our own");
      continue;
    }
    for (const language of projectLanguagesOf(kit).filter((l) => languageAt < 0 || l === process.argv[languageAt + 1])) {
      for await (const t of tryProject(kit, language, (r) => judge(r, { workRoot, slot }), only === null ? {} : { only })) {
        if (t.problems.length > 0) bad(`${language}, ${t.name}: ${t.points} points\n    ${t.problems.join("\n    ")}`);
        else process.stdout.write(`  ok   ${language}, ${t.name}: ${t.points} points, ${t.ms} ms\n`);
        if (verbose) for (const r of t.tests) process.stdout.write(`  --   ${r.id}: ${r.status} in ${r.timeMs} ms ${saidOf(r)}\n${spoken(r.stdout)}`);
      }
    }
    continue;
  }
  const item = JSON.parse(await readFile(path, "utf8")) as {
    slug: string;
    setup: { entry: string; allow_new: boolean; files: (FileEntry & { read_only?: boolean })[]; runs?: WebRuns; cache_components?: boolean; start?: string; packages?: ServerPackage[]; env?: Record<string, string>; seed?: ServerSeed };
    reference: FileEntry[];
    wrong: { id: string; why: string; files: FileEntry[] }[];
    checks: { id: string; hidden: boolean; title: { en: string; hg: string }; width?: number; height?: number; steps: unknown[] }[];
  };
  process.stdout.write(`${item.slug}\n`);
  const starter = await files(dir, item.setup.files);
  const { entry, allow_new: allowNew, files: _files, cache_components: cacheComponents, ...rest } = item.setup;
  const setup: WebSetup = { entry, allowNew, files: Object.entries(starter).map(([name, content]) => ({ path: name, content })), ...rest, ...(cacheComponents === undefined ? {} : { cacheComponents }) };
  const wrongSetup = webSetupProblems(setup);
  for (const p of wrongSetup) bad(`setup: ${p}`);
  if (wrongSetup.length > 0) continue;
  const server = serverRunOf(setup);
  const next = item.setup.runs === "next";
  if ((server !== null || next) && !local && !sandbox) {
    bad("it runs a server or a program: give --unsafe-local, and only for code of our own");
    continue;
  }
  const reference = { ...starter, ...(await files(dir, item.reference)) };
  const tests = item.checks.filter((c) => only === null || only.includes(c.id)).map(({ id, hidden: _hidden, ...check }) => {
    for (const p of next ? nextCheckProblems(check) : server === null ? webCheckProblems(check) : serverCheckProblems(check, server.runs, server.seed !== undefined)) bad(`check ${id}: ${p}`);
    return { id, input: JSON.stringify(check), expected: "" };
  });
  if (tests.some((t) => (next ? readNextCheck(t.input) : server === null ? readWebCheck(t.input) : readServerCheck(t.input)) === null)) continue;
  if (next) installNext();
  const run = async (name: string, project: WebFiles, mustPass: boolean, why = "") => {
    const began = Date.now();
    const some = (part: typeof tests, n = 0) => judge({ language: "web", source: encodeProject(project, server), tests: part, stop: { wallMs: 90_000, timeLimits: 99 } }, { workRoot, slot: slotOf(n) });
    // A server's checks share nothing, so here (the judge does one at a time) some run beside each other.
    const parts = await Promise.all(next ? [checkNext(project, nextSettingsOf(setup), tests, { chromium: chromiumPath(), workRoot, slot: sandbox ? slot : null, twice: mustPass, bad })] : server === null || sandbox ? [some(tests)] : Array.from({ length: AT_ONCE }, (_, n) => some(tests.filter((_t, i) => i % AT_ONCE === n), n)));
    const result = parts.reduce((all, one) => (all.compiled && one.compiled ? { ...all, tests: [...all.tests, ...one.tests] } : all));
    if (!result.compiled) {
      // A wrong answer (or a starter) with a type error is caught by the build.
      if (mustPass) return bad(`${name} does not build\n    ${result.compileOutput}`);
      process.stdout.write(`  ok   ${name} does not build${why}\n    ${result.compileOutput.split("\n")[0]}\n`);
      return;
    }
    if (server !== null && verbose) for (const t of result.tests) process.stdout.write(`  --   ${name}, check ${t.id}: ${t.status} in ${t.timeMs} ms\n${spoken(t.stdout)}`);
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
  if (next) await doneNext();
}
process.exit(failed ? 1 : 0);
