#!/usr/bin/env node
/**
 * HLD Problems in Java, C++ and JavaScript beside Python (docs/content/SESSION-BRIEF-HLD-LANGS.md). The Python problem, its tests and
 * its checker stay as they are; three more programs and their starters are added to the item, and a few words to the statement.
 *
 *   node scripts/content-langs.mjs show <slug>...        the item's statement, Python reference and sample 1, to work from
 *   node scripts/content-langs.mjs build <folder>...     a folder named as the problem's slug, with Main.java, main.cpp, main.js and
 *                                                        note.en.md, note.hg.md (bullets), into content/launch
 *   node scripts/content-langs.mjs agree <slug>...       the starters and references of a simulator problem say of their designs what the
 *                                                        Python simulator says (the judge looks at the design alone, so nothing else would tell)
 *   node scripts/content-langs.mjs status                how many HLD coding problems have all four languages
 *
 * A program marks what the learner writes as a compact problem does (`//> stub ~ stub` ... `//<`). A line `//@ json` or `//@ frac` stands
 * for the reader of JSON (Java, C++) or the exact fraction of docs/content/tools.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { airy, split } from "./content-compact.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
export const LANGS = { java: ["Main.java", "java", 2000], cpp: ["main.cpp", "cpp", 1000], javascript: ["main.js", "js", 2000] };
const NOTE = { en: "**In Java, C++ and JavaScript.**", hg: "**Java, C++ aur JavaScript me.**" };

const walk = (dir) => readdirSync(dir).flatMap((f) => (f === "item.json" ? [dir] : statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : []));
const all = () => {
  const launch = join(ROOT, "content", "launch");
  return readdirSync(launch).filter((s) => /^H\d+$/.test(s)).flatMap((s) => walk(join(launch, s)));
};
const itemOf = (slug) => all().find((d) => basename(d) === slug) ?? fail(`no HLD problem ${slug}`);
function fail(message) {
  throw new Error(message);
}

const kit = (name, ext) => {
  const file = join(ROOT, "docs", "content", "tools", `hld_${name}.${ext}`);
  return existsSync(file) ? readFileSync(file, "utf8").trimEnd() : fail(`there is no //@ ${name} for ${ext}`);
};

/** A program's usual first lines and the kits it names. */
export function program(lang, source) {
  const ext = LANGS[lang][1];
  let out = `${source.replace(/\r/g, "").replace(/^\n+|\s+$/g, "")}\n`.replace(/^\/\/@ (\w+)$/gm, (_, name) => kit(name, ext));
  if (lang === "cpp" && !/#include/.test(out)) out = `#include <bits/stdc++.h>\nusing namespace std;\n\n${out}`;
  if (lang === "java" && !/^import /m.test(out)) out = `import java.io.*;\n${/\bBigInteger\b/.test(out) ? "import java.math.BigInteger;\n" : ""}import java.util.*;\n\n${out}`;
  return out;
}

/** What a statement written for Python always leaves open in another language: said by the tool, so that no problem forgets it. */
const ALWAYS = [
  {
    when: (own) => /`[^`\n]*[\w)] \/\/ [^`\n]*`/.test(own),
    en: "- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.",
    hg: "- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.",
  },
  {
    when: (own) => /`[^`\n]*\bord\([^`\n]*`/.test(own),
    en: "- `ord(c)` is the code of a character: the `char` itself as a number in Java and C++, `c.charCodeAt(0)` in JavaScript.",
    hg: "- `ord(c)` character ka code hai: Java aur C++ me khud `char` number ki tarah, JavaScript me `c.charCodeAt(0)`.",
  },
  {
    when: (_, cpp, rows) => /^struct Frac \{/m.test(cpp) && !rows.some((r) => /\bFrac\(/.test(r)),
    en: "- An exact fraction is a `Frac`, made of whole numbers: `new Frac(80, 100)` with `plus`, `minus`, `times`, `over`, `atMost`, `below` and `up` in Java and JavaScript, `Frac(80, 100)` with `+`, `-`, `*`, `/`, `<`, `<=` and `up` in C++.",
    hg: "- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.",
  },
  {
    // An object the program made and hands to the constructor: a member that is a copy of it goes wrong without a word.
    when: (_, cpp, rows) => shared(cpp) !== null && !rows.some((r) => /C\+\+/.test(r) && /reference|not a copy|copy nahi|copy mat/i.test(r)),
    en: (cpp) => `- C++: keep \`${shared(cpp)}\` as a reference, as the constructor gets it. A copy would be another object.`,
    hg: (cpp) => `- C++: \`${shared(cpp)}\` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.`,
  },
];
/** `Shared& shared` when the learner's constructor gets such an object, else null. */
export function shared(cpp) {
  const own = cpp.split("// ---- The program")[0];
  for (const [, name, params] of own.matchAll(/^\s+(?:explicit )?(\w+)\(([^()]*)\)\s*(?::[^{]*)?\{/gm)) {
    if (!new RegExp(`\\b(?:class|struct) ${name}\\b`).test(own)) continue;
    const given = params.split(",").map((x) => x.trim()).find((x) => /^[A-Z]\w*& \w+$/.test(x));
    if (given !== undefined) return given;
  }
  return null;
}

/** The statement with the words for the other languages as its last part, in place of any it had. */
export function noted(statement, lang, note, cpp = "") {
  const at = statement.indexOf(`\n${NOTE[lang]}`);
  const own = (at < 0 ? statement : statement.slice(0, at)).trimEnd();
  const rows = note.trim().split("\n").filter((r) => r.trim() !== "");
  if (rows.length === 0 || rows.length > 6 || !rows.every((r) => r.startsWith("- "))) fail(`note.${lang}.md: one to six bullets, "- ..."`);
  for (const x of ALWAYS) if (x.when(own, cpp, rows)) rows.push(typeof x[lang] === "string" ? x[lang] : x[lang](cpp));
  return `${own}\n\n${NOTE[lang]}\n\n${rows.join("\n")}\n`;
}

function build(folder) {
  const slug = basename(folder);
  const dir = itemOf(slug);
  const read = (name) => (existsSync(join(folder, name)) ? readFileSync(join(folder, name), "utf8") : fail(`${slug}: no ${name}`));
  const item = JSON.parse(readFileSync(join(dir, "item.json"), "utf8"));
  const files = {};
  for (const [lang, [name, ext, ms]] of Object.entries(LANGS)) {
    const { reference, starter } = split(lang, read(name), `${slug} ${name}`);
    files[`solutions/reference.${ext}`] = program(lang, reference);
    files[`starters/starter.${ext}`] = program(lang, airy(lang, starter));
    item.starters[lang] = { $file: `starters/starter.${ext}` };
    item.limits.time_ms[lang] ??= Math.round((ms * item.limits.time_ms.python) / 3000);
    item.solutions = item.solutions.filter((s) => !(s.role === "reference" && s.lang === lang));
  }
  const after = item.solutions.findIndex((s) => s.role === "reference") + 1;
  item.solutions.splice(after, 0, ...Object.entries(LANGS).map(([lang, [, ext]]) => ({ role: "reference", lang, src: { $file: `solutions/reference.${ext}` } })));
  item.languages = ["python", ...Object.keys(LANGS)];
  // Version 1 is live in Python alone.
  item.version = Math.max(item.version, 2);
  files["statement.md"] = noted(readFileSync(join(dir, "statement.md"), "utf8"), "en", read("note.en.md"), files["starters/starter.cpp"]);
  files["statement.hg.md"] = noted(readFileSync(join(dir, "statement.hg.md"), "utf8"), "hg", read("note.hg.md"), files["starters/starter.cpp"]);
  files["item.json"] = `${JSON.stringify(item, null, 2)}\n`;
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  console.log(join(dir, "item.json"));
}

const sh = (cmd, args, options = {}) => spawnSync(cmd, args, { encoding: "utf8", timeout: 60_000, maxBuffer: 1 << 26, ...options });
/** A program ready to run: the command that runs it, or the compiler's words. */
export function ready(lang, source, box) {
  mkdirSync(box, { recursive: true });
  const [name, make, run] = {
    python: ["main.py", null, ["python3", ["main.py"]]],
    java: ["Main.java", ["javac", ["-J-XX:TieredStopAtLevel=1", "Main.java"]], ["java", ["-XX:TieredStopAtLevel=1", "-XX:+UseSerialGC", "Main"]]],
    cpp: ["main.cpp", ["g++", ["-std=c++17", "-O1", "-o", "main", "main.cpp"]], ["./main", []]],
    javascript: ["main.js", null, ["node", ["main.js"]]],
  }[lang];
  writeFileSync(join(box, name), source);
  const made = make === null ? null : sh(...make, { cwd: box });
  if (made !== null && made.status !== 0) return { error: made.stderr.split("\n").filter((r) => /error/.test(r))[0] ?? made.stderr.slice(0, 300) };
  return { run: (input) => sh(...run, { cwd: box, input, timeout: 20_000 }) };
}
/** Every test's input, the generated ones made here. */
export const inputsOf = (dir, item) => item.test_plan.flatMap((g) => (g.tests ? g.tests.map((t) => t.input) : g.args.map((a) => sh("python3", [join(dir, "gen.py")], { input: `${a.join(" ")}\n` }).stdout)));

const SAYS = `import json, sys
src = open(sys.argv[1]).read()
exec(src[:src.index("def fail(why):")])
d = json.load(sys.stdin)
out = []
for need, design in zip(d["needs"], d["designs"]):
    out.append("no design" if design is None else " ".join(f"{n}:{'ok' if ok else 'fail'}" for n, ok in report(need, design)))
print(json.dumps(out))
`;

function agree(slug) {
  const dir = itemOf(slug);
  const item = JSON.parse(readFileSync(join(dir, "item.json"), "utf8"));
  if (item.checker.kind !== "custom") return void console.log(`${slug}: no simulator, its output is judged as it is`);
  const box = mkdtempSync(join(tmpdir(), "agree-"));
  const faults = [];
  let cases = 0;
  const seen = {};
  const inputs = inputsOf(dir, item).filter((x) => x.length < 200_000);
  for (const [lang, [, ext]] of Object.entries({ python: [null, "py"], ...LANGS }))
    for (const kind of ["starters/starter", "solutions/reference"]) {
      const at = `${lang} ${kind.split("/")[1]}`;
      const p = ready(lang, readFileSync(join(dir, `${kind}.${ext}`), "utf8"), join(box, `${lang}-${kind.split("/")[1]}`));
      if (p.error !== undefined) {
        faults.push(`${at}: ${p.error}`);
        continue;
      }
      for (const [n, input] of inputs.entries()) {
        const r = p.run(input);
        const rows = r.stdout.trimEnd().split("\n");
        const needs = input.trimEnd().split("\n").slice(1).map((x) => JSON.parse(x));
        if (r.status !== 0 || rows.length !== 2 * needs.length) {
          faults.push(`${at}, test ${n + 1}: ${r.status === 0 ? `${rows.length} lines for ${needs.length} cases` : (r.stderr || "stopped").trim().split("\n").slice(-2).join(" ")}`);
          break;
        }
        const designs = needs.map((_, i) => JSON.parse(rows[2 * i]));
        const said = JSON.parse(sh("python3", ["-c", SAYS, join(dir, "checker.py")], { input: JSON.stringify({ needs, designs }) }).stdout);
        const bad = said.findIndex((x, i) => x !== rows[2 * i + 1]);
        if (bad >= 0) {
          faults.push(`${at}, test ${n + 1}, case ${bad + 1}, design ${rows[2 * bad]}: it says "${rows[2 * bad + 1]}", the Python simulator "${said[bad]}"`);
          break;
        }
        // The starters of all languages give the same design, so that a failing one is compared too.
        if (kind.startsWith("starters")) {
          seen[n] ??= r.stdout;
          if (JSON.stringify(designs) !== JSON.stringify(seen[n].trimEnd().split("\n").filter((_, i) => i % 2 === 0).map((x) => JSON.parse(x)))) {
            faults.push(`${at}: its design is not the Python starter's`);
            break;
          }
        }
        cases += needs.length;
      }
    }
  rmSync(box, { recursive: true, force: true });
  if (faults.length > 0) process.exitCode = 1;
  console.log(faults.length === 0 ? `${slug}: the same in all languages (${cases} designs)` : `${slug}: ${faults.join("\n  ")}`);
}

function show(slug) {
  const dir = itemOf(slug);
  const item = JSON.parse(readFileSync(join(dir, "item.json"), "utf8"));
  const of = (name) => readFileSync(join(dir, name), "utf8");
  const t = item.test_plan[0].tests[0];
  console.log([`##### ${slug} (${item.level}, checker ${item.checker.kind})`, of("statement.md"), `--- input\n${item.input_format}\n--- output\n${item.output_format}\n--- limits\n${item.constraints}`, `--- starter.py\n${of("starters/starter.py")}`, `--- reference.py\n${of("solutions/reference.py")}`, `--- sample 1\n${t.input}->\n${t.expected}`].join("\n"));
}

function main([command, ...rest]) {
  if (command === "show") return rest.forEach(show);
  if (command === "agree") return rest.forEach(agree);
  if (command === "status") {
    const code = all().map((d) => JSON.parse(readFileSync(join(d, "item.json"), "utf8"))).filter((i) => i.languages !== undefined);
    for (const i of code) if (i.languages.length < 4) console.log(`Python only: ${i.slug}`);
    return void console.log(`${code.filter((i) => i.languages.length === 4).length} of ${code.length} in four languages`);
  }
  if (command !== "build" || rest.length === 0) return fail("usage: content-langs.mjs show <slug>... | build <folder>... | agree <slug>... | status");
  for (const f of rest.map((x) => resolve(x))) {
    try {
      build(f);
    } catch (e) {
      process.exitCode = 1;
      console.log(`FAIL ${e.message}`);
    }
  }
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2));
  } catch (e) {
    console.error(e.message);
    process.exitCode = 2;
  }
}
