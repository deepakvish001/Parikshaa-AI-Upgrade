#!/usr/bin/env node
/**
 * A DSA problem written once, in one short file, and made into the whole item folder the validator and the upload take
 * (docs/content/CONTENT-FORMAT.md). Everything that repeats from problem to problem (JSON, the Hinglish mirror's keys,
 * starters, input helpers, the short editorial's frame, sample 1's block) is made here, so the writer spends words only
 * on the problem itself. The long editorial and its dry run come later, as a later version of the item.
 *
 *   node scripts/content-compact.mjs build <file.txt | folder>...   [--out <content/launch folder>] [--no-sample-run]
 *   node scripts/content-compact.mjs card <chapter>                 the chapter's card, cut to what a problem needs
 *   node scripts/content-compact.mjs manifest <S6|S7|S8|...>        content/launch/<stage>/manifest.json, once
 *   node scripts/content-compact.mjs checkpoints <stage> <folder>   the stage's timed tests into its manifest, from the
 *                                                                   folder of their .txt files (checkpoints-s6)
 *
 * The problems of a stage's timed tests have the card `checkpoints-s0` ... `checkpoints-s8` (checkpoints.json in the
 * curriculum's folder): they are reserved, so they are in no chapter and never in Practice.
 *
 * The file's format: docs/content/COMPACT-PROBLEM.md. A source lives in content/incoming/compact/<stage>/<chapter>/
 * and its item goes to content/launch/<stage>/<chapter>/problems/<slug>/. The Python reference is run here on the two
 * samples (python3, this machine): its output must be what the writer worked out by hand.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CARDS = join(ROOT, "docs", "content", "briefs", "CHAPTER-CARDS-S6-S12.md");
const DIFFICULTY = { L0: "easy", L1: "easy", L2: "medium", L3: "hard", L4: "hard" };
const LANGS = ["c", "cpp", "java", "python", "javascript"];
const SHORT = { py: "python", cpp: "cpp", java: "java", c: "c", js: "javascript" };
const EXT = { python: "py", cpp: "cpp", java: "java", c: "c", javascript: "js" };
const LIMITS = { c: 1000, cpp: 1000, java: 2000, python: 3000, javascript: 2000 };
const TARGET_WORDS = 200;

export class CompactError extends Error {}
const bad = (message) => {
  throw new CompactError(message);
};

// ---------------------------------------------------------------------------------------------------------------
// What the maker adds to the code.

export const JAVA_IN = `// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
`;

/** Helpers a generator may call; only those it names are written into it. `rng` and `A` (its arguments) are always there. */
export const GEN_HELPERS = {
  arr: `def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]
`,
  perm: `def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p
`,
  parents: `def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]
`,
  edges: `def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out
`,
  level_order: `def level_order(n, kind="random", lo=1, hi=100, vals=None):
    # a binary tree of n nodes as its level order, -1 for no child, no -1 at the end
    kids, slots, val = {}, [(0, 0), (0, 1)], (vals or [rng.randint(lo, hi) for _ in range(n)])
    for i in range(1, n):
        if kind == "left":
            j = next(k for k, s in enumerate(slots) if s == (i - 1, 0))
        elif kind == "right":
            j = next(k for k, s in enumerate(slots) if s == (i - 1, 1))
        elif kind == "complete":
            j = 0
        else:
            j = rng.randrange(len(slots))
        kids[slots.pop(j)] = i
        slots += [(i, 0), (i, 1)]
    out, queue = [], [0] if n else []
    for u in queue:
        out.append(-1 if u is None else val[u])
        if u is not None:
            queue += [kids.get((u, 0)), kids.get((u, 1))]
    while out and out[-1] == -1:
        out.pop()
    return out
`,
};

const GEN_HEAD = `import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

`;

const VALIDATOR_HEAD = `import sys

DATA = sys.stdin.read().split("\\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


`;

const VALIDATOR_TAIL = `
need(AT == len(DATA), "extra lines at the end")
`;

const lines = (text) => text.replace(/\s+$/, "").split("\n");
const block = (text) => `${text.replace(/^\n+|\s+$/g, "")}\n`;

/** A language's whole program: its usual first lines when the writer left them out, and Java's input class. */
export function whole(lang, code) {
  let out = block(code);
  if (lang === "cpp" && !/#include/.test(out)) out = `#include <bits/stdc++.h>\nusing namespace std;\n\n${out}`;
  if (lang === "c" && !/#include/.test(out)) out = `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\n${out}`;
  if (lang === "java") {
    if (!/^import /m.test(out)) out = `import java.io.*;\nimport java.util.*;\n\n${out}`;
    if (!/^class In\b/m.test(out)) out = `${out}\n${JAVA_IN}`;
  }
  if (lang === "python" && /\bsys\./.test(out) && !/^import .*\bsys\b/m.test(out)) out = `import sys\n${/^(import|from) /.test(out) ? "" : "\n\n"}${out}`;
  return out;
}

const COMMENT = { python: "#", cpp: "//", java: "//", c: "//", javascript: "//" };

/**
 * A reference and its starter from one marked program. A line `#> stub` (`//> stub` in the other languages) opens a
 * part the learner writes and `#<` (`//<`) closes it: the reference keeps the part and loses the marks; the starter
 * keeps the stub in its place (` ~ ` in the stub starts a new line; an empty stub leaves nothing).
 */
export function split(lang, code, where) {
  const mark = COMMENT[lang];
  const reference = [];
  const starter = [];
  let open = false;
  let parts = 0;
  for (const text of lines(code)) {
    const start = new RegExp(`^(\\s*)${mark}>\\s?(.*)$`).exec(text);
    if (start !== null) {
      if (open) bad(`${where}: "${mark}>" inside an open part`);
      open = true;
      parts++;
      for (const stub of start[2].split(" ~ ")) if (stub.trim() !== "") starter.push(start[1] + stub.trimEnd());
      continue;
    }
    if (new RegExp(`^\\s*${mark}<\\s*$`).test(text)) {
      if (!open) bad(`${where}: "${mark}<" with no open part`);
      open = false;
      continue;
    }
    reference.push(text);
    if (!open) starter.push(text);
  }
  if (open) bad(`${where}: "${mark}>" is never closed by "${mark}<"`);
  if (parts === 0) bad(`${where}: mark what the learner writes with "${mark}> <stub>" and "${mark}<" (the function's body, and main's)`);
  return { reference: reference.join("\n"), starter: starter.join("\n").replace(/\n{3,}/g, "\n\n\n") };
}

// ---------------------------------------------------------------------------------------------------------------
// Reading the compact file.

/** `=== name words...` starts a part; a part named twice is a list. */
export function parse(text) {
  const parts = [];
  for (const row of text.replace(/\r/g, "").split("\n")) {
    const head = /^=== (.+?)\s*$/.exec(row);
    if (head !== null) parts.push({ head: head[1].split(/\s+/), body: [] });
    else if (parts.length > 0) parts.at(-1).body.push(row);
    else if (row.trim() !== "") bad(`text before the first "=== part" line: ${row.slice(0, 60)}`);
  }
  return parts.map((p) => ({ name: p.head[0], words: p.head.slice(1), body: p.body.join("\n").replace(/^\n+|\s+$/g, "") }));
}

const keyed = (body, where) => {
  const out = {};
  let last = null;
  for (const row of lines(body)) {
    const m = /^([a-z_]+): ?(.*)$/.exec(row);
    if (m !== null) {
      last = m[1];
      out[last] = out[last] === undefined ? m[2] : `${out[last]}\n${m[2]}`;
    } else if (last !== null) out[last] += `\n${row}`;
    else if (row.trim() !== "") bad(`${where}: "${row.slice(0, 50)}" is not "key: value"`);
  }
  for (const k of Object.keys(out)) out[k] = out[k].trim();
  return out;
};
const bullets = (body) =>
  lines(body)
    .reduce((all, row) => {
      if (/^- /.test(row)) all.push(row.slice(2));
      else if (all.length > 0 && row.trim() !== "") all[all.length - 1] += ` ${row.trim()}`;
      return all;
    }, [])
    .map((x) => x.trim());
const list = (text) => (text ?? "").split(",").map((x) => x.trim()).filter(Boolean);
const number = (text, where) => (/^-?\d+$/.test(text) ? Number(text) : /^-?\d+(\.\d+)?e\d+$/i.test(text) ? Number(text) : bad(`${where}: ${text} is not a number (write 100000 or 1e5)`));

const EDITORIAL = {
  en: { h: ["Problem", "Understand The Problem", "Coming Up With The Solution", "Writing The Solution", "Testing / Reflection"], why: "**Why this example?**", write: (fn) => (/^[A-Z]/.test(fn) ? `Make one \`${fn}\`, run the operations of the input on it in order, and print each answer.` : `Read the input, call \`${fn}\`, and print what it returns.`), cost: (t, s) => `The time complexity is ${t} and the extra space is ${s}.`, slow: "Common mistake:", read: "The input is already read for you. Write the rest in place of the comment.", unread: "Read the input, work out the answer, and print it." },
  hg: { h: ["Samasya", "Samasya samjho", "Hal tak pahuncho", "Code likho", "Jaancho aur seekho"], why: "**Kyun ye example?**", write: (fn) => (/^[A-Z]/.test(fn) ? `Ek \`${fn}\` banao, input ke operations kram se us par chalao, aur har jawab print karo.` : `Input padho, \`${fn}\` ko call karo, aur jo wo lautaye use print karo.`), cost: (t, s) => `Time complexity ${t} hai aur extra space ${s} hai.`, slow: "Aam galti:", read: "Input pehle se padha hua hai. Baaki program comment ki jagah likho.", unread: "Input padho, jawab nikalo, aur print karo." },
};

function editorial(lang, e, { fn, starter, sample, cost, visual }) {
  // A program with no function of its own (stage S0 and the like): there is nothing to call.
  const plain = fn === "main" || fn === "print" ? (/\binput\(|sys\.stdin/.test(starter) ? "read" : "unread") : null;
  const w = EDITORIAL[lang];
  const need = (k) => e[k] ?? bad(`editorial.${lang}: no "${k}:"`);
  const inn = lines(sample.input);
  const out = lines(sample.expected);
  const wide = Math.max(5, ...inn.map((x) => x.length)) + 3;
  const table = [`${"Input".padEnd(wide)}Output`, ...Array.from({ length: Math.max(inn.length, out.length) }, (_, i) => `${(inn[i] ?? "").padEnd(wide)}${out[i] ?? ""}`.trimEnd())].join("\n");
  return `## ${w.h[0]}

**${need("task")}**

\`\`\`text
${table}
\`\`\`

${need("sample")}

## ${w.h[1]}

${need("points")}

> **Note:** ${need("note")}

## ${w.h[2]}

### Example 1: ${need("example")}

${need("walk")}

${w.why} ${need("why")}

### Brute force

${need("brute")}

### Optimal

${need("optimal")}

## ${w.h[3]}

${(plain === null ? w.write(fn) : w[plain])}

[[code-tabs]]

## ${w.h[4]}

[[visual:${visual}]]

${w.cost(cost.time, cost.space)}

${w.slow} ${need("mistake")}

**${need("last")}**
`;
}

/** Replace blocks `<<<` old `===` new `>>>` in a program: the wrong solutions that differ from a right one by a line. */
export function patched(source, body, where) {
  let out = source;
  const found = [...body.matchAll(/^<<<\n([\s\S]*?)\n---\n([\s\S]*?)\n?>>>$/gm)];
  if (found.length === 0) bad(`${where}: no "<<< / --- / >>>" block and no program`);
  for (const [, old, next] of found) {
    const at = out.split(old).length - 1;
    if (at !== 1) bad(`${where}: the text to replace is in the program ${at} times, it must be there once: ${old.trim().slice(0, 60)}`);
    out = out.replace(old, () => next);
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// The cards.

/** The chapter's card from CHAPTER-CARDS-S6-S12.md as its fields. */
export function card(chapter, text = readFileSync(CARDS, "utf8")) {
  const at = text.indexOf(`#### \`${chapter}\``);
  if (at < 0) bad(`no chapter ${chapter} in ${basename(CARDS)}`);
  const body = /```text\n([\s\S]*?)\n```/.exec(text.slice(at))[1];
  const field = (name) => new RegExp(`^${name}[^:]*: ?(.*)$`, "m").exec(body)?.[1] ?? null;
  const problems = Number(/^(\d+)/.exec(field("problems") ?? "0")?.[1] ?? 0);
  return { chapter, body, stage: /· (S\d+) ·/.exec(body)[1], module: field("placement.module"), base: Number(/(\d+)/.exec(field("position base") ?? "0")[1]), problems };
}

const readCurriculum = (name) => JSON.parse(readFileSync(join(ROOT, "docs", "content", "curriculum", name), "utf8"));

/** The place of a stage's reserved problems, `checkpoints-s6`: its slots, the first try's of every test and then the retakes'. */
export function pool(name, data = readCurriculum("checkpoints.json")) {
  const stage = /^checkpoints-(s\d+)$/.exec(name)?.[1].toUpperCase();
  if (stage === undefined) return null;
  const tests = data.stages[stage] ?? bad(`no timed tests for ${stage} in checkpoints.json`);
  const slots = Array.from({ length: data.sets }, (_, set) => tests.flatMap((test) => test.slots.map((slot) => ({ ...slot, set, test: test.id })))).flat();
  return { chapter: "checkpoints", stage, reserved: true, tests, slots, sets: data.sets };
}

/** What a writer of a stage's reserved problems needs: each slot, and what the stage teaches with problems to name in `related`. */
export function poolCard(name) {
  const p = pool(name);
  const level = readCurriculum("dsa-cp.json").levels.find((l) => l.id === p.stage);
  const taught = level.modules.flatMap((m) =>
    m.chapters.map((c) => {
      const dir = join(ROOT, "content", "launch", p.stage, c.slug, "problems");
      const slugs = existsSync(dir) ? readdirSync(dir).sort() : [];
      return `  ${c.slug}: ${slugs.slice(0, 6).join(", ")}`;
    }),
  );
  const rows = p.slots.map((s, i) => {
    const t = p.tests.find((x) => x.id === s.test);
    return `  n ${i + 1}: ${s.level}, rating ${s.rating} · ${t.title}${s.set > 0 ? " (retake)" : ""} · ${s.note}`;
  });
  return [`RESERVED PROBLEMS of stage ${p.stage}: ${p.slots.length}, for its timed tests. Never seen before the test.`, "slots:", ...rows, "chapters of the stage, with some of their problems (for `related`):", ...taught].join("\n");
}

/** The stage's tests as its manifest keeps them; `slugs` has the slug at each slot's number. */
export function checkpointsOf(name, slugs) {
  const p = pool(name);
  const missing = p.slots.map((_, i) => i + 1).filter((n) => !slugs.has(n));
  if (missing.length > 0) bad(`${name}: no problem at n ${missing.join(", ")}`);
  const sets = (id) => Array.from({ length: p.sets }, (_, set) => p.slots.flatMap((s, i) => (s.test === id && s.set === set ? [slugs.get(i + 1)] : [])));
  return p.tests.map((t) => ({ id: t.id, title: t.title, title_hg: t.title_hg, minutes: t.minutes, pass_percent: t.pass_percent, sets: sets(t.id) }));
}

/** What a writer of problems needs of the card: no lesson, no quiz, no folders. */
export function shortCard(chapter) {
  if (pool(chapter) !== null) return poolCard(chapter);
  const c = card(chapter);
  const drop = /^(lesson\b|lesson:|lesson sections|\s*\d+\. |previous stage|languages:|folder:|author:|CHAPTER CARD|starters)/;
  return c.body
    .split("\n")
    .filter((row) => !drop.test(row))
    .join("\n");
}

// ---------------------------------------------------------------------------------------------------------------
// Making the item.

function runPython(source, input, where) {
  const r = spawnSync("python3", ["-c", source], { input, encoding: "utf8", timeout: 10_000 });
  if (r.status !== 0) bad(`${where}: the Python reference failed: ${(r.stderr || String(r.error ?? "")).trim().split("\n").slice(-2).join(" ")}`);
  return r.stdout.replace(/\s+$/, "") + "\n";
}

const LAYERS = ["array", "stack", "queue", "map", "grid", "tree", "graph", "list"];

/**
 * The dry run on sample 1 (F2-dryrun.md §3.2): `watch:` names, `vars:` names shown as chips, a line for each layer
 * (`array: minute | minute of each house | {"index_base": 1}`), a line for each step
 * (`step: visit | minute @ house | English caption | Hinglish caption`), and `end`, `alt` in both languages.
 */
function dryRun(body, id) {
  const steps = [];
  const view = [];
  const rest = [];
  for (const row of lines(body)) {
    const step = /^step: (.*)$/.exec(row);
    const layer = new RegExp(`^(${LAYERS.join("|")}): (.*)$`).exec(row);
    if (step !== null) {
      const [name, focus, en, hg] = step[1].split(" | ").map((x) => x.trim());
      const at = /^(\S+) @ (.+)$/.exec(focus ?? "");
      if (!name || !hg || at === null) bad(`dry: "step: <marker> | <layer> @ <where> | <English> | <Hinglish>", not "${row.slice(0, 80)}"`);
      steps.push({ name, focus: { layer: at[1], at: at[2] }, en, hg });
    } else if (layer !== null) {
      const [value, label, more] = layer[2].split(" | ").map((x) => x.trim());
      let extra = {};
      if (more !== undefined) {
        try {
          extra = JSON.parse(more);
        } catch {
          bad(`dry: ${layer[1]}: "${more}" is not JSON`);
        }
      }
      view.push({ id: /^[a-z][a-z0-9_]*$/i.test(value) ? value : `${layer[1]}${view.length + 1}`, layer: layer[1], ...(label ? { label } : {}), value, ...extra });
    } else rest.push(row);
  }
  const d = keyed(rest.join("\n"), "dry");
  for (const k of ["watch", "vars", "end_en", "end_hg", "alt_en", "alt_hg"]) if (!d[k]) bad(`dry: no "${k}:"`);
  if (steps.length === 0) bad("dry: no step");
  view.push({ id: "vars", layer: "vars", names: list(d.vars) }, { id: "out", layer: "output" });
  const data = {
    schema: "parikshaa.visual/trace@1",
    input: { test: "samples-1" },
    watch: list(d.watch),
    steps: Object.fromEntries(steps.map((x) => [x.name, { caption: x.en, focus: x.focus }])),
    end: { caption: d.end_en },
    view,
    frames: { min: 3, max: 12, sample: "spread" },
    code_sync: ["cpp", "java", "python"],
  };
  return {
    id,
    en: { id, kind: "dry-run", alt: d.alt_en, data },
    hg: { id, alt: d.alt_hg, data: { steps: Object.fromEntries(steps.map((x) => [x.name, { caption: x.hg }])), end: { caption: d.end_hg } } },
  };
}

/** `exact` (the default), `tokens`, `unordered`, or a number: how far an answer with decimals may be off. */
const checkerOf = (kind = "exact") => (["exact", "tokens", "unordered"].includes(kind) ? { kind } : Number(kind) > 0 ? { kind: "numbers", tolerance: Number(kind) } : bad(`meta: checker ${kind}`));

/** The item's files, by path inside its folder. `place` is its chapter's stage, module and base. */
export function make(text, place, { runSamples = true } = {}) {
  const parts = parse(text);
  const one = (name, optional = false) => {
    const found = parts.filter((p) => p.name === name);
    if (found.length > 1) bad(`"=== ${name}" is there ${found.length} times`);
    if (found.length === 0 && !optional) bad(`no "=== ${name}" part`);
    return found[0]?.body ?? null;
  };
  const known = new Set(["meta", "statement.en", "statement.hg", "input.en", "input.hg", "output.en", "output.hg", "constraints", "constraints.hg", "vars", "rules.en", "rules.hg", "hints.en", "hints.hg", "brute", "optimal", "card.en", "card.hg", "editorial.en", "editorial.hg", "py", "cpp", "java", "c", "js", "wrong", "gen", "valid", "dry", "sample", "tests", "args"]);
  for (const p of parts) if (!known.has(p.name)) bad(`"=== ${p.name}" is not a part of the format`);

  const meta = keyed(one("meta"), "meta");
  for (const k of ["n", "slug", "title", "title_hg", "level", "topics", "patterns", "fn", "related", "origin"]) if (!meta[k]) bad(`meta: no "${k}:"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.slug)) bad(`meta: slug ${meta.slug}`);
  if (DIFFICULTY[meta.level] === undefined) bad(`meta: level ${meta.level}`);
  const n = number(meta.n, "meta n");
  if (place.reserved) {
    const slot = place.slots[n - 1] ?? bad(`meta: n ${meta.n} is not a slot (1 to ${place.slots.length})`);
    if (slot.level !== meta.level) bad(`meta: slot ${n} asks for ${slot.level}, not ${meta.level}`);
  }
  const files = {};
  const solutions = [];
  const programs = {};
  const starters = {};
  for (const [short, lang] of Object.entries(SHORT)) {
    const { reference, starter } = split(lang, one(short), short);
    programs[lang] = whole(lang, reference);
    files[`solutions/reference.${EXT[lang]}`] = programs[lang];
    files[`starters/starter.${EXT[lang]}`] = whole(lang, starter);
    starters[lang] = { $file: `starters/starter.${EXT[lang]}` };
  }
  for (const lang of ["python", "cpp", "java", "c", "javascript"]) solutions.push({ role: "reference", lang, src: { $file: `solutions/reference.${EXT[lang]}` } });

  const approach = (name) => {
    const a = keyed(one(name), name);
    for (const k of ["time", "space", "en", "hg"]) if (!a[k]) bad(`${name}: no "${k}:"`);
    return a;
  };
  const brute = approach("brute");
  const optimal = approach("optimal");
  if (!brute.code) bad('brute: no "code:" (the whole Python program, on the lines after it)');
  files["solutions/brute.py"] = whole("python", brute.code);
  solutions.push({ role: "brute", lang: "python", src: { $file: "solutions/brute.py" } });
  for (const p of parts.filter((x) => x.name === "wrong")) {
    const [name, short, expect] = p.words;
    const lang = SHORT[short];
    if (!name || lang === undefined || !["WA", "TLE", "RE", "MLE", "FAIL"].includes(expect)) bad(`"=== wrong ${p.words.join(" ")}" must be "=== wrong <name> <py|cpp|java|c|js> <WA|TLE|RE|MLE|FAIL>"`);
    const m = /^why: (.*)\n?([\s\S]*)$/.exec(p.body) ?? bad(`wrong ${name}: the first line must be "why: ..."`);
    const from = /^from: brute\s*\n?/.exec(m[2]);
    const rest = from === null ? m[2] : m[2].slice(from[0].length);
    const base = from === null ? programs[lang] : files["solutions/brute.py"];
    const src = from !== null && rest.trim() === "" ? base : /^<<<$/m.test(rest) ? patched(base, rest.trim(), `wrong ${name}`) : rest.trim() === "" ? bad(`wrong ${name}: no program`) : whole(lang, rest);
    const file = `solutions/wrong-${name}.${EXT[lang]}`;
    files[file] = src;
    solutions.push({ role: "wrong", lang, src: { $file: file }, expect, why: m[1].trim() });
  }

  const gen = one("gen");
  const helpers = Object.entries(GEN_HELPERS).filter(([name]) => new RegExp(`\\b${name}\\(`).test(gen) && !new RegExp(`^def ${name}\\(`, "m").test(gen)).map(([, src]) => src);
  files["gen.py"] = `${GEN_HEAD}${helpers.map((h) => `\n${h}\n`).join("")}${helpers.length > 0 ? "\n" : ""}${block(gen)}`;
  files["validator.py"] = `${VALIDATOR_HEAD}${block(one("valid"))}${VALIDATOR_TAIL}`;

  // Tests: samples, then the literal groups, then the generated ones.
  const samples = parts
    .filter((p) => p.name === "sample")
    .map((p, i) => {
      const m = /^([\s\S]*?)\n-> ?\n([\s\S]*?)\nen: ([\s\S]*?)\nhg: ([\s\S]*)$/.exec(`${p.body}`) ?? bad(`sample ${i + 1}: write the input, a line "->", the output, then "en: ..." and "hg: ..."`);
      const input = `${m[1].replace(/\s+$/, "")}\n`;
      const expected = `${m[2].replace(/\s+$/, "")}\n`;
      if (runSamples) {
        const said = runPython(programs.python, input, `sample ${i + 1}`);
        if (said !== expected) bad(`sample ${i + 1}: the Python reference prints ${JSON.stringify(said.slice(0, 200))}, you wrote ${JSON.stringify(expected.slice(0, 200))}: one of them is wrong`);
      }
      return { input, expected, en: m[3].trim(), hg: m[4].trim() };
    });
  if (samples.length < 2) bad(`${samples.length} "=== sample" parts, need 2`);
  const plan = [{ group: "samples", hidden: false, tests: samples.map((s) => ({ input: s.input, expected: s.expected, explanation: s.en })) }];
  for (const p of parts.filter((x) => x.name === "tests")) {
    const tests = p.body.split(/^---$/m).map((t) => {
      const m = /^\s*# (.*)\n([\s\S]*)$/.exec(t) ?? bad(`tests ${p.words[0]}: each test starts with "# what it is for"`);
      return { input: `${m[2].replace(/\s+$/, "")}\n`, note: m[1].trim() };
    });
    plan.push({ group: p.words[0], hidden: true, tests });
  }
  for (const p of parts.filter((x) => x.name === "args")) {
    plan.push({ group: p.words[0], hidden: true, ...(p.words[1] === "nobrute" ? { brute: false } : {}), gen: "gen", args: lines(p.body).map((row) => row.trim().split(/\s+/).map((x) => (/^-?\d+$/.test(x) ? Number(x) : x))) });
  }

  const vars = lines(one("vars")).map((row) => {
    const m = /^(\S+) (int|int64|float|string|char|bool)(?: (\S+) (\S+))?(?: # (.*))?$/.exec(row.trim()) ?? bad(`vars: "${row}" is not "name type min max # note"`);
    return { name: m[1], type: m[2], ...(m[3] ? { min: number(m[3], "vars"), max: number(m[4], "vars") } : {}), ...(m[5] ? { note: m[5] } : {}) };
  });
  const rules = { en: keyed(one("rules.en"), "rules.en"), hg: keyed(one("rules.hg"), "rules.hg") };
  const hints = { en: bullets(one("hints.en")), hg: bullets(one("hints.hg")) };
  if (hints.en.length !== 3 || hints.hg.length !== 3) bad(`hints: ${hints.en.length} in English and ${hints.hg.length} in Hinglish, need 3 and 3`);
  const revision = (lang) => {
    const c = keyed(one(`card.${lang}`), `card.${lang}`);
    if (!c.front || !c.back) bad(`card.${lang}: needs "front:" and "back:"`);
    return { front: c.front, back: c.back };
  };
  const visual = dryRun(one("dry"), `${meta.slug.slice(0, 30).replace(/-+$/, "")}-run`);
  const cost = { time: optimal.time, space: optimal.space };
  files["statement.md"] = block(one("statement.en"));
  files["statement.hg.md"] = block(one("statement.hg"));
  files["editorial.md"] = editorial("en", keyed(one("editorial.en"), "editorial.en"), { fn: meta.fn, starter: files["starters/starter.py"], sample: samples[0], cost, visual: visual.id });
  files["editorial.hg.md"] = editorial("hg", keyed(one("editorial.hg"), "editorial.hg"), { fn: meta.fn, starter: files["starters/starter.py"], sample: samples[0], cost, visual: visual.id });

  const times = Object.fromEntries(LANGS.map((l) => [l, Math.min(10_000, Math.round(LIMITS[l] * Number(meta.time ?? 1)))]));
  const constraints = one("constraints");
  const item = {
    schema: "parikshaa.content/dsa-problem@1",
    slug: meta.slug,
    version: 1,
    title: meta.title,
    tier: "public",
    text_language: "en",
    difficulty: DIFFICULTY[meta.level],
    level: meta.level,
    ...(meta.rating ? { rating: number(meta.rating, "meta rating") } : {}),
    tags: { topics: list(meta.topics), patterns: list(meta.patterns), ...(meta.extra ? { extra: list(meta.extra) } : {}) },
    authoring: { author: "Parikshaa content team", generated_with: "ai+human", originality: meta.origin, review: { state: "self-checked" } },
    ...(place.reserved ? { reserved: true } : { placement: [{ track: "dsa-cp", module: place.module, position: place.base + n }] }),
    statement: { $file: "statement.md" },
    input_format: one("input.en"),
    output_format: one("output.en"),
    constraints,
    constraints_structured: vars,
    statement_rules: rules.en,
    languages: LANGS,
    starters,
    solutions,
    generators: [{ name: "gen", lang: "python", src: { $file: "gen.py" } }],
    validator: { lang: "python", src: { $file: "validator.py" } },
    test_plan: plan,
    checker: checkerOf(meta.checker),
    limits: { time_ms: times, memory_mb: Number(meta.memory ?? 256) },
    hints: hints.en,
    approaches: [
      { name: "brute", time: brute.time, space: brute.space, summary: brute.en },
      { name: "optimal", time: optimal.time, space: optimal.space, summary: optimal.en },
    ],
    editorial: { $file: "editorial.md" },
    editorial_length: { form: "standard", target_words: TARGET_WORDS },
    visuals: [visual.en],
    revision_card: revision("en"),
    related: list(meta.related),
    translations: {
      "hi-Latn": {
        title: meta.title_hg,
        statement: { $file: "statement.hg.md" },
        input_format: one("input.hg"),
        output_format: one("output.hg"),
        constraints: one("constraints.hg", true) ?? constraints,
        statement_rules: rules.hg,
        hints: hints.hg,
        approaches: [
          { name: "brute", summary: brute.hg },
          { name: "optimal", summary: optimal.hg },
        ],
        editorial: { $file: "editorial.hg.md" },
        test_plan: [{ group: "samples", tests: samples.map((s) => ({ explanation: s.hg })) }],
        visuals: [visual.hg],
        revision_card: revision("hg"),
      },
    },
  };
  files["item.json"] = `${JSON.stringify(item, null, 2)}\n`;
  return { slug: meta.slug, files };
}

// ---------------------------------------------------------------------------------------------------------------
// The manifest of a stage.

export function manifest(stage, curriculum = JSON.parse(readFileSync(join(ROOT, "docs", "content", "curriculum", "dsa-cp.json"), "utf8")), s5 = JSON.parse(readFileSync(join(ROOT, "content", "launch", "S5", "manifest.json"), "utf8"))) {
  const level = curriculum.levels.find((l) => l.id === stage) ?? bad(`no stage ${stage}`);
  const track = s5.manifest.tracks[0];
  const english = level.modules.map((m) => card(m.chapters[0].slug).module);
  return {
    ...s5,
    manifest: {
      ...s5.manifest,
      bundle_id: `dsa-cp-${stage.toLowerCase()}`,
      title: `DSA + CP, stage ${stage}: ${english.join(", ")}`,
      created_on: "2026-12-25",
      generated_with: "Written by an AI coding assistant in the compact form (docs/content/COMPACT-PROBLEM.md), checked with scripts/content-validate.mjs on the runner; for the owner's review.",
      originality: { statement: "Every item is our own: stories, statements, numbers, tests, solutions and editorials were written for Parikshaa. Classic ideas are used, never another site's or book's text or tests.", checks: ["scripts/content-validate.mjs (schema, languages, runner, duplicate check)", "node packages/api/dist/content-visuals-cli.js (every dry run built)", "read through by the writer"] },
      tracks: [{ ...track, modules: english, translations: { "hi-Latn": { ...track.translations["hi-Latn"], modules: level.modules.map((m) => m.title) } } }],
    },
  };
}

// ---------------------------------------------------------------------------------------------------------------

function sources(path) {
  if (!existsSync(path)) bad(`${path} is not there`);
  if (!statSync(path).isDirectory()) return [path];
  return readdirSync(path)
    .sort()
    .flatMap((f) => (statSync(join(path, f)).isDirectory() ? sources(join(path, f)) : f.endsWith(".txt") ? [join(path, f)] : []));
}

function main(argv) {
  const [command, ...rest] = argv;
  if (command === "card") return void console.log(shortCard(rest[0]));
  if (command === "manifest") {
    const file = join(ROOT, "content", "launch", rest[0], "manifest.json");
    mkdirSync(dirname(file), { recursive: true });
    try {
      writeFileSync(file, `${JSON.stringify(manifest(rest[0]), null, 2)}\n`, { flag: "wx" });
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
      return void console.log(`${file} is there already`);
    }
    return void console.log(`wrote ${file}`);
  }
  if (command === "checkpoints") {
    const name = `checkpoints-${rest[0].toLowerCase()}`;
    const slugs = new Map();
    for (const f of sources(resolve(rest[1]))) {
      const meta = keyed(parse(readFileSync(f, "utf8")).find((p) => p.name === "meta")?.body ?? bad(`${f}: no "=== meta" part`), "meta");
      if (slugs.has(Number(meta.n))) bad(`${f}: n ${meta.n} is ${slugs.get(Number(meta.n))} already`);
      slugs.set(Number(meta.n), meta.slug);
    }
    const tests = checkpointsOf(name, slugs);
    const file = join(ROOT, "content", "launch", rest[0], "manifest.json");
    const whole = JSON.parse(readFileSync(file, "utf8"));
    const track = whole.manifest.tracks[0];
    track.checkpoints = tests.map(({ title_hg: _, ...t }) => ({ id: t.id, title: t.title, after_module: track.modules.at(-1), minutes: t.minutes, pass_percent: t.pass_percent, sets: t.sets }));
    track.translations["hi-Latn"].checkpoints = tests.map((t) => ({ id: t.id, title: t.title_hg }));
    writeFileSync(file, `${JSON.stringify(whole, null, 2)}\n`);
    return void console.log(`${file}: ${tests.length} timed tests`);
  }
  if (command !== "build") throw new CompactError("usage: content-compact.mjs build <file|folder>... | card <chapter> | manifest <stage> | checkpoints <stage> <folder>");
  const outAt = rest.indexOf("--out");
  const out = outAt < 0 ? join(ROOT, "content", "launch") : resolve(rest[outAt + 1]);
  const paths = rest.filter((a, i) => !a.startsWith("--") && !(outAt >= 0 && i === outAt + 1));
  let failed = 0;
  const built = [];
  for (const file of paths.flatMap((p) => sources(resolve(p)))) {
    try {
      const place = pool(basename(dirname(file))) ?? card(basename(dirname(file)));
      const { slug, files } = make(readFileSync(file, "utf8"), place, { runSamples: !rest.includes("--no-sample-run") });
      const folder = join(out, place.stage, place.chapter, "problems", slug);
      rmSync(folder, { recursive: true, force: true });
      for (const [name, text] of Object.entries(files)) {
        mkdirSync(dirname(join(folder, name)), { recursive: true });
        writeFileSync(join(folder, name), text);
      }
      built.push(join(folder, "item.json"));
    } catch (e) {
      if (!(e instanceof CompactError)) throw e;
      failed++;
      console.log(`FAIL ${file}: ${e.message}`);
    }
  }
  for (const f of built) console.log(f);
  if (failed > 0) process.exitCode = 1;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv.slice(2));
  } catch (e) {
    if (!(e instanceof CompactError)) throw e;
    console.error(e.message);
    process.exitCode = 2;
  }
}
