#!/usr/bin/env node
/**
 * Depth check for long DSA editorials (tracker 142w; owner decision 11, 3 Dec 2026; STAGING-FINISH.md §6.2 item 3).
 * The upload's gate holds a long editorial to its level's length (content-rules.ts LONG_EDITORIAL_WORDS); this reads
 * whether the length comes from depth and not from filler, before the editorial goes in. It is not an upload gate,
 * so a console upload is never stopped by a heuristic: only a repeated paragraph is an error (docs/content/
 * CONTENT-FORMAT.md §11, EDITORIAL-STYLE §6).
 *
 *   node scripts/content-editorial-depth.mjs <item folder | item.json | editorial .md | stage folder>... [options]
 *
 *   --strict      a depth miss is an error too (for the editorial pilot, Claude's own drafts and intake); length
 *                 from 85% of the target up to it stays a warning, as at the gate
 *   --level L2    the level of an editorial .md given on its own (an item's own level otherwise)
 *   --all         read standard editorials in full as well (by default a standard one gets only the repeat checks)
 *   --json        print the report as JSON
 *
 * Each DSA item's editorial is read in every language it has (`editorial`, `translations["hi-Latn"].editorial`,
 * either inline or by `$file`), and each language on its own:
 *
 * - error: a paragraph of 12 words or more twice (code blocks, tables and headings left out);
 * - warning (never an error, as at the gate): from 85% of the level's target up to it;
 * - under 85% of the level's target (the gate fails it);
 * - repeated 8-word phrases over 3% of the text, or one phrase 6 times or more;
 * - a step missing, or Understand, Coming Up or Testing under a third of its share of the level's target (19%, 45%
 *   and 22%: the 1,800 · 4,300 · 2,100 of 9,500 words in STAGING-FINISH §6.1; Problem and Writing are short by
 *   design, EDITORIAL-STYLE §1);
 * - fewer worked examples, wrong turns or solved variants than the level asks (DEPTH), no proof heading from L1, no
 *   "Related problems" heading, and a `related` slug that no item under the content folders has.
 *
 * The markers it counts are the ones EDITORIAL-STYLE §6 asks writers to use: "**Example 1:**" (or a heading
 * "### Example 1"), "**Why this example?**", "**But this gives the wrong answer!**" (Hinglish "**Par ye galat jawab
 * deta hai!**"), a "### Proof sketch" heading, "#### Variant 1: ..." or "**Variant A: ...**" under "### Solved
 * variants" (Hinglish "### Hal kiye hue variants"), "### Related problems"; and the near forms a draft may use
 * ("**Wrong turn 2:**", "### Galat approach: ...", "**A solved variant.**", "### Why is this right? A proof"). Exit
 * code 0 when nothing is an error, 1 when something is, 2 on a usage error.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

/** A long DSA editorial's word target by level: content-rules.ts LONG_EDITORIAL_WORDS (owner decision 11). */
export const LONG_TARGETS = Object.freeze({ L0: 3000, L1: 5500, L2: 9500, L3: 11000, L4: 11000 });

/**
 * What a long editorial of each level shows at least (STAGING-FINISH §6.1's depth for 9,500 words, scaled to the
 * level): examples worked in full, wrong turns with the wrong output they give, solved variants, and a proof sketch.
 */
export const DEPTH = Object.freeze({
  L0: { examples: 3, wrong: 1, variants: 1, proof: false },
  L1: { examples: 4, wrong: 2, variants: 1, proof: true },
  L2: { examples: 4, wrong: 2, variants: 2, proof: true },
  L3: { examples: 5, wrong: 3, variants: 2, proof: true },
  L4: { examples: 5, wrong: 3, variants: 2, proof: true },
});

/**
 * Each of the 5 steps' share of the words (400 · 1,800 · 4,300 · 900 · 2,100 of 9,500, STAGING-FINISH §6.1). Problem
 * and Writing are short by design (EDITORIAL-STYLE §1), so only the other three have a floor (`floor: true`).
 */
export const SECTION_SHARES = Object.freeze([
  { step: "Problem", share: 400 / 9500, floor: false },
  { step: "Understand The Problem", share: 1800 / 9500, floor: true },
  { step: "Coming Up With The Solution", share: 4300 / 9500, floor: true },
  { step: "Writing The Solution", share: 900 / 9500, floor: false },
  { step: "Testing / Reflection", share: 2100 / 9500, floor: true },
]);
/** Under this part of its level's target a long editorial fails the gate (content-rules.ts checkEditorial). */
export const LONG_FLOOR = 0.85;
/** A step with a floor under this part of its share is short. */
export const SECTION_FLOOR = 1 / 3;
/** Repeated 8-word phrases: over this part of the text's 8-word runs, or one phrase this many times. */
export const PHRASE_LIMIT = 0.03;
export const PHRASE_TIMES = 6;
/** A paragraph this long or longer may not appear twice. */
export const PARAGRAPH_WORDS = 12;

const NUMBER_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, ek: 1, do: 2, teen: 3, chaar: 4, paanch: 5, chhe: 6 };

/** Words as the gate counts them (content-rules.ts countWords): outside ``` blocks, any run with a letter or digit. */
export function countWords(md) {
  return md
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

/** The editorial's lines outside fenced code blocks, each with its 1-based line number. */
function proseLines(md) {
  const out = [];
  let fence = null;
  md.split("\n").forEach((line, i) => {
    const open = /^\s{0,3}(`{3,}|~{3,})/.exec(line);
    if (fence !== null) {
      if (open !== null && open[1][0] === fence[0] && open[1].length >= fence.length && line.trim() === open[1]) fence = null;
      out.push({ n: i + 1, text: "", code: true });
      return;
    }
    if (open !== null) {
      fence = open[1];
      out.push({ n: i + 1, text: "", code: true });
      return;
    }
    out.push({ n: i + 1, text: line, code: false });
  });
  return out;
}

/** Paragraphs of prose (not code, a table or a heading), with the line each starts on. */
export function paragraphs(md) {
  const out = [];
  let current = [];
  const flush = () => {
    if (current.length > 0) out.push({ line: current[0].n, text: current.map((l) => l.text).join("\n") });
    current = [];
  };
  for (const l of proseLines(md)) {
    if (l.code || l.text.trim() === "") flush();
    else current.push(l);
  }
  flush();
  return out.filter((p) => !/^#{1,6} /.test(p.text) && !p.text.split("\n").every((l) => /^\s*(>\s*)?\|/.test(l)));
}

const words = (text) =>
  text
    .toLowerCase()
    .replace(/`/g, " ")
    .match(/[\p{L}\p{N}]+(?:'[\p{L}]+)?/gu) ?? [];
const normal = (text) => words(text.replace(/^\s*>\s?/gm, "")).join(" ");

/** The `##` steps in order: their heading, first line and words. */
export function steps(md) {
  const out = [];
  for (const l of proseLines(md)) if (!l.code && /^## /.test(l.text)) out.push({ heading: l.text.slice(3).trim(), line: l.n });
  const lines = md.split("\n");
  return out.map((s, i) => {
    const end = i + 1 < out.length ? out[i + 1].line - 1 : lines.length;
    return { ...s, words: countWords(lines.slice(s.line, end).join("\n")) };
  });
}

const headingLines = (md, min = 2, max = 6) => proseLines(md).filter((l) => !l.code && new RegExp(`^#{${min},${max}} `).test(l.text)).map((l) => l.text.replace(/^#+ /, "").trim());

/** How many examples the editorial works: its "Example N" labels or its "Why this example?" lines, whichever is more. */
export function countExamples(md) {
  const prose = proseLines(md).filter((l) => !l.code).map((l) => l.text);
  const labels = new Set(prose.map((t) => /^(?:#{3,5} |\*\*)(?:Example|Udaharan) (\d+)\b/i.exec(t)?.[1]).filter((x) => x !== undefined));
  const why = prose.filter((t) => /Why this example\?|Kyun ye example\?/i.test(t)).length;
  return Math.max(labels.size, why);
}

/** Wrong turns shown with their wrong answer: "But this gives the wrong answer!" (Hinglish "Par ye galat jawab deta hai!"). */
export function countWrongTurns(md) {
  const lines = proseLines(md).filter((l) => !l.code).map((l) => l.text);
  const said = (lines.join("\n").match(/wrong answer\s*!|galat jawab[^.!?\n]{0,12}!/gi) ?? []).length;
  const turn = /\bwrong (?:turns?|ways?|ideas?|approach(?:es)?|paths?)\b|\bgalat (?:mod|modh|raasta|raaste|tareeka|tareeke|ideas?|approach(?:es)?)\b/i;
  const labelled = lines.filter((t) => /^(?:#{3,5} |\*\*)/.test(t) && turn.test(t.slice(0, 60))).length;
  return Math.max(said, labelled);
}

/** A variant's label: "**Variant 2:**", "#### Variant B: ..." (a number or a capital letter), or none ("#### Variant: ..."). */
const VARIANT_LABEL = /^(?:#{3,5} |\*\*)[Vv]ariant(?: (\d+|[A-Z])\b|\s*[:.\u2014\u2013-])/;
/** A heading that says its section holds solved variants: "Solved variants", "Variants, solved", "Hal kiye hue variants". */
const SOLVED_HEADING = /\b(?:solved variants?|variants?,? (?:solved|hal ke saath|solve kiye hue|hal kiye hue)|hal kiy[ae](?: hu[ae])? variants?)\b/i;

/**
 * Solved variants: "Variant N" or "Variant A" headings or bold labels (each label once), the ones with no label each
 * time, the number in a heading such as "Two variants, solved", and at least 1 under a "Solved variants" heading.
 */
export function countVariants(md) {
  const prose = proseLines(md).filter((l) => !l.code).map((l) => l.text);
  const labels = new Set();
  let unlabelled = 0;
  for (const t of prose) {
    const m = VARIANT_LABEL.exec(t);
    if (m === null) continue;
    if (m[1] === undefined) unlabelled++;
    else labels.add(m[1]);
  }
  const single = prose.filter((t) => /^\*\*(?:A|One|Ek) (?:solved |hal kiya(?: hua)? )?variant\b/i.test(t)).length;
  let named = single;
  for (const h of headingLines(md, 3, 4)) {
    const m = /\b(\d+|one|two|three|four|five|six|ek|do|teen|chaar|paanch|chhe) (?:solved |hal kiye(?: hue)? )?variants?\b/i.exec(h);
    if (m !== null) named = Math.max(named, Number(m[1]) || NUMBER_WORDS[m[1].toLowerCase()] || 0);
    else if (SOLVED_HEADING.test(h)) named = Math.max(named, 1);
  }
  return Math.max(labels.size + unlabelled, named);
}

/** A heading that proves the method right: "Proof sketch", "Why is this right? A proof", "Proof ka khaka", ... */
export const hasProof = (md) =>
  [...headingLines(md, 3, 5), ...proseLines(md).filter((l) => !l.code && l.text.startsWith("**")).map((l) => l.text.slice(0, 60))].some((h) =>
    /\bproof\b|\bsaboot\b|why (?:is )?(?:this|it) (?:always )?(?:right|correct)|why it (?:works|is (?:right|correct))|sahi kyun/i.test(h),
  );
/** A "Related problems" heading or bold label (Hinglish "Jude hue problems", "Milte-julte problems"). */
export const hasRelated = (md) =>
  [...headingLines(md, 3, 4), ...proseLines(md).filter((l) => !l.code && l.text.startsWith("**")).map((l) => l.text.slice(0, 40))].some((h) => /\brelated\b|jude hue|milte[- ]julte/i.test(h));

/** Paragraphs of 8 words or more that appear twice or more: errors. */
export function repeatedParagraphs(md) {
  const seen = new Map();
  const out = [];
  for (const p of paragraphs(md)) {
    const key = normal(p.text);
    if (key.split(" ").length < PARAGRAPH_WORDS) continue;
    const first = seen.get(key);
    if (first === undefined) seen.set(key, p.line);
    else out.push({ line: p.line, first, text: p.text.replace(/\s+/g, " ").slice(0, 80) });
  }
  return out;
}

/** The lines EDITORIAL-STYLE asks for again and again: never counted as repeated phrases. */
const MARKERS = /(?:but|lekin|par) (?:this|ye|yeh) (?:gives|is|deta hai|hai)?\s*(?:the |a )?(?:wrong answer|galat jawab)(?: deta hai| hai)?\s*!|why this example\?|kyun ye example\?/gi;

/** The 8-word runs of prose that repeat: their part of all runs, and the most repeated ones. */
export function repeatedPhrases(md) {
  const counts = new Map();
  let runs = 0;
  for (const p of paragraphs(md)) {
    const w = words(p.text.replace(/^\s*>\s?/gm, "").replace(MARKERS, " | "));
    for (let i = 0; i + 8 <= w.length; i++) {
      const run = w.slice(i, i + 8);
      // A run of numbers or one-letter names (an array written out, `a b a b`) is data, not prose.
      if (run.filter((x) => /\p{L}{3}/u.test(x)).length < 5) continue;
      const key = run.join(" ");
      counts.set(key, (counts.get(key) ?? 0) + 1);
      runs++;
    }
  }
  let extra = 0;
  const top = [];
  for (const [phrase, n] of counts) {
    if (n < 2) continue;
    extra += n - 1;
    top.push({ phrase, times: n });
  }
  top.sort((a, b) => b.times - a.times || a.phrase.localeCompare(b.phrase));
  return { ratio: runs === 0 ? 0 : extra / runs, top: top.slice(0, 3) };
}

/**
 * The depth report of one editorial in one language.
 * @param {string} md the editorial's Markdown
 * @param {{ level?: string, form?: string, related?: readonly string[], known?: ReadonlySet<string> | null, full?: boolean }} options
 *   `full`: read the depth rules (a long editorial, or --all); `known`: every problem slug there is (null: do not check)
 * @returns {{ words: number, errors: string[], notes: string[], warnings: string[], counts: Record<string, number | boolean> }}
 *   `errors` always fail; `notes` fail with --strict; `warnings` (an editorial from 85% of its target up to it) never do
 */
export function depthReport(md, options = {}) {
  const level = options.level ?? "L2";
  const full = options.full ?? options.form === "long";
  const errors = [];
  const notes = [];
  const warnings = [];
  const total = countWords(md);
  for (const r of repeatedParagraphs(md)) errors.push(`paragraph on line ${r.line} repeats the one on line ${r.first}: "${r.text}"`);
  const phrases = repeatedPhrases(md);
  const most = phrases.top[0];
  if (phrases.ratio > PHRASE_LIMIT || (most !== undefined && most.times >= PHRASE_TIMES)) {
    notes.push(`repeated 8-word phrases: ${(phrases.ratio * 100).toFixed(1)}% of the text (at most ${PHRASE_LIMIT * 100}%, no phrase ${PHRASE_TIMES} times); most: ${phrases.top.map((t) => `"${t.phrase}" ×${t.times}`).join(", ")}`);
  }
  const counts = { words: total, examples: countExamples(md), wrong: countWrongTurns(md), variants: countVariants(md), proof: hasProof(md), related: hasRelated(md) };
  if (!full) return { words: total, errors, notes, warnings, counts };
  const target = LONG_TARGETS[level] ?? LONG_TARGETS.L2;
  const need = DEPTH[level] ?? DEPTH.L2;
  // Length is the gate's: below 85% of the target it fails the upload (a note, so --strict fails it too); from 85% it
  // is the gate's warning, which --strict does not make an error (owner decision 11).
  if (total < LONG_FLOOR * target) notes.push(`${total} words, under 85% of the ${level} long target ${target} (${Math.ceil(LONG_FLOOR * target)}): the gate fails it`);
  else if (total < target) warnings.push(`${total} words, under the ${level} long target ${target} (the gate warns; at least ${Math.ceil(LONG_FLOOR * target)} passes)`);
  const found = steps(md);
  SECTION_SHARES.forEach((s, i) => {
    const step = found[i];
    const want = Math.round(s.share * target);
    if (step === undefined) notes.push(`step ${i + 1} (${s.step}) missing`);
    else if (s.floor && step.words < SECTION_FLOOR * want) notes.push(`step ${i + 1} "${step.heading}": ${step.words} words, under a third of its share of ${want}`);
  });
  if (counts.examples < need.examples) notes.push(`${counts.examples} worked examples, ${level} needs ${need.examples} ("**Example 1:**" ... with "**Why this example?**")`);
  if (counts.wrong < need.wrong) notes.push(`${counts.wrong} wrong turns with their wrong output, ${level} needs ${need.wrong} ("**But this gives the wrong answer!**")`);
  if (need.proof && !counts.proof) notes.push(`no proof: ${level} needs a "### Proof sketch" (why the method is right)`);
  if (counts.variants < need.variants) notes.push(`${counts.variants} solved variants, ${level} needs ${need.variants} ("#### Variant 1: ..." under "### Solved variants")`);
  if (!counts.related) notes.push(`no "### Related problems" in step 5`);
  if (options.known !== null && options.known !== undefined) {
    const missing = (options.related ?? []).filter((s) => !options.known.has(s));
    if (missing.length > 0) notes.push(`related: ${missing.join(", ")} ${missing.length === 1 ? "is" : "are"} no problem under the content folders`);
  }
  return { words: total, errors, notes, warnings, counts };
}

// --- items ---------------------------------------------------------------------------------------

const typeOf = (schema) => /^parikshaa\.content\/([a-z-]+)@\d+$/.exec(String(schema ?? ""))?.[1] ?? null;

/** Every item.json under a folder (or the folder's own), in a stable order. */
function itemFiles(path) {
  if (statSync(path).isFile()) return [path];
  const own = join(path, "item.json");
  if (existsSync(own)) return [own];
  const out = [];
  for (const entry of readdirSync(path, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.name === "tests" || entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const p = join(path, entry.name);
    if (entry.isDirectory()) out.push(...itemFiles(p));
    else if (entry.name === "item.json") out.push(p);
  }
  return out;
}

/** Every problem slug under these folders (DSA, SQL, MCQ), for the `related` check. */
export function knownSlugs(folders) {
  const out = new Set();
  for (const folder of folders) {
    if (!existsSync(folder)) continue;
    for (const file of itemFiles(folder)) {
      try {
        const item = JSON.parse(readFileSync(file, "utf8"));
        const type = typeOf(item.schema);
        if (type !== null && type !== "lesson" && typeof item.slug === "string") out.add(item.slug);
      } catch {
        // An unreadable item is the validator's to report.
      }
    }
  }
  return out;
}

const text = (value, dir) => {
  if (typeof value === "string") return value;
  if (value !== null && typeof value === "object" && typeof value.$file === "string") {
    const path = resolve(dir, value.$file);
    return existsSync(path) ? readFileSync(path, "utf8") : null;
  }
  return null;
};

/**
 * The report of one DSA item: each language's editorial.
 * @returns {{ file: string, slug: string, level: string, form: string, languages: { lang: string, words: number, errors: string[], notes: string[], counts: object }[], errors: string[] } | null}
 */
export function checkItem(file, options = {}) {
  const item = JSON.parse(readFileSync(file, "utf8"));
  if (typeOf(item.schema) !== "dsa-problem") return null;
  const dir = dirname(file);
  const level = String(item.level ?? "L2");
  const form = String(item.editorial_length?.form ?? "standard");
  const full = form === "long" || options.all === true;
  const errors = [];
  const languages = [];
  const editions = [[String(item.text_language ?? "en"), item.editorial], ...Object.entries(item.translations ?? {}).map(([lang, t]) => [lang, t?.editorial])];
  for (const [lang, value] of editions) {
    if (value === undefined) continue;
    const md = text(value, dir);
    if (md === null) {
      errors.push(`${lang}: the editorial's file ${value?.$file} is not there`);
      continue;
    }
    languages.push({ lang, ...depthReport(md, { level, form, related: Array.isArray(item.related) ? item.related : [], known: options.known ?? null, full }) });
  }
  return { file, slug: String(item.slug), level, form, languages, errors };
}

/** The command: prints the report (`out`; a usage error to `err`), returns the exit code. */
export function main(argv, out = (s) => process.stdout.write(s), err = (s) => process.stderr.write(s)) {
  const usage = (message) => {
    err(`${message}\nusage: node scripts/content-editorial-depth.mjs <item folder | item.json | editorial.md | stage folder>... [--strict] [--level L2] [--all] [--json]\n`);
    return 2;
  };
  const paths = [];
  const options = { strict: false, all: false, json: false, level: undefined };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--strict") options.strict = true;
    else if (a === "--all") options.all = true;
    else if (a === "--json") options.json = true;
    else if (a === "--level") {
      options.level = argv[++i];
      if (!/^L[0-4]$/.test(options.level ?? "")) return usage("--level takes L0, L1, L2, L3 or L4");
    } else if (a.startsWith("--")) return usage(`unknown option ${a}`);
    else paths.push(resolve(a));
  }
  if (paths.length === 0) return usage("give at least one item folder, item.json, editorial .md or stage folder");
  for (const p of paths) if (!existsSync(p)) return usage(`${p}: not found`);
  const known = knownSlugs([join(ROOT, "content"), ...paths.filter((p) => statSync(p).isDirectory())]);
  const reports = [];
  for (const p of paths) {
    if (p.endsWith(".md")) {
      const level = options.level ?? "L2";
      reports.push({ file: p, slug: basename(p), level, form: "long", errors: [], languages: [{ lang: /\.hg\.md$/.test(p) ? "hi-Latn" : "en", ...depthReport(readFileSync(p, "utf8"), { level, form: "long", known: null, full: true }) }] });
      continue;
    }
    for (const file of itemFiles(p)) {
      const r = checkItem(file, { all: options.all, known });
      if (r !== null) reports.push(r);
    }
  }
  let failed = 0;
  let noted = 0;
  const lines = [];
  for (const r of reports) {
    const errors = [...r.errors, ...r.languages.flatMap((l) => [...l.errors, ...(options.strict ? l.notes : [])].map((e) => `${l.lang}: ${e}`))];
    const notes = options.strict ? [] : r.languages.flatMap((l) => l.notes.map((n) => `${l.lang}: ${n}`));
    // A warning stays one with --strict: the gate passes such an editorial, so intake does too.
    const warnings = r.languages.flatMap((l) => l.warnings.map((w) => `${l.lang}: ${w}`));
    r.verdict = errors.length > 0 ? "FAIL" : notes.length + warnings.length > 0 ? "NOTE" : "PASS";
    if (errors.length > 0) failed++;
    else if (notes.length + warnings.length > 0) noted++;
    const where = relative(process.cwd(), r.file) || r.file;
    lines.push(`${r.verdict} ${where} (${r.level} ${r.form}; ${r.languages.map((l) => `${l.lang} ${l.words} words`).join(", ")})`);
    for (const e of errors) lines.push(`  error: ${e}`);
    for (const n of notes) lines.push(`  note: ${n}`);
    for (const w of warnings) lines.push(`  warning: ${w}`);
  }
  lines.push(`${reports.length} editorials: ${reports.length - failed - noted} pass, ${noted} with notes, ${failed} fail${options.strict ? " (strict)" : ""}`);
  out(options.json ? `${JSON.stringify({ strict: options.strict, reports }, null, 2)}\n` : `${lines.join("\n")}\n`);
  return failed > 0 ? 1 : 0;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
