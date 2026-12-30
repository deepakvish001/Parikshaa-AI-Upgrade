#!/usr/bin/env node
/**
 * One queue for a machine's judge, for many writers at once (docs/content/SESSION-BRIEF-HLD.md).
 *
 *   node scripts/content-queue.mjs check <folder | item.json>...   schema and rules first, then the code, 3 items at a time on the whole
 *                                                                  machine; an item that passed before and has not changed is not run again
 *   node scripts/content-queue.mjs status <folder>...              what is known of each item: PASS, FAIL or not run
 *   node scripts/content-queue.mjs pack <out> <folder>...          for a second person: a folder an item, with the statement and the
 *                                                                  starter alone; they write answer.py there (or .java, .cpp, .js)
 *   node scripts/content-queue.mjs grade <out>                     each answer against the item's own tests (generated here)
 *
 * An item's result is kept by the hash of its folder and of the rules' build (~/.cache/parikshaa-content-queue). A wait for a place costs
 * nothing: judging more than 3 items at once on 4 cores only makes times look too long. An item whose only fault is TLE is run once more
 * by itself before it is called a failure. Local judge, no sandbox: in a disposable container only, on our own content.
 */
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ready } from "./content-langs.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const HOME = join(homedir(), ".cache", "parikshaa-content-queue");
const PLACES = 3;

const files = (dir) => readdirSync(dir).sort().flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : [join(dir, f)]));
const items = (paths) => [...new Set(paths.flatMap((p) => (statSync(p).isDirectory() ? files(resolve(p)).filter((f) => basename(f) === "item.json") : [resolve(p)])))];

const RULES = createHash("sha256");
for (const f of [join(ROOT, "scripts", "content-validate.mjs"), ...["content-rules.js", "content-text.js", "content/schemas.js"].map((x) => join(ROOT, "packages", "api", "dist", x))]) if (existsSync(f)) RULES.update(readFileSync(f));
const rules = RULES.digest("hex");
const keyOf = (item) => {
  const h = createHash("sha256").update(rules);
  for (const f of files(dirname(item))) h.update(f.slice(dirname(item).length)).update("\0").update(readFileSync(f)).update("\0");
  return h.digest("hex").slice(0, 32);
};
const known = (item) => {
  const f = join(HOME, `${keyOf(item)}.txt`);
  return existsSync(f) ? readFileSync(f, "utf8") : null;
};

const useful = (text) => text.split("\n").filter((r) => /^(PASS|FAIL|ERROR|  error)/.test(r)).join("\n");
const run = (command, args) =>
  new Promise((done) => {
    const child = spawn(command, args, { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (out += d));
    child.on("close", (code) => done({ code, out }));
  });
/** The command in one of the machine's places: whoever comes first, no order kept. */
const TAKE = `while :; do for i in $(seq 1 ${PLACES}); do exec 9>"$0/place-$i"; if flock -n 9; then "$@"; exit $?; fi; done; sleep 0.4; done`;
const placed = (args) => run("bash", ["-c", TAKE, HOME, ...args]);
const validate = ["node", "scripts/content-validate.mjs"];

async function check(list) {
  mkdirSync(HOME, { recursive: true });
  const said = new Map(list.map((i) => [i, known(i)]));
  const fresh = list.filter((i) => said.get(i) === null);
  if (fresh.length > 0) {
    // The cheap half, all together: words, numbers and code in both languages, the schema, titles and twins.
    const { out } = await run(validate[0], [validate[1], "--no-run", ...fresh]);
    const blocks = out.split(/^(?=PASS|FAIL|ERROR)/m);
    const faults = new Map(blocks.filter((b) => b.startsWith("FAIL")).map((b) => [/^FAIL \S+ (\S+)/.exec(b)?.[1], useful(b)]));
    const whole = blocks.filter((b) => b.startsWith("ERROR")).join("\n").trim();
    if (whole !== "" || !blocks.some((b) => /^(PASS|FAIL)/.test(b))) return void (console.log(whole || out.trim().slice(-2000)), (process.exitCode = 1));
    const ready = fresh.filter((i) => !faults.has(JSON.parse(readFileSync(i, "utf8")).slug));
    for (const i of fresh) said.set(i, faults.get(JSON.parse(readFileSync(i, "utf8")).slug) ?? null);
    const left = [...ready];
    const worker = async () => {
      // No more waiting processes than places: a few hundred that look for a place every 0.4 s take half the machine.
      for (let i = left.shift(); i !== undefined; i = left.shift()) {
        const key = keyOf(i);
        let r = await placed([...validate, "--unsafe-local", i]);
        if (r.code !== 0 && /TLE|time limit/i.test(useful(r.out))) r = await placed([...validate, "--unsafe-local", i]);
        const text = useful(r.out) || `ERROR ${r.out.trim().slice(-600)}`;
        said.set(i, text);
        if (r.code === 0) writeFileSync(join(HOME, `${key}.txt`), text);
      }
    };
    await Promise.all(Array.from({ length: PLACES }, worker));
  }
  const all = [...said.values()];
  for (const t of all.filter((t) => !t.startsWith("PASS"))) console.log(t);
  console.log(`${all.filter((t) => t.startsWith("PASS")).length} of ${all.length} PASS`);
  if (!all.every((t) => t.startsWith("PASS"))) process.exitCode = 1;
}

const EXT = { python: "py", java: "java", cpp: "cpp", javascript: "js" };

function pack(out, list) {
  for (const i of list) {
    const it = JSON.parse(readFileSync(i, "utf8"));
    if (it.schema !== "parikshaa.content/dsa-problem@1") continue;
    const dir = join(resolve(out), it.slug);
    mkdirSync(dir, { recursive: true });
    const read = (x) => (typeof x === "string" ? x : readFileSync(join(dirname(i), x.$file), "utf8"));
    const samples = it.test_plan.find((g) => g.group === "samples").tests.map((t, n) => `## Sample ${n + 1}\n\nInput\n\n${t.input}\nOutput\n\n${t.expected}\n${t.explanation}\n`);
    writeFileSync(join(dir, "problem.md"), `# ${it.title}\n\n${read(it.statement)}\n## Input\n\n${it.input_format}\n\n## Output\n\n${it.output_format}\n\n## Limits\n\n${it.constraints}\n\n${Object.values(it.statement_rules).join("\n")}\n\n${samples.join("\n")}`);
    for (const [lang, ext] of Object.entries(EXT)) if (it.starters[lang] !== undefined) writeFileSync(join(dir, `starter.${ext}`), read(it.starters[lang]));
    writeFileSync(join(resolve(out), `${it.slug}.where`), i);
    console.log(dir);
  }
}

function grade(out) {
  let bad = 0;
  const dirs = readdirSync(resolve(out)).filter((d) => existsSync(join(resolve(out), d, "problem.md")));
  for (const d of dirs) {
    const answers = Object.entries(EXT).filter(([, ext]) => existsSync(join(resolve(out), d, `answer.${ext}`)));
    if (answers.length === 0) {
      bad++;
      console.log(`${d}: no answer`);
      continue;
    }
    const from = dirname(readFileSync(join(resolve(out), `${d}.where`), "utf8"));
    const it = JSON.parse(readFileSync(join(from, "item.json"), "utf8"));
    const py = (file, input, args = []) => spawnSync("python3", [file, ...args], { input, encoding: "utf8", timeout: 20_000, maxBuffer: 1 << 26 });
    const tidy = (s) => s.split("\n").map((r) => r.trimEnd()).join("\n").trimEnd();
    const tests = it.test_plan.flatMap((g) => (g.tests ? g.tests.map((t, n) => [`${g.group}-${n + 1}`, t.input]) : g.args.map((a, n) => [`${g.group}-${n + 1}`, py(join(from, "gen.py"), `${a.join(" ")}\n`).stdout])));
    const box = mkdtempSync(join(tmpdir(), "grade-"));
    let fault = null;
    const [lang, ext] = answers[0];
    const program = ready(lang, readFileSync(join(resolve(out), d, `answer.${ext}`), "utf8"), join(box, "answer"));
    if (program.error !== undefined) fault = `does not compile: ${program.error}`;
    for (const [name, input] of fault === null ? tests : []) {
      const want = py(join(from, "solutions", "reference.py"), input).stdout;
      const got = program.run(input);
      if (got.status !== 0) fault = `${name}: ${(got.stderr || String(got.error ?? "")).trim().split("\n").pop()}`;
      else if (it.checker.kind === "custom") {
        for (const [f, text] of [["in", input], ["want", want], ["got", got.stdout]]) writeFileSync(join(box, f), text);
        const c = py(join(from, "checker.py"), "", ["in", "want", "got"].map((f) => join(box, f)));
        if (c.status !== 0) fault = `${name}: ${(c.stdout || c.stderr).trim().split("\n").pop()}`;
      } else if (tidy(got.stdout) !== tidy(want)) {
        const [a, b] = [tidy(want).split("\n"), tidy(got.stdout).split("\n")];
        const at = a.findIndex((r, n) => r !== b[n]);
        fault = `${name}: output line ${at < 0 ? a.length + 1 : at + 1}: wanted ${JSON.stringify(a[at]?.slice(0, 120))}, got ${JSON.stringify(b[at < 0 ? a.length : at]?.slice(0, 120))}`;
      }
      if (fault !== null) break;
    }
    rmSync(box, { recursive: true, force: true });
    if (fault !== null) bad++;
    console.log(`${d}: ${fault ?? `right in ${lang} (${tests.length} tests)`}`);
  }
  console.log(`${dirs.length - bad} of ${dirs.length} right`);
  if (bad > 0) process.exitCode = 1;
}

const [command, ...rest] = process.argv.slice(2);
if (command === "check" && rest.length > 0) await check(items(rest));
else if (command === "status" && rest.length > 0) {
  const all = items(rest).map((i) => [i, known(i)]);
  for (const [i, t] of all) if (t === null) console.log(`not passed: ${i.slice(ROOT.length + 1)}`);
  console.log(`${all.filter(([, t]) => t !== null).length} of ${all.length} PASS`);
} else if (command === "pack" && rest.length > 1) pack(rest[0], items(rest.slice(1)));
else if (command === "grade" && rest.length === 1) grade(rest[0]);
else {
  console.error("usage: content-queue.mjs check <path>... | status <path>... | pack <out> <path>... | grade <out>");
  process.exitCode = 2;
}
