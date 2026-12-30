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
 *   node scripts/content-compact.mjs slots <folder>                 docs/content/curriculum/slots/<pool>-<from>-<to>.json:
 *                                                                   which problem of the folder is at which slot
 *   node scripts/content-compact.mjs checkpoints <stage> [folder]   the stage's timed tests and contests into its
 *                                                                   manifest, from the files of `slots` (or a folder)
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
import { toleranceFor } from "./content-tolerance.mjs";
import { readWords, withWords } from "./scene-words.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CARDS = join(ROOT, "docs", "content", "briefs", "CHAPTER-CARDS-S6-S12.md");
const SLOTS = join(ROOT, "docs", "content", "curriculum", "slots");
const DIFFICULTY = { L0: "easy", L1: "easy", L2: "medium", L3: "hard", L4: "hard" };
const LANGS = ["c", "cpp", "java", "python", "javascript"];
const SHORT = { py: "python", cpp: "cpp", java: "java", c: "c", js: "javascript", sh: "bash" };
const EXT = { python: "py", cpp: "cpp", java: "java", c: "c", javascript: "js", bash: "sh" };
const LIMITS = { c: 1000, cpp: 1000, java: 2000, python: 3000, javascript: 2000, bash: 3000 };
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
  if (lang === "bash" && !/^#!/.test(out)) out = `#!/bin/bash\n${out}`;
  if (lang === "python" && /\bsys\./.test(out) && !/^import .*\bsys\b/m.test(out)) out = `import sys\n${/^(import|from) /.test(out) ? "" : "\n\n"}${out}`;
  return out;
}

const COMMENT = { python: "#", cpp: "//", java: "//", c: "//", javascript: "//", bash: "#" };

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
      // An empty line between two classes of a stub stays: the starter is read by a learner.
      if (start[2].trim() !== "") for (const stub of start[2].split(" ~ ")) starter.push(stub.trim() === "" ? "" : start[1] + stub.trimEnd());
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

/**
 * An LLD starter is code to read: an empty line between two methods, two (Python) or one between two classes, where
 * the writer's one-line stub left them out. Only empty lines are added.
 */
export function airy(lang, code) {
  const rows = code.split("\n");
  const out = [];
  const indent = (row) => /^ */.exec(row)[0].length;
  for (const row of rows) {
    const last = out.at(-1);
    if (last !== undefined && last.trim() !== "" && row.trim() !== "") {
      const deeper = indent(last) > indent(row);
      if (lang === "python") {
        const opens = /^ *(async def|def|class|@)/.test(row) && !/^ *@/.test(last) && indent(last) >= indent(row) && !/^ *#/.test(last);
        if (opens) out.push(...(indent(row) === 0 ? ["", ""] : [""]));
      } else if (!deeper && indent(last) === indent(row) && indent(row) <= 4 && /^\s*\}[;)]*$/.test(last) && !/^\s*(\}|else\b|catch\b|finally\b|while\b|public:|private:|protected:)/.test(row)) out.push("");
    }
    out.push(row);
  }
  return out.join("\n");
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
const LANGUAGE_TRACKS = "language-tracks.json";

const number = (text, where) => (/^-?\d+$/.test(text) ? Number(text) : /^-?\d+(\.\d+)?e\d+$/i.test(text) ? Number(text) : bad(`${where}: ${text} is not a number (write 100000 or 1e5)`));

const EDITORIAL = {
  en: { h: ["Problem", "Understand The Problem", "Coming Up With The Solution", "Writing The Solution", "Testing / Reflection"], why: "**Why this example?**", write: (fn) => (/^[A-Z]/.test(fn) ? `Make one \`${fn}\`, run the operations of the input on it in order, and print each answer.` : `Read the input, call \`${fn}\`, and print what it returns.`), cost: (t, s) => `The time complexity is ${t} and the extra space is ${s}.`, slow: "Common mistake:", read: "The input is already read for you. Write the rest in place of the comment.", unread: "Read the input, work out the answer, and print it." },
  hg: { h: ["Samasya", "Samasya samjho", "Hal tak pahuncho", "Code likho", "Jaancho aur seekho"], why: "**Kyun ye example?**", write: (fn) => (/^[A-Z]/.test(fn) ? `Ek \`${fn}\` banao, input ke operations kram se us par chalao, aur har jawab print karo.` : `Input padho, \`${fn}\` ko call karo, aur jo wo lautaye use print karo.`), cost: (t, s) => `Time complexity ${t} hai aur extra space ${s} hai.`, slow: "Aam galti:", read: "Input pehle se padha hua hai. Baaki program comment ki jagah likho.", unread: "Input padho, jawab nikalo, aur print karo." },
};

function editorial(lang, e, { fn, starter, sample, cost, visual, classes }) {
  // A program with no function of its own (stage S0 and the like): there is nothing to call.
  const plain = fn === "main" || fn === "print" ? (/\binput\(|sys\.stdin|\bcin\b|\bscanf\(|\bin\.next|\bfgets\(|\bgetline\(/.test(starter) ? "read" : "unread") : null;
  const w = EDITORIAL[lang];
  const need = (k) => e[k] ?? bad(`editorial.${lang}: no "${k}:"`);
  const inn = lines(sample.input);
  const out = lines(sample.expected);
  const wide = Math.max(5, ...inn.map((x) => x.length)) + 3;
  // Records as JSON are wide: the output stands under its input, not past the edge beside it.
  const table = wide > 80 ? `Input\n${inn.join("\n")}\n\nOutput\n${out.join("\n")}` : [`${"Input".padEnd(wide)}Output`, ...Array.from({ length: Math.max(inn.length, out.length) }, (_, i) => `${(inn[i] ?? "").padEnd(wide)}${out[i] ?? ""}`.trimEnd())].join("\n");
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
${classes == null ? "" : `\n\`\`\`text\n${classes}\n\`\`\`\n`}
## ${w.h[3]}

${(plain === null ? w.write(fn) : w[plain])}

[[code-tabs]]

## ${w.h[4]}

${visual === undefined ? "" : `[[visual:${visual}]]\n\n`}${w.cost(cost.time, cost.space)}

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
  const stage = /· (S\d+) ·/.exec(body)[1];
  return { chapter, body, stage, hard: isHard(stage), module: field("placement.module"), base: Number(/(\d+)/.exec(field("position base") ?? "0")[1]), problems };
}

/**
 * A chapter of a language track (docs/content/curriculum/language-tracks.json): its problems are in the track's one
 * language, beside a Python program that makes the expected outputs, and have no dry run.
 */
export function languageChapter(name, data = readCurriculum(LANGUAGE_TRACKS)) {
  for (const track of data.tracks)
    for (const module of track.modules)
      for (const [at, c] of (module.chapters ?? []).entries())
        if (c.slug === name) return { chapter: name, stage: track.folder, track: track.slug, module: module.title, base: at * 100, language: c.language ?? track.language ?? undefined, languages: c.language === undefined ? track.languages : undefined, library: track.library, hard: true, problems: c.problems, levels: c.levels, card: c, of: track };
  return null;
}

/** What a writer of a language chapter needs. */
function languageCard(p) {
  const all = p.of.modules.flatMap((m) => (m.chapters ?? []).map((c) => c.slug));
  return [
    `TRACK ${p.of.title} (${p.language ?? p.languages?.join(", ") ?? "all five languages, as a DSA problem"}) · module "${p.module}" · chapter ${p.chapter}: ${p.card.title}`,
    `problems: ${p.problems} (${Object.entries(p.levels).map(([l, n]) => `${l} ${n}`).join(", ")}), n 1 to ${p.problems}, easiest first`,
    `slugs start with: ${p.of.prefix}`,
    "cover all of:",
    ...p.card.cover.map((x) => `  - ${x}`),
    `chapters of the track before this one: ${all.slice(0, all.indexOf(p.chapter)).join(", ") || "none"}`,
  ].join("\n");
}

const readCurriculum = (name) => JSON.parse(readFileSync(join(ROOT, "docs", "content", "curriculum", name), "utf8"));

/**
 * The place of a stage's reserved problems, `checkpoints-s6` (its timed tests) or `contests-s6` (its practice contests):
 * its slots, the first set's of every test and then the retakes'.
 */
export function pool(name, data = readCurriculum("checkpoints.json")) {
  const company = /^mocks-([a-z0-9-]+)$/.exec(name)?.[1];
  if (company !== undefined) {
    // A company's practice assessments (company-mocks.json): reserved, one set each.
    const c = readCurriculum("company-mocks.json").companies.find((x) => x.slug === company) ?? bad(`no company ${company} in company-mocks.json`);
    const slots = c.tests.flatMap((test) => test.slots.map((slot) => ({ ...slot, set: 0, test: test.id })));
    return { chapter: company, name, kind: "mocks", stage: "COMPANIES", reserved: true, hard: true, tests: c.tests, slots, company: c, sets: Object.fromEntries(c.tests.map((t) => [t.id, 1])) };
  }
  const [, kind, id] = /^(checkpoints|contests)-(s\d+)$/.exec(name) ?? [];
  if (kind === undefined) return null;
  const stage = id.toUpperCase();
  const tests = (kind === "contests" ? data.contests : data.stages)[stage] ?? bad(`no ${kind} for ${stage} in checkpoints.json`);
  const setsOf = (test) => test.sets ?? data.sets;
  const most = Math.max(...tests.map(setsOf));
  const slots = Array.from({ length: most }, (_, set) => tests.filter((test) => set < setsOf(test)).flatMap((test) => test.slots.map((slot) => ({ ...slot, set, test: test.id })))).flat();
  return { chapter: kind, name, kind, stage, reserved: true, hard: kind === "contests" || isHard(stage), tests, slots, sets: Object.fromEntries(tests.map((t) => [t.id, setsOf(t)])) };
}

/** From S9 on (and in every contest) a problem's tests are held to HARD. */
const isHard = (stage) => Number(stage.slice(1)) >= 9;

/** What HARD asks of an item: tests in all, tests of a group, and wrong solutions that the tests must catch. */
export const HARD = {
  L0: { total: 25, random_small: 12, random_large: 3, anti: 2, wrong: 2 },
  L1: { total: 30, random_small: 14, random_large: 3, anti: 3, wrong: 3 },
  L2: { total: 40, random_small: 18, random_large: 5, anti: 5, wrong: 3 },
  L3: { total: 50, random_small: 22, random_large: 6, anti: 6, wrong: 4 },
  L4: { total: 60, random_small: 26, random_large: 6, anti: 8, wrong: 4 },
};

/** NumPy and pandas take most of a second to start, so their problems have fewer tests, each with several cases in it. */
export const LIBRARY = { total: 18, random_small: 5, random_large: 2, anti: 2 };
/** FDE, LLD and HLD Problems (docs/content/SESSION-BRIEF-FDE.md, SESSION-BRIEF-LLD.md, SESSION-BRIEF-HLD.md) are held to the same: each test holds many cases, whole records or a long day of calls. */
const fewTests = (place) => place.library !== undefined || ["fde", "lld", "hld"].includes(place.of?.family);

/** What is missing for HARD, as one line, or null. */
export function tooEasy(level, plan, solutions, language = false, library = false) {
  const want = library ? { ...LIBRARY, wrong: HARD[level].wrong } : HARD[level];
  const count = (name) => plan.filter((g) => name === undefined || g.group === name).reduce((n, g) => n + (g.tests ?? g.args).length, 0);
  const wrong = solutions.filter((x) => x.role === "wrong");
  const short = ["random_small", "random_large", "anti"].filter((g) => count(g) < want[g]).map((g) => `${g} ${count(g)} of ${want[g]}`);
  if (count() < want.total) short.push(`${count()} tests of ${want.total}`);
  if (wrong.length < want.wrong) short.push(`${wrong.length} wrong solutions of ${want.wrong}`);
  if (!language && level !== "L0" && level !== "L1" && !wrong.some((x) => x.expect === "TLE")) short.push("no wrong solution that is too slow (TLE)");
  return short.length === 0 ? null : short.join(", ");
}

/** Every chapter's stage. */
const stageOf = (chapter) => readCurriculum("dsa-cp.json").levels.find((l) => l.modules.some((m) => m.chapters.some((c) => c.slug === chapter)))?.id ?? bad(`chapters: no chapter ${chapter} in the curriculum`);

/**
 * `related: auto` with `chapters: a, b`: up to 4 practice problems of those chapters, the nearest in level first; of a
 * chapter with no problems yet, the ones its card names.
 */
export function relatedOf(chapters, level) {
  const near = (l) => Math.abs(Number(l.slice(1)) - Number(level.slice(1)));
  const each = chapters.map((chapter) => {
    const dir = join(ROOT, "content", "launch", stageOf(chapter), chapter, "problems");
    if (!existsSync(dir)) return [...card(chapter).body.matchAll(/^- ([a-z0-9-]+) \(S\d+, L\d\)/gm)].map((m) => m[1]);
    return readdirSync(dir)
      .sort()
      .map((slug) => ({ slug, level: JSON.parse(readFileSync(join(dir, slug, "item.json"), "utf8")).level }))
      .sort((a, b) => near(a.level) - near(b.level))
      .map((x) => x.slug);
  });
  const out = [];
  for (let i = 0; i < 4 && out.length < 4; i++) for (const slugs of each) if (slugs[i] !== undefined && !out.includes(slugs[i]) && out.length < 4) out.push(slugs[i]);
  return out.length >= 2 ? out : bad(`chapters: ${chapters.join(", ")} give ${out.length} problems for "related", need 2`);
}

/** What a writer of a stage's reserved problems needs: each slot, and what the stage teaches with problems to name in `related`. */
export function poolCard(name) {
  const p = pool(name);
  // A company's mock may test any chapter of the job path.
  const levels = readCurriculum("dsa-cp.json").levels.filter((l) => (p.company === undefined ? l.id === p.stage : ["S4", "S5", "S6", "S7", "S8"].includes(l.id)));
  const taught = levels.flatMap((level) => level.modules.flatMap((m) =>
    m.chapters.map((c) => {
      if (p.company !== undefined) return `  ${c.slug}`;
      const dir = join(ROOT, "content", "launch", p.stage, c.slug, "problems");
      const slugs = existsSync(dir) ? readdirSync(dir).sort() : [];
      return `  ${c.slug}${slugs.length > 0 ? `: ${slugs.slice(0, 6).join(", ")}` : ` (${c.title})`}`;
    }),
  ));
  const rows = p.slots.map((s, i) => {
    const t = p.tests.find((x) => x.id === s.test);
    return `  n ${i + 1}: ${s.level}, rating ${s.rating} · ${t.title}${s.set > 0 ? " (retake)" : ""} · ${s.note}`;
  });
  const what = p.company === undefined ? `RESERVED PROBLEMS of stage ${p.stage}: ${p.slots.length}, for its ${p.kind === "contests" ? "practice contests" : "timed tests"}. Never seen before.` : `RESERVED PROBLEMS for ${p.company.name}-style mocks: ${p.slots.length}. The round, as it is widely described: ${p.company.about}.`;
  return [what, "slots:", ...rows, "chapters of the stage (for `chapters:` and `related:`):", ...taught].join("\n");
}

/** The stage's tests as its manifest keeps them; `slugs` has the slug at each slot's number. */
export function checkpointsOf(name, slugs) {
  const p = pool(name);
  const missing = p.slots.map((_, i) => i + 1).filter((n) => !slugs.has(n));
  if (missing.length > 0) bad(`${name}: no problem at n ${missing.join(", ")}`);
  const sets = (id) => Array.from({ length: p.sets[id] }, (_, set) => p.slots.flatMap((s, i) => (s.test === id && s.set === set ? [slugs.get(i + 1)] : [])));
  return p.tests.map((t) => ({ id: t.id, ...(p.kind === "contests" ? { kind: "contest" } : {}), title: t.title, title_hg: t.title_hg, minutes: t.minutes, pass_percent: t.pass_percent, sets: sets(t.id) }));
}

/** What a writer of problems needs of the card: no lesson, no quiz, no folders. */
export function shortCard(chapter) {
  if (pool(chapter) !== null) return poolCard(chapter);
  const language = languageChapter(chapter);
  if (language !== null) return languageCard(language);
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

/** The page's own guard: in packages/core/dist once `npm run build` has run; only a `=== viz` part needs it. */
const { guardScene } = await import("../packages/core/dist/scene.js").catch(() => ({ guardScene: () => bad("viz: run `npm run build` once first") }));
/** Where the scene goes in item.json: on one line, or its thousands of numbers would each have their own. */
const SCENE_PLACE = "@@scene@@";
const SCENE_WORDS = readWords();
const SCENE_KIT = readFileSync(join(ROOT, "docs", "content", "tools", "scene_kit.py"), "utf8");

/**
 * The interactive picture under the statement: `=== viz` is Python on top of the scene kit, run here and checked by the
 * guard the page uses (packages/core/src/scene.ts). Its first lines are `alt_en:` and `alt_hg:`, what it shows in words.
 */
function sceneOf(body, library, slug) {
  const m = /^alt_en: (.+)\nalt_hg: (.+)\n([\s\S]+)$/.exec(body) ?? bad('viz: the first two lines are "alt_en: ..." and "alt_hg: ...", then the program');
  for (const alt of [m[1], m[2]]) if (alt.trim().length < 40) bad("viz: an alt says in a sentence or two what the picture shows and what moves (40 letters or more)");
  if (/\brandom\b/.test(m[3]) && !/seed|default_rng\(\d/.test(m[3])) bad("viz: random numbers need a fixed seed");
  const r = spawnSync("python3", ["-c", `${SCENE_KIT}\n${library === "numpy" ? "import numpy as np\n" : ""}${m[3]}\n`], { encoding: "utf8", timeout: 60_000, maxBuffer: 1 << 24 });
  if (r.status !== 0) bad(`viz: ${(r.stderr || String(r.error ?? "")).trim().split("\n").slice(-3).join(" ")}`);
  let doc;
  try {
    doc = JSON.parse(r.stdout);
  } catch {
    bad("viz: call scene(...) once and print nothing else");
  }
  // The short names in Hinglish too (scene-words.mjs): one the dictionary lacks stays English, and its own list names it.
  doc = guardScene(doc).ok ? withWords(doc, SCENE_WORDS, slug).doc : doc;
  const checked = guardScene(doc);
  if (!checked.ok) bad(`viz: ${checked.error}`);
  return { json: JSON.stringify(doc), en: m[1].trim(), hg: m[2].trim() };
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
/** A tolerance is never narrower than two steps of the last decimal the reference prints: content-tolerance.mjs. */
const checkerOf = (kind = "exact", program = "") => (["exact", "tokens", "unordered"].includes(kind) ? { kind } : Number(kind) > 0 ? { kind: "numbers", tolerance: toleranceFor(Number(kind), program) } : bad(`meta: checker ${kind}`));

/**
 * A design problem (HLD Problems, docs/content/SESSION-BRIEF-HLD.md): `=== sim` holds the simulator, `simulate(need, design)`, and
 * `report(need, design)`, which says of each need whether the design holds it. A line `#@ sim` in a Python part stands for it, so the
 * learner's program, the brute, the generator and the checker all send the same traffic. Many designs are right: the checker
 * (docs/content/tools/hld_checker.py) reads the design the program printed and runs it again, whatever the program says of it.
 */
function simulated(parts) {
  const sim = parts.find((p) => p.name === "sim");
  if (sim === undefined) return parts;
  if (parts.some((p) => p.name === "checker")) bad('a "=== sim" part brings its own checker: no "=== checker"');
  for (const name of ["simulate", "report"]) if (!new RegExp(`^def ${name}\\(need, design\\):`, "m").test(sim.body)) bad(`sim: no "def ${name}(need, design):"`);
  const tool = (name) => readFileSync(join(ROOT, "docs", "content", "tools", name), "utf8").trimEnd();
  const whole = `${tool("hld_kit.py")}\n\n\n${sim.body.trim()}`;
  if (!/^#@ sim$/m.test(parts.find((p) => p.name === "py")?.body ?? "")) bad('py: no line "#@ sim" where the simulator goes');
  const put = (body) => body.replace(/^#@ sim$/gm, () => whole);
  return [...parts.map((p) => (["py", "brute", "wrong", "gen"].includes(p.name) ? { ...p, body: put(p.body) } : p)), { name: "checker", words: [], body: tool("hld_checker.py").replace(/^#@ sim$/m, () => whole) }];
}

/** HLD Problems: the first line of an input is the number of lines after it, in every written test. */
function countedLines(input, where) {
  const [first, ...rest] = input.replace(/\n$/, "").split("\n");
  if (!/^\d+$/.test(first)) bad(`${where}: the first line is the number of lines after it, not "${first.slice(0, 30)}"`);
  if (Number(first) !== rest.length) bad(`${where}: the first line says ${first}, and ${rest.length} lines follow`);
}

/** The item's files, by path inside its folder. `place` is its chapter's stage, module and base. */
export function make(text, place, { runSamples = true } = {}) {
  const parts = simulated(parse(text));
  const one = (name, optional = false) => {
    const found = parts.filter((p) => p.name === name);
    if (found.length > 1) bad(`"=== ${name}" is there ${found.length} times`);
    if (found.length === 0 && !optional) bad(`no "=== ${name}" part`);
    return found[0]?.body ?? null;
  };
  const known = new Set(["meta", "viz", "statement.en", "statement.hg", "input.en", "input.hg", "output.en", "output.hg", "constraints", "constraints.hg", "vars", "rules.en", "rules.hg", "hints.en", "hints.hg", "brute", "optimal", "card.en", "card.hg", "editorial.en", "editorial.hg", "py", "cpp", "java", "c", "js", "sh", "wrong", "gen", "valid", "checker", "sim", "classes", "dry", "sample", "tests", "args"]);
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
  // A language track's problem: its own language, and Python beside it for the expected outputs.
  const langs = place.languages ?? (place.language === undefined ? LANGS : [place.language]);
  // Several references hold each other: a language track, or a track of several languages (LLD Problems).
  const own = place.language !== undefined || place.languages !== undefined;
  if (place.of !== undefined && !meta.slug.startsWith(place.of.prefix)) bad(`meta: the slug starts with ${place.of.prefix}`);
  if (place.language !== undefined) {
    for (const [short, lang] of Object.entries(SHORT)) if (lang !== place.language && lang !== "python" && one(short, true) !== null) bad(`"=== ${short}": this chapter is in ${place.language} only (and "=== py" makes the expected outputs)`);
    if (place.language !== "python") {
      programs.python = whole("python", lines(one("py")).filter((row) => !/^\s*#[<>]/.test(row)).join("\n"));
      files["solutions/reference.py"] = programs.python;
    }
  }
  for (const [short, lang] of Object.entries(SHORT)) {
    if (!langs.includes(lang)) {
      if (place.languages !== undefined && one(short, true) !== null) bad(`"=== ${short}": this track is in ${langs.join(", ")}`);
      continue;
    }
    const { reference, starter } = split(lang, one(short), short);
    programs[lang] = whole(lang, reference);
    files[`solutions/reference.${EXT[lang]}`] = programs[lang];
    files[`starters/starter.${EXT[lang]}`] = whole(lang, place.of?.family === "lld" ? airy(lang, starter) : starter);
    starters[lang] = { $file: `starters/starter.${EXT[lang]}` };
  }
  for (const lang of ["python", "cpp", "java", "c", "javascript", "bash"]) if (programs[lang] !== undefined) solutions.push({ role: "reference", lang, src: { $file: `solutions/reference.${EXT[lang]}` } });

  const approach = (name) => {
    const a = keyed(one(name), name);
    for (const k of ["time", "space", "en", "hg"]) if (!a[k]) bad(`${name}: no "${k}:"`);
    return a;
  };
  const brute = approach("brute");
  const optimal = approach("optimal");
  // Two languages' references hold each other: a brute is then the writer's choice.
  if (!brute.code && place.languages === undefined && (place.language === undefined || place.language === "python")) bad('brute: no "code:" (the whole Python program, on the lines after it)');
  if (brute.code) {
    files["solutions/brute.py"] = whole("python", brute.code);
    solutions.push({ role: "brute", lang: "python", src: { $file: "solutions/brute.py" } });
  }
  for (const p of parts.filter((x) => x.name === "wrong")) {
    const [name, short, expect] = p.words;
    const lang = SHORT[short];
    if (!name || lang === undefined || !["WA", "TLE", "RE", "MLE", "FAIL"].includes(expect)) bad(`"=== wrong ${p.words.join(" ")}" must be "=== wrong <name> <py|cpp|java|c|js|sh> <WA|TLE|RE|MLE|FAIL>"`);
    const m = /^why: (.*)\n?([\s\S]*)$/.exec(p.body) ?? bad(`wrong ${name}: the first line must be "why: ..."`);
    const from = /^from: brute\s*\n?/.exec(m[2]);
    const rest = from === null ? m[2] : m[2].slice(from[0].length);
    const base = (from === null ? programs[lang] : files["solutions/brute.py"]) ?? bad(`wrong ${name}: there is no ${from === null ? short : "brute"} program here`);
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

  if (place.of?.family === "hld") for (const g of plan) for (const [i, t] of (g.tests ?? []).entries()) countedLines(t.input, `${g.group} ${i + 1}`);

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
  if (place.hard) {
    const missing = tooEasy(meta.level, plan, solutions, own, fewTests(place));
    if (missing !== null) bad(`the tests are too few or too easy for ${meta.level} here (COMPACT-PROBLEM.md, "Hard tests"): ${missing}`);
  }
  const judge = one("checker", true);
  if (judge !== null) {
    if (meta.checker) bad('meta: "checker:" and a "=== checker" part: keep one');
    files["checker.py"] = block(judge);
  }
  const chapters = list(meta.chapters);
  const related = meta.related === "auto" ? relatedOf(chapters.length > 0 ? chapters : bad('meta: "related: auto" needs "chapters:"'), meta.level) : list(meta.related);
  const steps = one("dry", own);
  const visual = steps === null ? null : dryRun(steps, `${meta.slug.slice(0, 30).replace(/-+$/, "")}-run`);
  const drawn = one("viz", !["ml", "web"].includes(place.of?.family));
  const picture = drawn === null ? null : sceneOf(drawn, place.library, meta.slug);
  const visuals = [...(visual === null ? [] : [visual.en]), ...(picture === null ? [] : [{ id: "scene", kind: "scene", alt: picture.en, data: SCENE_PLACE }])];
  const visualsHg = [...(visual === null ? [] : [visual.hg]), ...(picture === null ? [] : [{ id: "scene", alt: picture.hg }])];
  // The class diagram, in plain text: the same in both languages.
  const classes = one("classes", place.of?.family !== "lld");
  const cost = { time: optimal.time, space: optimal.space };
  files["statement.md"] = block(one("statement.en"));
  files["statement.hg.md"] = block(one("statement.hg"));
  files["editorial.md"] = editorial("en", keyed(one("editorial.en"), "editorial.en"), { fn: meta.fn, starter: files[`starters/starter.${EXT[place.language ?? "python"]}`], sample: samples[0], cost, visual: visual?.id, classes });
  files["editorial.hg.md"] = editorial("hg", keyed(one("editorial.hg"), "editorial.hg"), { fn: meta.fn, starter: files[`starters/starter.${EXT[place.language ?? "python"]}`], sample: samples[0], cost, visual: visual?.id, classes });

  const times = Object.fromEntries(langs.map((l) => [l, Math.min(10_000, Math.round(LIMITS[l] * Number(meta.time ?? 1)))]));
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
    tags: { topics: [...new Set([...(place.library === undefined ? [] : [place.library]), ...list(meta.topics)])], patterns: list(meta.patterns), ...(meta.extra ? { extra: list(meta.extra) } : {}) },
    authoring: { author: "Parikshaa content team", generated_with: "ai+human", originality: meta.origin, review: { state: "self-checked" } },
    ...(place.reserved ? { reserved: true } : { placement: [{ track: place.track ?? "dsa-cp", module: place.module, position: place.base + n }] }),
    statement: { $file: "statement.md" },
    input_format: one("input.en"),
    output_format: one("output.en"),
    constraints,
    constraints_structured: vars,
    statement_rules: rules.en,
    languages: langs,
    starters,
    solutions,
    generators: [{ name: "gen", lang: "python", src: { $file: "gen.py" } }],
    validator: { lang: "python", src: { $file: "validator.py" } },
    test_plan: plan,
    checker: judge === null ? checkerOf(meta.checker, programs.python) : { kind: "custom", source: { $file: "checker.py" } },
    limits: { time_ms: times, memory_mb: Number(meta.memory ?? 256) },
    hints: hints.en,
    approaches: [
      { name: "brute", time: brute.time, space: brute.space, summary: brute.en },
      { name: "optimal", time: optimal.time, space: optimal.space, summary: optimal.en },
    ],
    editorial: { $file: "editorial.md" },
    editorial_length: { form: "standard", target_words: TARGET_WORDS },
    ...(visuals.length === 0 ? {} : { visuals }),
    revision_card: revision("en"),
    related,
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
        ...(visualsHg.length === 0 ? {} : { visuals: visualsHg }),
        revision_card: revision("hg"),
      },
    },
  };
  files["item.json"] = `${JSON.stringify(item, null, 2).replace(JSON.stringify(SCENE_PLACE), () => picture.json)}\n`;
  return { slug: meta.slug, n, chapters, files };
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

/** The manifest of a track of language-tracks.json that has a folder to itself (`manifest M0`), in the shape of NumPy's. */
// A web problem is files and checks judged in a browser, not a program on the runner: its manifest says so.
const WEB_MANIFEST = {
  generated_with: "Written by an AI coding assistant (docs/content/WEB-PROBLEM.md), checked with scripts/content-validate.mjs on the web judge; for the owner's review.",
  originality: {
    statement: "Every item is our own: stories, statements, files, checks and editorials were written for Parikshaa. No other site's problem was opened or copied.",
    checks: ["scripts/content-validate.mjs (schema, languages, web judge, duplicate check)", "read through by the writer"],
  },
};

export function trackManifest(folder) {
  const track = readCurriculum(LANGUAGE_TRACKS).tracks.find((t) => t.folder === folder) ?? bad(`no track ${folder}`);
  const like = JSON.parse(readFileSync(join(ROOT, "content", "launch", "NUMPY", "manifest.json"), "utf8"));
  return {
    ...like,
    manifest: {
      ...like.manifest,
      ...(track.language === "web" ? WEB_MANIFEST : {}),
      bundle_id: track.slug,
      title: track.family === "web" ? `Web problems: ${track.title}` : track.family === "fde" ? `FDE problems: ${track.title}` : track.family === "lld" ? `LLD problems: ${track.title}` : track.family === "hld" ? `HLD problems: ${track.title}` : track.title,
      created_on: ["fde", "lld", "hld"].includes(track.family) ? "2026-12-29" : "2026-12-28",
      tracks: [{ slug: track.slug, title: track.title, description: track.description, modules: track.modules.map((m) => m.title), translations: { "hi-Latn": { title: track.title_hg, description: track.description_hg, modules: track.modules.map((m) => m.title_hg) } } }],
    },
  };
}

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
      writeFileSync(file, `${JSON.stringify(/^S\d+$/.test(rest[0]) ? manifest(rest[0]) : trackManifest(rest[0]), null, 2)}\n`, { flag: "wx" });
    } catch (e) {
      if (e.code !== "EEXIST") throw e;
      return void console.log(`${file} is there already`);
    }
    return void console.log(`wrote ${file}`);
  }
  if (command === "slots") {
    // One session's part of a pool: which slug is at which slot, for `checkpoints` once every part is there.
    const folder = resolve(rest[0]);
    const name = basename(folder);
    if (pool(name) === null) bad(`${name}: the folder is named checkpoints-s9 or contests-s9`);
    const metas = sources(folder).map((f) => keyed(parse(readFileSync(f, "utf8")).find((p) => p.name === "meta")?.body ?? bad(`${f}: no "=== meta" part`), "meta"));
    const at = metas.map((m) => Number(m.n)).sort((x, y) => x - y);
    if (new Set(at).size !== at.length) bad(`${name}: two problems have the same n`);
    const file = join(SLOTS, `${name}-${at[0]}-${at.at(-1)}.json`);
    mkdirSync(SLOTS, { recursive: true });
    writeFileSync(file, `${JSON.stringify(Object.fromEntries(metas.sort((x, y) => x.n - y.n).map((m) => [m.n, { slug: m.slug, ...(m.chapters ? { chapters: list(m.chapters) } : {}) }])), null, 2)}\n`);
    return void console.log(`${file}: ${at.length} slots`);
  }
  if (command === "checkpoints") {
    const id = rest[0].toLowerCase();
    // The stage's parts: a folder of sources, or every file `slots` wrote.
    const given = rest[1] === undefined ? null : resolve(rest[1]);
    const names = given === null ? ["checkpoints", "contests"].map((k) => `${k}-${id}`).filter((n) => existsSync(SLOTS) && readdirSync(SLOTS).some((f) => f.startsWith(`${n}-`))) : [`checkpoints-${id}`];
    const tests = names.flatMap((name) => {
      const slugs = new Map();
      const put = (n, slug, where) => (slugs.has(n) ? bad(`${where}: n ${n} is ${slugs.get(n)} already`) : slugs.set(n, slug));
      if (given === null) for (const f of readdirSync(SLOTS).filter((x) => x.startsWith(`${name}-`))) for (const [n, x] of Object.entries(JSON.parse(readFileSync(join(SLOTS, f), "utf8")))) put(Number(n), x.slug, f);
      else
        for (const f of sources(given)) {
          const meta = keyed(parse(readFileSync(f, "utf8")).find((p) => p.name === "meta")?.body ?? bad(`${f}: no "=== meta" part`), "meta");
          put(Number(meta.n), meta.slug, f);
        }
      return checkpointsOf(name, slugs);
    });
    const file = join(ROOT, "content", "launch", rest[0], "manifest.json");
    const whole = JSON.parse(readFileSync(file, "utf8"));
    const track = whole.manifest.tracks[0];
    const hinglish = track.translations["hi-Latn"];
    const ids = new Set(tests.map((t) => t.id));
    const others = (old) => (old ?? []).filter((c) => !ids.has(c.id));
    track.checkpoints = [...others(track.checkpoints), ...tests.map(({ title_hg: _, id: test, title, ...t }) => ({ id: test, title, after_module: track.modules.at(-1), ...t }))];
    hinglish.checkpoints = [...others(hinglish.checkpoints), ...tests.map((t) => ({ id: t.id, title: t.title_hg }))];
    writeFileSync(file, `${JSON.stringify(whole, null, 2)}\n`);
    return void console.log(`${file}: ${tests.length} timed tests and contests`);
  }
  if (command !== "build") throw new CompactError("usage: content-compact.mjs build <file|folder>... | card <chapter> | manifest <stage> | slots <folder> | checkpoints <stage> [folder]");
  const outAt = rest.indexOf("--out");
  const out = outAt < 0 ? join(ROOT, "content", "launch") : resolve(rest[outAt + 1]);
  const paths = rest.filter((a, i) => !a.startsWith("--") && !(outAt >= 0 && i === outAt + 1));
  let failed = 0;
  const built = [];
  for (const file of paths.flatMap((p) => sources(resolve(p)))) {
    try {
      const place = pool(basename(dirname(file))) ?? languageChapter(basename(dirname(file))) ?? card(basename(dirname(file)));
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
