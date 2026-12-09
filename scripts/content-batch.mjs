#!/usr/bin/env node
/**
 * Learn's remaining content through the Message Batches API (owner, 8 Dec 2026: the owner's API credit, at the batch
 * price, half the list price; PREP-TRACKER "Faisle"). The prompts are the prompt pack's own
 * (docs/learn/launch/CONTENT-PROMPTS.md, Hissa B): the system is P0 and the job's COPY THIS box, the user message is the
 * job's INPUT and a closing note that asks for every file of the job in one reply, because a batch request is one
 * turn (Hissa C, "Batch se chalana"). Nothing here names a model: the model comes from --model or the local config.
 *
 *   node scripts/content-batch.mjs plan --job P1|P2|P3|P4|P5|P6|P6b|P10 [selection] --model <id> [prices] [--name <run>]
 *   node scripts/content-batch.mjs estimate <run> [prices] [--safety N] [--max-usd N]
 *   node scripts/content-batch.mjs submit <run> --max-usd N [--dry-run]
 *   node scripts/content-batch.mjs status <run>
 *   node scripts/content-batch.mjs fetch <run> [--wait] [--poll-seconds 60] [--force]
 *   node scripts/content-batch.mjs check <run> [--run-code] [--unsafe-local]
 *   node scripts/content-batch.mjs fix <run> --max-usd N [--dry-run] [--include-refused]
 *   node scripts/content-batch.mjs ledger [--add-spent N --note <text>]
 *   node scripts/content-batch.mjs batches [--limit N]
 *   node scripts/content-batch.mjs recover <run> [--batch <id>] [--not-created] [--since <date>]
 *   node scripts/content-batch.mjs pending-editorials [--list] [--json]
 *   node scripts/content-batch.mjs inputs [--check]
 *
 * Selection (plan): --stage S0,S1 · --level L0,L1 · --slugs a,b (problem slugs; P2: chapter slugs; with --input:
 * the boxes' keys, like chk-s0-f01 or ct-tr-01-a) · --chapters a,b (P1) · --cards <chapter ids> (P6b, P6) · --limit
 * N · --all (P1: editorials that are long already too; P2: lessons of 2,500 words or more too) · --input <file> (P3,
 * P5, P10, and P6 checkpoint or hand-made problems: one or more filled INPUT boxes of the pack, each starting with its
 * first line; --stage keeps the boxes of those stages) · --plans <folder or run> (P6: the P6b delivery that holds
 * plans/<chapter>.md) · --again (plan items another sent run of the job owns, too: pays for them twice).
 *
 * Problems only (owner, 8 Dec 2026, OWNER_NO_EDITORIALS): the jobs that make problems (P6, from a P6b plan or a
 * checkpoint card, and P10) ask for the whole problem and a short `standard` editorial (problemsOnlyRules,
 * SHORT_EDITORIAL: the shortest the gates take), never the long one; P1 (long editorials) does not plan at all, and
 * submit and fix send no run that would write long editorials (editorialsGate: P1, or a P6 or P10 run planned before
 * this mode or without its block). --allow-editorials, given at plan only on the owner's word, plans P1 and makes P6
 * and P10 write the long editorial again, and such a run is sent. Every run writes editorial-pending.json
 * (the problems whose long editorial is owed); `pending-editorials` lists them across runs, with the S0-S5 problems of
 * content/launch whose item.json is not `form: "long"`, by stage. `inputs` writes content/incoming/inputs/ (the S0-S3
 * checkpoint cards and the first 20 contest problems, from the curriculum: content-batch-inputs.mjs); --check only
 * compares.
 *
 * Model and price (plan, estimate): --model <id> · --effort low|medium|high|xhigh|max|none (none: the model's own
 * default) · --price-in, --price-out, --price-cache-read (USD per million tokens, the list price; the batch price is
 * half) · --cache-ttl 5m|1h (default 1h: a batch runs for a while) · --cache-hit-rate 0..1 (default 0.5) ·
 * --max-tokens N (every request) · --max-tokens-cap N (default 128000) · --safety N (default 1.5: the budget counts the
 * expected cost times this) · --exact (count input tokens with the API's token counter; needs the key). Each may also
 * come from the untracked .content-batch/config.json (per job under "jobs"); a flag wins. The key is read only by the
 * SDK, from the environment; this script never prints it.
 *
 * A run lives in content/incoming/batch/<run>/ (untracked, but for README.md): requests.jsonl and manifest.json after
 * plan; after fetch replies/, report.json, state.json and delivery/ (the pack's delivery layout, A3); after check
 * check.json and report.md. A fix round is the run <run>-fix<N>; its files go into the first run's delivery (the old
 * ones are kept in <run>-fix<N>/replaced/). The ledger, .content-batch/ledger.json (untracked), keeps each run's
 * estimate and, once fetched, its real cost: submit and fix refuse when the run's guarded estimate plus what is spent
 * and what is pending passes --max-usd. plan skips items another sent run of the job owns (--again: not), and submit
 * refuses a run whose items another run took since. A submit that did not finish leaves the run "submitting" (counted
 * as pending) until `recover` finds its batch or clears it; `batches` lists the account's batches; `ledger
 * --add-spent` carries spend from another session. check runs the pack's own gates on the delivery (Hissa C), as a dry
 * run only: nothing is imported or published.
 *
 * Exit code 0 on success, 1 when a check finds failures or a budget refuses, 2 on a usage or setup error, 3 when
 * fetch finds the batch still running.
 */
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { INPUTS, inputFiles } from "./content-batch-inputs.mjs";
import { chapters as curriculumChapters, readIfThere } from "./content-briefs.mjs";
import { LONG_TARGETS } from "./content-editorial-depth.mjs";
import { editorialPacket, inlined, launchIndex, lessonPacket, lessonWordsNow, markerList, markerPacket, PACK_EXAMPLES, THIN_WORDS } from "./content-prompt-inputs.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
export const PACK = join(ROOT, "docs", "learn", "launch", "CONTENT-PROMPTS.md");
export const CARDS = join(ROOT, "docs", "content", "briefs", "CHAPTER-CARDS-S6-S12.md");
export const RUNS = join(ROOT, "content", "incoming", "batch");
export const STATE = join(ROOT, ".content-batch");

/** What each job sends and may write: the pack's prompts after P0, the delivery folders (A3), the default effort. */
export const JOBS = Object.freeze({
  P1: { prompts: ["P1"], dirs: ["editorials"], effort: "high" },
  P2: { prompts: ["P2"], dirs: ["lessons", "picture-briefs"], effort: "high" },
  P3: { prompts: ["P3"], dirs: ["mcq"], effort: "high" },
  P4: { prompts: ["P4"], dirs: ["markers"], effort: "medium" },
  P5: { prompts: ["P5"], dirs: ["mcq"], effort: "high" },
  P6: { prompts: ["P6"], dirs: ["problems"], effort: "high" },
  P6b: { prompts: ["P6b"], dirs: ["plans", "lessons", "picture-briefs"], effort: "high" },
  // P10 is P6 with an extra box (A2: "P6 ka box, phir P10 ka box, phir INPUT").
  P10: { prompts: ["P6", "P10"], dirs: ["problems"], effort: "high" },
});
/** The jobs that make problems: problems only unless --allow-editorials (owner, 8 Dec 2026). */
export const PROBLEM_JOBS = Object.freeze(["P6", "P10"]);
/** The owner's decision (8 Dec 2026, PREP-TRACKER "Faisle"), quoted where a command holds to it. */
export const OWNER_NO_EDITORIALS = "editorials mat likhana API se mere credit se, abhi nahi; bs problems create kar do; jinka editorial reh gaya unhe yaad rakho, baad me karenge";
/**
 * The short editorial of a problems-only reply: the shortest the gates take (content-rules.ts checkEditorial: a
 * `standard` editorial needs the five headings, 1 Note, 1 "Why this example?", step 2's brute and optimal (L0: one
 * direct approach), [[code-tabs]], the visual's marker, the time complexity, and 85% of `target_words`, whose schema
 * minimum is 200), asked for at `words` a language so it never falls under.
 */
export const SHORT_EDITORIAL = Object.freeze({ targetWords: 200, words: [250, 400] });
/** The file a run keeps its owed long editorials in. */
export const PENDING_FILE = "editorial-pending.json";
export const EFFORTS = Object.freeze(["low", "medium", "high", "xhigh", "max"]);
/** A request takes at most this many cache_control breakpoints (P10 problems only: P0, P6, P10 and the rules block). */
export const MAX_CACHE_BREAKPOINTS = 4;
/** Request parameters a batch request never carries here (adaptive thinking is the default; batches reject fallbacks). */
export const FORBIDDEN_PARAMS = Object.freeze(["thinking", "temperature", "top_p", "top_k", "fallbacks", "stream", "speed"]);
/** Rough sizes for the offline estimate: characters per token, tokens per word (Hinglish in Roman letters splits finer). */
export const CHARS_PER_TOKEN = 3.5;
export const TOKENS_PER_WORD = Object.freeze({ en: 1.35, hi: 1.9 });
/** Thinking on top of the visible reply, as a share of it, by effort (a guess; the pilot's report shows the real one). */
export const THINKING_SHARE = Object.freeze({ low: 0.15, medium: 0.3, high: 0.5, xhigh: 0.8, max: 1.2, none: 0.5 });
export const BATCH_DISCOUNT = 0.5;
/** A cache write costs this many times the input price, by TTL; a read costs --price-cache-read. */
export const CACHE_WRITE = Object.freeze({ "5m": 1.25, "1h": 2 });
export const DEFAULTS = Object.freeze({ cacheTtl: "1h", cacheHitRate: 0.5, maxTokensCap: 128000, minMaxTokens: 32000, headroom: 2, mcqMax: 20, safety: 1.5 });
/** How long one create call may take (a bulk run is tens of MB through a proxy); it is never retried by the SDK. */
export const CREATE_TIMEOUT_MS = 30 * 60 * 1000;
/** One batch: at most this many requests and bytes. */
export const BATCH_LIMITS = Object.freeze({ requests: 100000, bytes: 256 * 1024 * 1024 });
const CUSTOM_ID = /^[a-zA-Z0-9_-]{1,64}$/;
const RUN_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/;
const AUTHOR = "Parikshaa content team";

export class UsageError extends Error {}

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const writeJson = (path, value) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);
};
const list = (v) => (v === undefined ? [] : String(v).split(",").map((s) => s.trim()).filter((s) => s !== ""));
const usd = (n) => `$${(Math.round(n * 100) / 100).toFixed(2)}`;
const round4 = (n) => Math.round(n * 10000) / 10000;
const tokensOf = (chars) => Math.ceil(chars / CHARS_PER_TOKEN);

// ---------------------------------------------------------------------------------------------------------------
// The prompt pack.

/**
 * The pack's boxes by prompt (P0 ... P10, FIX): `copy` is the COPY THIS box, `inputs` the INPUT boxes, each the text
 * inside its six-backtick fence.
 */
export function packPrompts(text) {
  const lines = String(text).replace(/\r\n/g, "\n").split("\n");
  const found = new Map();
  let current = null;
  for (let i = 0; i < lines.length; i++) {
    const heading = /^### (P\d+b?|FIX)\. /.exec(lines[i]);
    if (heading !== null) {
      current = heading[1];
      found.set(current, { copy: undefined, inputs: [] });
      continue;
    }
    if (/^##? /.test(lines[i])) {
      current = null;
      continue;
    }
    if (current === null) continue;
    const label = lines[i] === "**COPY THIS**" ? "copy" : /^\*\*INPUT\b/.test(lines[i]) ? "input" : null;
    if (label === null) continue;
    let j = i + 1;
    while (j < lines.length && lines[j].trim() === "") j++;
    if (!/^`{6}text\s*$/.test(lines[j] ?? "")) continue;
    let k = j + 1;
    while (k < lines.length && lines[k] !== "``````") k++;
    if (k >= lines.length) throw new UsageError(`CONTENT-PROMPTS.md: the ${label === "copy" ? "COPY THIS" : "INPUT"} box of ${current} is never closed`);
    const box = lines.slice(j + 1, k).join("\n");
    if (label === "copy") found.get(current).copy ??= box;
    else found.get(current).inputs.push(box);
    i = k;
  }
  return found;
}

/** The system texts of a job, in order (P0 first); throws when a COPY THIS box is missing. */
export function jobPrompts(job, prompts) {
  const names = ["P0", ...JOBS[job].prompts];
  return names.map((name) => {
    const box = prompts.get(name)?.copy;
    if (typeof box !== "string" || box.trim() === "") throw new UsageError(`CONTENT-PROMPTS.md: no COPY THIS box under "### ${name}." (needed by ${job}); the pack changed: fix it before planning`);
    return box;
  });
}

/** The pack's FIX box; throws when it is missing. */
export function fixPrompt(prompts) {
  const box = prompts.get("FIX")?.copy;
  if (typeof box !== "string" || box.trim() === "") throw new UsageError('CONTENT-PROMPTS.md: no COPY THIS box under "### FIX."');
  return box;
}

/** The cached system blocks: every block ends a cache breakpoint (P0 alone, then P0 and the job). */
export function systemBlocks(texts, ttl = DEFAULTS.cacheTtl) {
  const cache = ttl === "1h" ? { type: "ephemeral", ttl: "1h" } : { type: "ephemeral" };
  return texts.map((text) => ({ type: "text", text, cache_control: { ...cache } }));
}

/**
 * The last system block of a problems-only run (P6, P10; owner, 8 Dec 2026): the whole problem as JOB P6 asks, and in
 * place of section E's long editorial the shortest one the gates take (SHORT_EDITORIAL), so the long one can come
 * later from its own job. It is the same in every request of the run, so it is cached with the rest.
 */
export function problemsOnlyRules(job) {
  const [low, high] = SHORT_EDITORIAL.words;
  const min = Math.ceil(SHORT_EDITORIAL.targetWords * 0.85);
  return [
    `PROBLEMS-ONLY MODE (this batch: it changes JOB P6 above${job === "P10" ? ", and JOB P10 where P10 speaks of the editorial" : ""})`,
    "We need the PROBLEM now. Its long editorial is written later, by a separate job. Everything of the problem is still",
    "required, complete and correct; only the editorial is short. Where this block and the job differ, this block wins.",
    "",
    `STILL REQUIRED, IN FULL (sections A, B, C, D and F of JOB P6${job === "P10" ? ", and every rule of JOB P10 that is not about the editorial" : ""})`,
    "- item.json with every field of section A (but the editorial fields below), statement.md and statement.hg.md,",
    "  input_format, output_format, constraints, constraints_structured and statement_rules.",
    "- The samples and the whole test plan (every group and the level's totals), gen.py and validator.py.",
    "- The five references (c, cpp, java, python, javascript), the brute and the wrong solutions; the five starters.",
    '- The checker; "limits" with a time limit for EACH of the five languages, and memory_mb.',
    '- The 3 hints, the approaches, the revision card, the glossary when the INPUT asks for one, and the whole',
    '  "translations" entry in Hinglish.',
    '- The dry-run visual, with its step markers ("# viz:", "// viz:") in reference.py, reference.cpp and reference.java.',
    "",
    "WHAT CHANGES: A SHORT EDITORIAL (it replaces section E)",
    `- item.json: "editorial_length": {"form": "standard", "target_words": ${SHORT_EDITORIAL.targetWords}}. Never "long" in this mode.`,
    `- editorial.md and editorial.hg.md: ${low} to ${high} words EACH, outside code blocks (the gate fails under ${min}).`,
    "  It is short because it summarises the approach, not because anything is left out or padded: every sentence is",
    '  about this problem; no filler, no repetition, no "more later" line.',
    "- The five ## headings of section E, in order, and under them:",
    "  ## Problem: the task in one bold sentence; sample 1 in a ```text block in the side-by-side form (\"Input\" and",
    '     "Output" on the first line); one or two sentences on why that is the output.',
    '  ## Understand The Problem: 2 to 4 bullets on what the input and output mean (limits, edge cases), and one line',
    '     "> **Note:** ...".',
    '  ## Coming Up With The Solution: "### Example 1: <name>", a small hand walk, then a paragraph that starts',
    '     "**Why this example?**"; then "### Brute force" (the idea and its cost at the real limits, no code) and',
    '     "### Optimal" (the key observation and the steps, 3 to 6 lines). At L0 one "### Direct approach" may',
    "     replace both.",
    "  ## Writing The Solution: one sentence, then the line [[code-tabs]] alone.",
    "  ## Testing / Reflection: the line [[visual:<the visual id>]] alone; one or two sentences with the time",
    `     complexity and the space ("time complexity" in English, "samay" in Hinglish); one common mistake${job === "P10" ? " (name the complexity that times out)" : ""};`,
    "     the last line one bold sentence.",
    '- Nothing else: no "Better", proof, wrong turns, variants, related problems, follow-ups or revision card in the',
    "  editorial (the revision card stays in item.json).",
    "- The Hinglish twin: the Hinglish headings of section E (## Samasya · ## Samasya samjho · ## Hal tak pahuncho ·",
    '  ## Code likho · ## Jaancho aur seekho), "**Kyun ye example?**", "### Brute force" and "### Optimal" as they are',
    '  (or "### Seedha tareeka"), the same code blocks, `code` spans, numbers, Note and markers, as many ### headings,',
    "  and about as many words.",
    "- The ```text block of sample 1 is run through reference.py and must match exactly.",
    "- The self-check's editorial line checks this short form, not section E's lengths and depth counts.",
  ].join("\n");
}

/** What each job delivers, for the closing note; `problemsOnly`: P6 and P10 with the short editorial. */
function deliverables(job, item, problemsOnly = false) {
  const k = item.key;
  if (problemsOnly) return "the whole problem folder: item.json, statement.md, statement.hg.md, every solution and starter, gen.py, validator.py, then the SHORT editorial.md and editorial.hg.md of PROBLEMS-ONLY MODE (the job's replies 1, 2 and 3, then the two short editorials, in that order)";
  switch (job) {
    case "P1":
      return `editorials/${k}/editorial.md, then editorials/${k}/editorial.hg.md`;
    case "P2":
      return `lessons/${k}/lesson.md, lessons/${k}/quiz.md, picture-briefs/${k}.md, lessons/${k}/lesson.hg.md, lessons/${k}/quiz.hg.md (the job's replies 1 to 4, in that order)`;
    case "P3":
    case "P5":
      return `all ${item.count} questions of the INPUT, one mcq/<slug>/item.json each (the job's "10 per reply" does not apply: all of them now)`;
    case "P4":
      return `markers/${k}/patch.json`;
    case "P6b":
      return `plans/${k}.md, lessons/${k}/lesson.md, lessons/${k}/quiz.md, picture-briefs/${k}.md, lessons/${k}/lesson.hg.md, lessons/${k}/quiz.hg.md (the job's replies 1 to 5, in that order)`;
    default:
      return "the whole problem folder: item.json, statement.md, statement.hg.md, every solution and starter, gen.py, validator.py, editorial.md and editorial.hg.md (the job's replies 1, 2, 3 and 4+, in that order)";
  }
}

/** The note after the INPUT: a batch request is one turn, so the job's several replies become one. */
export function closingNote(job, item, { problemsOnly = false } = {}) {
  return [
    "BATCH MODE (this replaces the chat steps of the master rules and of the job)",
    "- There is no chat here: do not reply READY, and nobody can write \"continue\". This one reply is the whole job.",
    `- Deliver ALL files of the job in THIS reply, each as a "### FILE: <path>" line and a five-backtick fence: ${deliverables(job, item, problemsOnly)}.`,
    ...(problemsOnly ? ["- PROBLEMS-ONLY MODE (the last block of the rules) holds: the editorial is the short one, never the long one."] : []),
    "- Where the job says Reply 1, Reply 2 ... write those parts one after another in this reply, with no \"NEXT:\" line.",
    "- Write every file whole: never split a file into parts and never write \"CONTINUES:\". Plan the length so every file fits.",
    "- Run the job's self-check silently and end with its one SELF-CHECK line.",
  ].join("\n");
}

/** The note after the FIX messages, for a fix round. */
export function fixNote() {
  return [
    "BATCH MODE (this replaces the chat steps)",
    "- There is no chat here and nobody can write \"continue\": this one reply is the whole fix.",
    "- Return every file that changes WHOLE, each as a \"### FILE: <path>\" line and a five-backtick fence; never in parts, never \"CONTINUES:\".",
    "- A file a message names as missing or cut off comes whole too.",
    "- End with the SELF-CHECK line.",
  ].join("\n");
}

// ---------------------------------------------------------------------------------------------------------------
// INPUTs: what each request is about.

/** Splits a file of filled INPUT boxes: a box starts at a line that one of `starts` matches. */
export function splitBoxes(text, starts) {
  const boxes = [];
  let current = null;
  for (const line of String(text).replace(/\r\n/g, "\n").split("\n")) {
    if (/^`{3,}[a-z]*\s*$/.test(line)) continue; // the box's own fence, if it was pasted with it
    if (starts.some((r) => r.test(line))) {
      if (current !== null) boxes.push(current);
      current = [line];
    } else if (current !== null) current.push(line);
  }
  if (current !== null) boxes.push(current);
  return boxes.map((b) => b.join("\n").replace(/\s+$/, ""));
}

const field = (text, re) => re.exec(text)?.[1]?.trim();
/** A level's long-editorial words (content-editorial-depth.mjs LONG_TARGETS). */
const longWords = (level) => LONG_TARGETS[level] ?? LONG_TARGETS.L2;
const RUNGS = { A: "A (warm-up)", B: "B (same idea, new story)", C: "C (one twist)", D: "D (stretch)" };

/** The chapter cards (CHAPTER-CARDS-S6-S12.md) by chapter slug: `{ stage, chapter, text }`. */
export function chapterCards(text) {
  const cards = new Map();
  for (const m of String(text).matchAll(/```text\n(CHAPTER CARD · [^\n]*\n[\s\S]*?)\n```/g)) {
    const head = /^CHAPTER CARD · .* · (S\d+) · ([a-z0-9-]+)\s*$/.exec(m[1].split("\n")[0]);
    if (head !== null) cards.set(head[2], { stage: head[1], chapter: head[2], text: m[1] });
  }
  return cards;
}

/** What a chapter card asks for: lesson words, worked examples, quiz size, problems by level, positions, rating band. */
export function cardFacts(text) {
  const num = (re) => Number(String(field(text, re) ?? "0").replace(/,/g, ""));
  const problems = /^problems: (\d+) = (.*)$/m.exec(text);
  const byLevel = {};
  for (const m of (problems?.[2] ?? "").matchAll(/L(\d) (\d+)/g)) byLevel[`L${m[1]}`] = Number(m[2]);
  const positions = {};
  for (const m of (field(text, /^problem positions by level: (.*)$/m) ?? "").matchAll(/L(\d) at (\d+)(?:-(\d+))?/g)) positions[`L${m[1]}`] = [Number(m[2]), Number(m[3] ?? m[2])];
  const band = /^rating band[^:]*: (\d+)-(\d+)/m.exec(text);
  return {
    words: num(/^lesson: about ([\d,]+) words/m),
    examples: num(/(\d+) worked examples?/),
    quiz: num(/(\d+) quiz questions?/),
    problems: Number(problems?.[1] ?? 0),
    byLevel,
    positions,
    band: band === null ? null : [Number(band[1]), Number(band[2])],
  };
}

/** The table of a P6b plan (plans/<chapter>.md), its rows and what is wrong with its shape. */
export function planRows(md) {
  const lines = String(md).replace(/\r\n/g, "\n").split("\n");
  const start = lines.findIndex((l) => /^\|\s*#\s*\|\s*Position\s*\|/i.test(l));
  if (start < 0) return { rows: [], problems: ["no plan table: a header row | # | Position | Level | Rung | Rating | Slug | Title | Idea in one line | Topics / patterns | Related |"], interleaving: null };
  const rows = [];
  const problems = [];
  for (let i = start + 2; i < lines.length && lines[i].trim().startsWith("|"); i++) {
    const cells = lines[i].trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|"));
    if (cells.length < 10) {
      problems.push(`plan row ${rows.length + 1}: ${cells.length} cells, the table has 10`);
      continue;
    }
    const [n, position, level, rung, rating, slug, title, idea, topics, related] = cells;
    rows.push({ n: Number(n), position: Number(position), level, rung: rung.charAt(0).toUpperCase(), rating: Number(rating), slug: slug.replace(/`/g, ""), title, idea, topics, related: related.replace(/`/g, "") });
  }
  return { rows, problems, interleaving: field(md, /^Interleaving:\s*(.*)$/m) ?? null };
}

/** A plan held to its card: the count per level, positions, slugs, titles, ratings, a blank-starter problem. */
export function checkPlan(md, card) {
  const facts = cardFacts(card);
  const { rows, problems } = planRows(md);
  const out = [...problems];
  const count = {};
  for (const r of rows) count[r.level] = (count[r.level] ?? 0) + 1;
  for (const [level, want] of Object.entries(facts.byLevel)) if ((count[level] ?? 0) !== want) out.push(`plan: ${count[level] ?? 0} ${level} problems, the card asks for ${want}`);
  for (const level of Object.keys(count)) if (facts.byLevel[level] === undefined) out.push(`plan: ${count[level]} ${level} problems, the card asks for none`);
  const seen = new Set();
  const titles = new Set();
  for (const r of rows) {
    if (!/^[a-z0-9][a-z0-9-]{1,79}$/.test(r.slug)) out.push(`plan row ${r.n}: the slug "${r.slug}" is not lowercase letters, digits and "-"`);
    if (seen.has(r.slug)) out.push(`plan row ${r.n}: the slug ${r.slug} twice`);
    seen.add(r.slug);
    if (titles.has(r.title.toLowerCase())) out.push(`plan row ${r.n}: the title "${r.title}" twice`);
    titles.add(r.title.toLowerCase());
    const range = facts.positions[r.level];
    if (range !== undefined && (r.position < range[0] || r.position > range[1])) out.push(`plan row ${r.n}: position ${r.position}, the card puts ${r.level} at ${range[0]}-${range[1]}`);
    if (facts.band !== null && (!(r.rating >= facts.band[0]) || !(r.rating <= facts.band[1]))) out.push(`plan row ${r.n}: rating ${r.rating} outside the card's band ${facts.band[0]}-${facts.band[1]}`);
    if (!RUNGS[r.rung]) out.push(`plan row ${r.n}: rung "${r.rung}", not A, B, C or D`);
  }
  if (rows.length > 0 && !rows.some((r) => /blank starter/i.test(r.idea))) out.push('plan: no problem is marked "blank starter" in its Idea cell');
  return out;
}

/** The P6 INPUT for one row of a chapter's plan (CONTENT-PROMPTS.md, P6 "INPUT, chapter ka problem"). */
export function problemInput(cardText, row, rows) {
  const others = rows.filter((r) => r.slug !== row.slug).map((r) => `${r.slug}: ${r.idea}`);
  return [
    cardText,
    "",
    "PROBLEM TO WRITE",
    `slug: ${row.slug}`,
    `title: ${row.title}`,
    `level: ${row.level} · rating: ${row.rating} · rung: ${RUNGS[row.rung] ?? row.rung}`,
    `position: ${row.position}`,
    `idea (from the plan): ${row.idea}`,
    `topics and patterns: ${row.topics}`,
    `related: ${row.related}`,
    `other problems of this chapter (do not repeat their story or idea): ${others.join("; ") || "(none)"}`,
    `author: ${AUTHOR}`,
  ].join("\n");
}

const STAGE_LIST = (v, allowed, flag) => {
  const out = list(v);
  for (const s of out) if (!allowed.includes(s)) throw new UsageError(`${flag} takes ${allowed.join(", ")}; not ${s}`);
  return out;
};

/**
 * The items of a plan, one request each: `{ key, input, level?, count?, words?, quiz?, examples?, rows?, expect }`.
 * `expect` says what the reply may write: `files` (exact paths), `folder` (a path prefix) or `prefix` (an item folder
 * name prefix under the job's folder).
 */
export function selectItems(job, sel, ctx) {
  const launchRoot = ctx.launchRoot;
  const items = [];
  const levels = STAGE_LIST(sel.level, ["L0", "L1", "L2", "L3", "L4"], "--level");
  if (job === "P1") {
    const stages = STAGE_LIST(sel.stage, ["S0", "S1", "S2", "S3", "S4", "S5"], "--stage");
    const slugs = list(sel.slugs);
    const chapters = list(sel.chapters);
    if (stages.length + slugs.length + chapters.length === 0) throw new UsageError("P1: say which problems: --stage, --chapters or --slugs");
    const index = launchIndex(launchRoot);
    for (const s of slugs) if (!index.problems.has(s)) throw new UsageError(`--slugs: no S0-S5 problem "${s}"`);
    const known = new Map([...index.problems.values()].map((p) => {
      const j = readJson(p.file);
      return [p.slug, { title: j.title, level: j.level, stage: p.stage, long: j.editorial_length?.form === "long" }];
    }));
    for (const p of index.problems.values()) {
      if (!(slugs.includes(p.slug) || chapters.includes(p.chapter) || stages.includes(p.stage))) continue;
      const k = known.get(p.slug);
      if (levels.length > 0 && !levels.includes(k.level)) continue;
      if (!sel.all && !slugs.includes(p.slug) && k.long) continue;
      items.push({ key: p.slug, level: k.level, input: editorialPacket(p, known), expect: { files: [`editorials/${p.slug}/editorial.md`, `editorials/${p.slug}/editorial.hg.md`] } });
    }
  } else if (job === "P2") {
    const stages = STAGE_LIST(sel.stage, ["S0", "S1", "S2", "S3", "S4", "S5"], "--stage");
    const slugs = list(sel.slugs);
    if (stages.length + slugs.length === 0) throw new UsageError("P2: say which lessons: --stage or --slugs (chapter slugs)");
    const index = launchIndex(launchRoot);
    for (const c of slugs) if (!index.lessons.has(c)) throw new UsageError(`--slugs: no S0-S5 lesson "${c}"`);
    const curriculum = new Map(curriculumChapters().map((e) => [e.chapter.slug, e]));
    for (const l of index.lessons.values()) {
      if (!(slugs.includes(l.chapter) || stages.includes(l.stage))) continue;
      if (!sel.all && !slugs.includes(l.chapter) && lessonWordsNow(inlined(readJson(l.file), dirname(l.file))) >= THIN_WORDS) continue;
      const input = lessonPacket(l, curriculum.get(l.chapter));
      const c = l.chapter;
      items.push({
        key: c,
        words: Number(String(field(input, /target: about ([\d,]+)/) ?? THIN_WORDS).replace(/,/g, "")),
        quiz: Number(field(input, /quick check: exactly (\d+) questions/) ?? 8),
        input,
        expect: { files: [`lessons/${c}/lesson.md`, `lessons/${c}/quiz.md`, `lessons/${c}/lesson.hg.md`, `lessons/${c}/quiz.hg.md`, `picture-briefs/${c}.md`] },
      });
    }
  } else if (job === "P4") {
    const slugs = list(sel.slugs);
    const index = launchIndex(launchRoot);
    for (const [slug, messages] of markerList(ctx.todo ?? undefined)) {
      if (PACK_EXAMPLES.includes(slug)) continue; // P4's own worked example: Claude applies it (Hissa C)
      if (slugs.length > 0 && !slugs.includes(slug)) continue;
      const p = index.problems.get(slug);
      if (p === undefined) continue;
      const input = markerPacket(p, messages);
      const visualChars = (/== visuals[\s\S]*?(?=== solutions\/reference\.py)/.exec(input)?.[0] ?? input).length;
      items.push({ key: slug, visualChars, input, expect: { files: [`markers/${slug}/patch.json`] } });
    }
  } else if (job === "P6b") {
    const cards = chapterCards(ctx.cardsText);
    const wanted = list(sel.cards);
    const stages = STAGE_LIST(sel.stage, ["S6", "S7", "S8", "S9", "S10", "S11", "S12"], "--stage");
    if (wanted.length + stages.length === 0) throw new UsageError("P6b: say which chapters: --cards <chapter ids> or --stage S6-S12");
    for (const c of wanted) if (!cards.has(c)) throw new UsageError(`--cards: no chapter card "${c}" in CHAPTER-CARDS-S6-S12.md`);
    for (const card of cards.values()) {
      if (!(wanted.includes(card.chapter) || stages.includes(card.stage))) continue;
      const f = cardFacts(card.text);
      const c = card.chapter;
      items.push({ key: c, words: f.words, quiz: f.quiz, examples: f.examples, rows: f.problems, input: card.text, expect: { files: [`plans/${c}.md`, `lessons/${c}/lesson.md`, `lessons/${c}/quiz.md`, `lessons/${c}/lesson.hg.md`, `lessons/${c}/quiz.hg.md`, `picture-briefs/${c}.md`] } });
    }
  } else if (job === "P6" && sel.input === undefined) {
    if (sel.plans === undefined) throw new UsageError("P6: give --plans <the P6b delivery folder or run> (with --cards), or --input <file of filled boxes>");
    const cards = chapterCards(ctx.cardsText);
    const plansDir = ctx.plansDir;
    const wanted = list(sel.cards);
    const chapters = wanted.length > 0 ? wanted : existsSync(plansDir) ? readdirSync(plansDir).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, "")).sort() : [];
    if (chapters.length === 0) throw new UsageError(`P6: no plans/<chapter>.md under ${relative(process.cwd(), plansDir) || plansDir}`);
    const slugs = list(sel.slugs);
    for (const c of chapters) {
      const card = cards.get(c);
      if (card === undefined) throw new UsageError(`P6: no chapter card "${c}"`);
      const md = readIfThere(join(plansDir, `${c}.md`));
      if (md === null) throw new UsageError(`P6: no plan plans/${c}.md (run P6b for the chapter first)`);
      const bad = checkPlan(md, card.text);
      if (bad.length > 0) throw new UsageError(`P6: the plan of ${c} is not right yet (fix it with the P6b FIX round first):\n  ${bad.join("\n  ")}`);
      const { rows } = planRows(md);
      for (const row of rows) {
        if (levels.length > 0 && !levels.includes(row.level)) continue;
        if (slugs.length > 0 && !slugs.includes(row.slug)) continue;
        items.push({ key: row.slug, level: row.level, stage: card.stage, input: problemInput(card.text, row, rows), expect: { folder: `problems/${row.slug}/` } });
      }
    }
  } else {
    // P3, P5, P10 and P6 from filled boxes.
    if (sel.input === undefined) throw new UsageError(`${job}: give --input <file> with one or more filled INPUT boxes from CONTENT-PROMPTS.md (${job}'s INPUT box)`);
    const text = readIfThere(resolve(sel.input));
    if (text === null) throw new UsageError(`--input: ${sel.input} not found`);
    const starts = { P3: [/^INPUT FOR P3\b/], P5: [/^INPUT FOR P5\b/], P10: [/^INPUT FOR P10\b/], P6: [/^CHECKPOINT CARD\b/, /^CHAPTER CARD · /] }[job];
    const boxes = splitBoxes(text, starts);
    if (boxes.length === 0) throw new UsageError(`--input: no box in ${sel.input}; each box starts with its first line ("${starts[0].source.replace(/^\^|\\b$/g, "")}")`);
    const stages = STAGE_LIST(sel.stage, ["S0", "S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8", "S9", "S10", "S11", "S12"], "--stage");
    const keys = list(sel.slugs);
    const all = boxes.map((box, i) => boxItem(job, box, i, ctx));
    const first = new Map();
    all.forEach((it, i) => {
      if (first.has(it.key)) throw new UsageError(`--input: boxes ${first.get(it.key) + 1} and ${i + 1} are the same item ${it.key}; give each its own ${job === "P10" ? "letter" : job === "P6" ? "slug prefix or problem number" : "first number"}`);
      first.set(it.key, i);
    });
    for (const k of keys) if (!first.has(k)) throw new UsageError(`--slugs: no box of ${sel.input} is the item ${k} (its keys: ${all.slice(0, 3).map((it) => it.key).join(", ")}${all.length > 3 ? ", ..." : ""})`);
    all.forEach((it, i) => {
      if (stages.length > 0 && !stages.includes(it.stage)) return;
      if (levels.length > 0 && !levels.includes(it.level)) return;
      if (keys.length > 0 && !keys.includes(it.key)) return;
      if (hasPlaceholder(it.input)) ctx.warn?.(`box ${i + 1} (${it.key}): still has a "<...>" placeholder; the AI sees it as written`);
      items.push(it);
    });
  }
  const limit = sel.limit === undefined ? items.length : Number(sel.limit);
  if (!Number.isInteger(limit) || limit < 1) throw new UsageError("--limit takes a whole number from 1");
  // Items another run already owns are left out before the limit, so --limit N gives N new ones.
  const fresh = items.filter((it) => {
    const by = ctx.claimed?.get(it.key);
    if (by !== undefined) ctx.skipped?.push({ key: it.key, run: by });
    return by === undefined;
  });
  return fresh.slice(0, limit);
}

/**
 * Whether a box still has one of the pack's "<...>" placeholders ("<slug: one line, ...>", "<from the plan>"): a "<"
 * then a letter, outside `code` spans, so "<, >" in an objective or `TreeMap<Integer,Integer>` is not one.
 */
export const hasPlaceholder = (box) => /<[A-Za-z][^<>\n]*>/.test(String(box).replace(/`[^`\n]*`/g, ""));

/** One filled box as an item (P3, P5, P10, P6 checkpoint or hand-made). */
function boxItem(job, box, i, ctx) {
  const where = `box ${i + 1}`;
  if (job === "P3" || job === "P5") {
    const count = Number(field(box, /^count:\s*(\d+)/m));
    const first = field(box, /^first number:\s*(\d+)/m);
    if (!Number.isInteger(count) || count < 1) throw new UsageError(`${where}: no "count: N" line`);
    if (count > (ctx.mcqMax ?? DEFAULTS.mcqMax)) throw new UsageError(`${where}: count ${count}; one request writes at most ${ctx.mcqMax ?? DEFAULTS.mcqMax} questions (one reply holds them all): split it into boxes, each with its own first number and its share of the mix`);
    if (first === undefined) throw new UsageError(`${where}: no "first number: NN" line`);
    let prefix;
    if (job === "P3") prefix = field(box, /^slug prefix:\s*(\S+)/m);
    else {
      const section = field(box, /^section:\s*aptitude-(quant|logical|verbal)\b/m);
      const topic = field(box, /^topic:\s*([a-z0-9-]+)/m);
      if (section !== undefined && topic !== undefined) prefix = `apt-${section}-${topic}-`;
    }
    if (prefix === undefined) throw new UsageError(`${where}: no slug prefix (P3: "slug prefix:"; P5: "section:" and "topic:")`);
    return { key: `${prefix}${first}`, count, stage: field(box, /^stage:\s*(S\d+)\b/m), input: box, expect: { prefix: `mcq/${prefix}` } };
  }
  if (job === "P10") {
    const set = field(box, /^contest set:\s*([a-z0-9-]+)/m);
    const letter = field(box, /^letter:\s*([A-Za-z])\b/m);
    const level = field(box, /\blevel:\s*(L[0-4])\b/m) ?? "L2";
    if (set === undefined || letter === undefined) throw new UsageError(`${where}: no "contest set:" or "letter:" line`);
    const prefix = `ct-${set}-${letter.toLowerCase()}-`;
    return { key: prefix.replace(/-$/, ""), level, stage: "contest", input: box, expect: { prefix: `problems/${prefix}` } };
  }
  // P6: a checkpoint card, or a chapter card with its PROBLEM TO WRITE.
  const level = field(box, /^level:\s*(L[0-4])\b/m) ?? "L1";
  const slug = field(box, /^slug:\s*([a-z0-9][a-z0-9-]+)\s*$/m);
  if (/^CHAPTER CARD/.test(box)) {
    if (slug === undefined) throw new UsageError(`${where}: a chapter card needs its PROBLEM TO WRITE with a "slug:" line`);
    return { key: slug, level, stage: /^CHAPTER CARD · .* · (S\d+) · /.exec(box)?.[1], input: box, expect: { folder: `problems/${slug}/` } };
  }
  const prefix = field(box, /^slug prefix:\s*(\S+)/m);
  const nth = field(box, /problem (\d+) of \d+/);
  if (prefix === undefined) throw new UsageError(`${where}: a checkpoint card needs a "slug prefix:" line`);
  // The key names the set and the problem: a card's own prefix ("chk-s1-f03-", content/incoming/inputs/), or the
  // stage's prefix ("chk-s1-") with the set's letter and the number, so the retake's problem 3 is not the first set's.
  const set = field(box, /\bset:\s*(first|retake)\b/m) ?? "first";
  const key = /-[fr]\d{2}-$/.test(prefix) ? prefix.replace(/-$/, "") : `${prefix}${set === "retake" ? "r" : "f"}${String(nth ?? i + 1).padStart(2, "0")}`;
  return { key, level, stage: field(box, /^stage:\s*(S\d+)\b/m), input: box, expect: { prefix: `problems/${prefix}` } };
}

// ---------------------------------------------------------------------------------------------------------------
// Estimates and money.

/**
 * The visible reply's tokens, from the pack's length targets (both languages) and each job's other files.
 * `problemsOnly` (P6, P10): the short editorial (SHORT_EDITORIAL, at its upper end) in place of the long one.
 */
export function visibleTokens(job, item, { problemsOnly = false } = {}) {
  const both = (words) => words * (TOKENS_PER_WORD.en + TOKENS_PER_WORD.hi);
  // The pack asks for 115% of a long editorial's target by a plain count; code blocks add about a fifth.
  const editorial = (level) => (problemsOnly ? both(SHORT_EDITORIAL.words[1]) * 1.2 : both(longWords(level) * 1.15) * 1.2);
  switch (job) {
    case "P1":
      return Math.round(editorial(item.level) + 300);
    case "P2":
      return Math.round(both((item.words ?? THIN_WORDS) * 1.1) + 6000 + (item.quiz ?? 8) * 500 + 800);
    case "P3":
      return item.count * 1500;
    case "P5":
      return item.count * 2200;
    case "P4":
      return Math.round(tokensOf(item.visualChars ?? item.input.length) * 1.1 + 600);
    case "P6":
      return Math.round(editorial(item.level) + 16000);
    case "P10":
      return Math.round(editorial(item.level) + 20000);
    case "P6b":
      return Math.round((item.rows ?? 12) * 80 + both((item.words ?? 2300) * 1.1) + (item.examples ?? 4) * 1200 + (item.quiz ?? 10) * 500 + 800);
    default:
      throw new UsageError(`no estimate for ${job}`);
  }
}

/** Expected output tokens (visible + thinking by effort) and the max_tokens to ask for. */
export function outputPlan(job, item, s) {
  const visible = visibleTokens(job, item, { problemsOnly: s.problemsOnly === true }) * (s.outputFactor ?? 1);
  const expected = Math.round(visible * (1 + (THINKING_SHARE[s.effort ?? "none"] ?? THINKING_SHARE.none)));
  const cap = s.maxTokensCap ?? DEFAULTS.maxTokensCap;
  const asked = s.maxTokens ?? Math.max(DEFAULTS.minMaxTokens, Math.ceil((expected * DEFAULTS.headroom) / 1000) * 1000);
  const maxTokens = Math.min(asked, cap);
  return { expected: Math.min(expected, maxTokens), maxTokens };
}

/**
 * The cost of one request at batch rates, before it runs: the system (cached: a share of requests write it, the rest
 * read it), the rest of the input, and the output. `worst`: no cache hit and every request at max_tokens.
 */
export function requestCost({ systemTokens, userTokens, outputTokens, maxTokens }, prices, opts = {}) {
  const ttl = opts.cacheTtl ?? DEFAULTS.cacheTtl;
  const hit = opts.cacheHitRate ?? DEFAULTS.cacheHitRate;
  const write = CACHE_WRITE[ttl];
  const system = systemTokens * (hit * prices.cache_read + (1 - hit) * prices.in * write);
  const expected = (BATCH_DISCOUNT * (system + userTokens * prices.in + outputTokens * prices.out)) / 1e6;
  const worst = (BATCH_DISCOUNT * (systemTokens * prices.in * write + userTokens * prices.in + maxTokens * prices.out)) / 1e6;
  return { usd: expected, worstUsd: worst };
}

/** What a result's usage cost at batch rates: uncached input, cache writes (by TTL), cache reads and output. */
export function usageCost(usage, prices, ttl = DEFAULTS.cacheTtl) {
  if (usage === null || usage === undefined) return 0;
  const byTtl = usage.cache_creation;
  const writes =
    byTtl !== null && byTtl !== undefined && (byTtl.ephemeral_5m_input_tokens !== undefined || byTtl.ephemeral_1h_input_tokens !== undefined)
      ? (byTtl.ephemeral_5m_input_tokens ?? 0) * CACHE_WRITE["5m"] + (byTtl.ephemeral_1h_input_tokens ?? 0) * CACHE_WRITE["1h"]
      : (usage.cache_creation_input_tokens ?? 0) * CACHE_WRITE[ttl];
  const list = (usage.input_tokens ?? 0) * prices.in + writes * prices.in + (usage.cache_read_input_tokens ?? 0) * prices.cache_read + (usage.output_tokens ?? 0) * prices.out;
  return (BATCH_DISCOUNT * list) / 1e6;
}

/** Usage summed over results. */
export function addUsage(total, usage) {
  if (usage === null || usage === undefined) return total;
  for (const k of ["input_tokens", "output_tokens", "cache_creation_input_tokens", "cache_read_input_tokens"]) total[k] = (total[k] ?? 0) + (usage[k] ?? 0);
  return total;
}

// ---------------------------------------------------------------------------------------------------------------
// The ledger: what is spent and what is pending, across runs.

export function readLedger(file) {
  const text = readIfThere(file);
  if (text === null) return { runs: {} };
  const ledger = JSON.parse(text);
  ledger.runs ??= {};
  return ledger;
}

/** Whether a ledger entry is money spent (a fetched run, or spend added by hand from the Console). */
const isSpent = (r) => r.status === "fetched" || r.status === "manual";
/** Whether a ledger entry is money that may be spent: submitted, or a submit that did not finish (it may exist). */
const isPending = (r) => !isSpent(r) && (r.status === "submitted" || r.status === "submitting" || Boolean(r.batch_id));

/**
 * Spent: the real cost of the runs fetched and what was added by hand; pending: the guarded estimate (expected times
 * the safety factor) of the runs submitted and not fetched yet, and of a submit that did not finish.
 */
export function ledgerTotals(ledger) {
  let spent = 0;
  let pending = 0;
  for (const r of Object.values(ledger.runs ?? {})) {
    if (isSpent(r)) spent += r.actual_usd ?? 0;
    else if (isPending(r)) pending += r.guard_usd ?? r.estimate_usd ?? 0;
  }
  return { spent, pending };
}

/**
 * Whether a run of `estimate` dollars may go: it, what is spent and what is pending stay within `maxUsd`. Callers pass
 * the run's guarded estimate (expected times the safety factor), so the guard errs high.
 */
export function budgetCheck(ledger, estimate, maxUsd) {
  const { spent, pending } = ledgerTotals(ledger);
  const total = spent + pending + estimate;
  const ok = Number.isFinite(maxUsd) && total <= maxUsd + 1e-9;
  return {
    ok,
    spent,
    pending,
    estimate,
    total,
    maxUsd,
    message: `${ok ? "within" : "OVER"} the budget: this run ${usd(estimate)} + spent ${usd(spent)} + pending ${usd(pending)} = ${usd(total)} ${ok ? "<=" : ">"} --max-usd ${usd(maxUsd)}`,
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Replies: the "### FILE:" blocks.

/** A delivery path the pack allows: relative, forward slashes, no "..", plain names. */
export function safePath(p) {
  if (typeof p !== "string" || p === "" || p.startsWith("/") || p.includes("\\")) return false;
  const segments = p.split("/");
  return segments.length >= 2 && segments.every((s) => /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(s) && !s.includes(".."));
}

/**
 * The files of a reply (CONTENT-PROMPTS.md P0 §10): each "### FILE: <path>" line and the fenced block under it. A
 * "(part N)" file is added to the end of the same path after a blank line (A3). A block whose fence never closes is
 * `closed: false` (the reply was cut off). Status lines (SELF-CHECK, NEXT, CONTINUES, DISAGREE) are collected; other
 * text outside the files is counted.
 */
export function parseReply(text) {
  const lines = String(text ?? "").replace(/\r\n/g, "\n").split("\n");
  const files = [];
  const status = { selfCheck: null, next: [], continues: [], disagree: [] };
  const problems = [];
  let stray = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const head = /^###\s+FILE:\s*(.+?)\s*$/.exec(line);
    if (head === null) {
      const t = line.trim();
      if (t === "") continue;
      if (/^SELF-CHECK:/.test(t)) status.selfCheck = t.replace(/^SELF-CHECK:\s*/, "");
      else if (/^NEXT:/.test(t)) status.next.push(t);
      else if (/^CONTINUES:/.test(t)) status.continues.push(t);
      else if (/^DISAGREE:/.test(t)) status.disagree.push(t);
      else stray++;
      continue;
    }
    const path = head[1].split(/\s+/)[0].replace(/^`|`$/g, "");
    const partMatch = /\(part (\d+)\)/.exec(head[1]);
    const part = partMatch === null ? 1 : Number(partMatch[1]);
    let j = i + 1;
    while (j < lines.length && lines[j].trim() === "") j++;
    const fence = /^(`{3,})([A-Za-z0-9_+-]*)\s*$/.exec(lines[j] ?? "");
    if (fence === null) {
      problems.push(`${path}: the "### FILE:" line has no fenced block under it`);
      continue;
    }
    const closing = new RegExp(`^\`{${fence[1].length},}\\s*$`);
    let k = j + 1;
    while (k < lines.length && !closing.test(lines[k])) k++;
    const closed = k < lines.length;
    const body = lines.slice(j + 1, k).join("\n");
    files.push({ path, part, lang: fence[2], content: body === "" ? "" : `${body}\n`, closed });
    i = closed ? k : lines.length;
  }
  // Parts join their file; a path given twice whole keeps the later one.
  const merged = [];
  for (const f of files) {
    const prev = merged.find((m) => m.path === f.path);
    if (prev === undefined) merged.push({ ...f });
    else if (f.part > 1) {
      prev.content = `${prev.content.replace(/\n+$/, "")}\n\n${f.content}`;
      prev.closed = prev.closed && f.closed;
    } else {
      problems.push(`${f.path}: given twice in one reply; the later one is kept`);
      Object.assign(prev, f);
    }
  }
  return { files: merged, status, problems, stray };
}

/** The language name of a file's fence, by its extension (P0 §10). */
const FENCE_LANG = { md: "markdown", json: "json", py: "python", cpp: "cpp", java: "java", c: "c", js: "javascript", sql: "sql" };
/** Files as the pack's reply shows them: a "### FILE:" line and a five-backtick fence (longer if the file has one). */
export function renderFiles(files) {
  return files
    .map(({ path, content }) => {
      const longest = Math.max(4, ...[...content.matchAll(/`{3,}/g)].map((m) => m[0].length));
      const f = "`".repeat(longest + 1);
      return `### FILE: ${path}\n${f}${FENCE_LANG[path.split(".").pop()] ?? "text"}\n${content.replace(/\n?$/, "\n")}${f}`;
    })
    .join("\n\n");
}

/** Whether `path` is one this item may write, and the unit (the item folder's name) it belongs to. */
export function pathFits(job, expect, path) {
  if (!safePath(path)) return { ok: false, why: "not a plain relative path (lowercase names, forward slashes, no ..)" };
  const top = path.split("/")[0];
  if (!JOBS[job].dirs.includes(top)) return { ok: false, why: `${job} writes only under ${JOBS[job].dirs.map((d) => `${d}/`).join(", ")}` };
  if (expect.files !== undefined && !expect.files.includes(path)) return { ok: false, why: `not one of this item's files (${expect.files.join(", ")})` };
  if (expect.folder !== undefined && !path.startsWith(expect.folder)) return { ok: false, why: `not under ${expect.folder}` };
  if (expect.prefix !== undefined && !path.startsWith(expect.prefix)) return { ok: false, why: `its folder does not start with ${expect.prefix.split("/").pop()}` };
  return { ok: true };
}

/** The unit a delivered path belongs to: the slug or chapter of its item folder. */
export const unitOf = (path) => path.split("/")[1].replace(/\.md$/, "");

/** The files a delivered item must have, by job; `files` maps the delivered paths to their text. */
export function requiredFiles(job, expect, files) {
  if (expect.files !== undefined) return expect.files;
  if (job === "P3" || job === "P5") return [];
  // P6, P10: every problem folder the reply opened (or the planned one) has the P6 set and what item.json names.
  const folders = new Set(Object.keys(files).filter((p) => p.startsWith("problems/")).map((p) => p.split("/").slice(0, 2).join("/")));
  if (expect.folder !== undefined) folders.add(expect.folder.replace(/\/$/, ""));
  const need = [];
  for (const folder of folders) {
    for (const f of ["item.json", "statement.md", "statement.hg.md", "editorial.md", "editorial.hg.md", "gen.py", "validator.py", "solutions/reference.py", "solutions/reference.cpp", "solutions/reference.java", "solutions/reference.c", "solutions/reference.js", "solutions/brute.py", "starters/starter.py", "starters/starter.cpp", "starters/starter.java", "starters/starter.c", "starters/starter.js"]) need.push(`${folder}/${f}`);
    const item = files[`${folder}/item.json`];
    if (item !== undefined) {
      try {
        const refs = [];
        const walk = (v) => {
          if (Array.isArray(v)) v.forEach(walk);
          else if (v !== null && typeof v === "object") {
            if (typeof v.$file === "string" && safePath(`x/${v.$file}`)) refs.push(`${folder}/${v.$file}`);
            else Object.values(v).forEach(walk);
          }
        };
        walk(JSON.parse(item));
        need.push(...refs);
      } catch {
        // item.json that does not parse: the validator says so.
      }
    }
  }
  return [...new Set(need)];
}

// ---------------------------------------------------------------------------------------------------------------
// Runs.

function runDir(ctx, name) {
  if (!RUN_NAME.test(String(name ?? ""))) throw new UsageError(`a run name is letters, digits, ".", "_" and "-": not "${name}"`);
  return join(ctx.runsDir, name);
}
function loadRun(ctx, name) {
  const dir = runDir(ctx, name);
  const manifest = readIfThere(join(dir, "manifest.json"));
  if (manifest === null) throw new UsageError(`no run "${name}" (no ${relative(process.cwd(), join(dir, "manifest.json"))}); plan it first (a run another session sent: plan it again here with the selection and --name of its handoff row, then recover ${name})`);
  return { dir, manifest: JSON.parse(manifest) };
}
/** Every run's manifest in the runs folder: [name, manifest]; a folder without a readable one is passed over. */
function allRuns(runsDir) {
  if (!existsSync(runsDir)) return [];
  const out = [];
  for (const e of readdirSync(runsDir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const text = readIfThere(join(runsDir, e.name, "manifest.json"));
    if (text === null) continue;
    try {
      out.push([e.name, JSON.parse(text)]);
    } catch {
      // Not a run of this script.
    }
  }
  return out.sort((a, b) => a[0].localeCompare(b[0]));
}

/**
 * The items another run of the same job already owns: key -> run. A first run (not a fix round) owns its items once it
 * went to the API (or may have); its fix rounds handle what failed, so planning them again would pay twice.
 */
export function claimedKeys(runsDir, job, except) {
  const claimed = new Map();
  for (const [name, m] of allRuns(runsDir)) {
    if (name === except || m.job !== job || m.parent || !isSent(m)) continue;
    for (const it of m.items ?? []) if (!claimed.has(it.key)) claimed.set(it.key, name);
  }
  return claimed;
}

/**
 * A run's owed long editorials, as editorial-pending.json keeps them (owner, 8 Dec 2026: "jinka editorial reh gaya unhe
 * yaad rakho"). A problems-only run owes one for each planned problem until the problem comes ("planned", then "sent"),
 * then one for each delivered problem whose item.json is not `form: "long"` ("delivered", with its slug). A run that
 * writes its editorials (P1, or P6/P10 with --allow-editorials) and the other jobs owe none; the file says why.
 */
export function pendingDoc(manifest, state, delivery, now) {
  const owed = [];
  if (manifest.mode === "problems-only") {
    for (const it of manifest.items) {
      const files = state?.items?.[it.custom_id]?.files ?? [];
      const slugs = [...new Set(files.filter((p) => p.startsWith("problems/")).map(unitOf))];
      const base = { item: it.key, custom_id: it.custom_id, stage: it.stage ?? null, level: it.level ?? null };
      if (slugs.length === 0) owed.push({ ...base, slug: null, status: isSent(manifest) ? "sent" : "planned" });
      for (const slug of slugs) {
        let item = null;
        try {
          item = JSON.parse(readIfThere(join(delivery, "problems", slug, "item.json")) ?? "null");
        } catch {
          // An item.json that does not parse: still owed; the validator says what is wrong with it.
        }
        if (item?.editorial_length?.form === "long") continue;
        owed.push({ ...base, slug, level: typeof item?.level === "string" ? item.level : base.level, status: "delivered" });
      }
    }
  }
  // A run planned before the mode existed wrote its editorials in full (P1, P6, P10) or made no problem.
  const mode = manifest.mode ?? (PROBLEM_JOBS.includes(manifest.job) || manifest.job === "P1" ? "full" : "none");
  const why = { "problems-only": `problems only (owner, 8 Dec 2026: "${OWNER_NO_EDITORIALS}")`, full: "this run writes the long editorials itself" }[mode] ?? "this job makes no problem";
  return { schema: "parikshaa.content-batch/editorial-pending@1", run: manifest.run, job: manifest.job, mode, updated_at: now.toISOString(), why, owed };
}

/** Writes a first run's editorial-pending.json from its manifest, state and delivery as they are now. */
export function writePending(dir, manifest, state, now) {
  const doc = pendingDoc(manifest, state ?? JSON.parse(readIfThere(join(dir, "state.json")) ?? "null"), join(dir, "delivery"), now);
  writeJson(join(dir, PENDING_FILE), doc);
  return doc;
}

/** Batch ids this ledger and these runs know: id -> run. */
function knownBatches(ctx) {
  const known = new Map();
  for (const [run, r] of Object.entries(readLedger(ctx.ledgerFile).runs)) if (r.batch_id) known.set(r.batch_id, run);
  for (const [name, m] of allRuns(ctx.runsDir)) if (m.batch?.id && !known.has(m.batch.id)) known.set(m.batch.id, name);
  return known;
}

const readRequests = (dir) =>
  readFileSync(join(dir, "requests.jsonl"), "utf8")
    .split("\n")
    .filter((l) => l.trim() !== "")
    .map((l) => JSON.parse(l));
const writeRequests = (dir, requests) => writeFileSync(join(dir, "requests.jsonl"), requests.map((r) => JSON.stringify(r)).join("\n") + "\n");

/** A custom_id for the n-th item: the job, a number, the item key (results come back in any order: keyed by this). */
export function customId(job, n, key) {
  const id = `${job.toLowerCase()}-${String(n).padStart(4, "0")}-${String(key).replace(/[^a-zA-Z0-9_-]+/g, "-")}`.slice(0, 64).replace(/-+$/, "");
  if (!CUSTOM_ID.test(id)) throw new UsageError(`custom_id "${id}" is not allowed`);
  return id;
}

/** One batch request: the model, the depth, the cap, the cached system and the turns. Nothing else. */
export function buildRequest({ customId: id, model, effort, maxTokens, system, messages }) {
  const params = { model, max_tokens: maxTokens, system, messages };
  if (effort !== undefined && effort !== "none") params.output_config = { effort };
  return { custom_id: id, params };
}

/** What makes a request one this script may send: the shape the batch takes, nothing it rejects. */
export function requestProblems(request) {
  const out = [];
  const p = request.params ?? {};
  if (!CUSTOM_ID.test(request.custom_id ?? "")) out.push(`custom_id "${request.custom_id}"`);
  for (const k of FORBIDDEN_PARAMS) if (k in p) out.push(`params.${k} is not sent`);
  if (typeof p.model !== "string" || p.model === "") out.push("no model");
  if (!Number.isInteger(p.max_tokens) || p.max_tokens < 1) out.push("max_tokens");
  const breakpoints = (p.system ?? []).filter((b) => b.cache_control !== undefined).length;
  if (breakpoints > MAX_CACHE_BREAKPOINTS) out.push(`${breakpoints} cache breakpoints in the system, at most ${MAX_CACHE_BREAKPOINTS}`);
  const msgs = p.messages ?? [];
  if (msgs.length === 0 || msgs[0].role !== "user") out.push("the first turn is the user's");
  if (msgs.length > 0 && msgs[msgs.length - 1].role !== "user") out.push("the last turn is the user's (no prefill)");
  return out;
}

/** Settings for a job: a flag, then the config's job entry, then the config, then this script's default. */
export function settings(job, flags, config = {}) {
  const j = config.jobs?.[job] ?? {};
  const pick = (flag, key) => flags[flag] ?? j[key] ?? config[key];
  const price = (flag, key) => {
    const v = flags[flag] ?? j.prices?.[key] ?? config.prices?.[key];
    return v === undefined ? undefined : Number(v);
  };
  const s = {
    model: pick("model", "model"),
    effort: pick("effort", "effort") ?? JOBS[job]?.effort,
    prices: { in: price("priceIn", "in"), out: price("priceOut", "out"), cache_read: price("priceCacheRead", "cache_read") },
    cacheTtl: pick("cacheTtl", "cache_ttl") ?? DEFAULTS.cacheTtl,
    cacheHitRate: Number(pick("cacheHitRate", "cache_hit_rate") ?? DEFAULTS.cacheHitRate),
    maxTokens: pick("maxTokens", "max_tokens") === undefined ? undefined : Number(pick("maxTokens", "max_tokens")),
    maxTokensCap: Number(pick("maxTokensCap", "max_tokens_cap") ?? DEFAULTS.maxTokensCap),
    outputFactor: Number(j.output_factor ?? config.output_factor ?? 1),
    safety: Number(pick("safety", "safety") ?? DEFAULTS.safety),
  };
  if (s.effort !== undefined && s.effort !== "none" && !EFFORTS.includes(s.effort)) throw new UsageError(`--effort takes ${EFFORTS.join(", ")} or none; not ${s.effort}`);
  if (!(s.cacheTtl in CACHE_WRITE)) throw new UsageError("--cache-ttl takes 5m or 1h");
  if (!(s.cacheHitRate >= 0 && s.cacheHitRate <= 1)) throw new UsageError("--cache-hit-rate takes a number from 0 to 1");
  if (s.maxTokens !== undefined && !(Number.isInteger(s.maxTokens) && s.maxTokens > 0)) throw new UsageError("--max-tokens takes a whole number");
  if (!(Number.isInteger(s.maxTokensCap) && s.maxTokensCap > 0)) throw new UsageError("--max-tokens-cap takes a whole number");
  if (!(Number.isFinite(s.safety) && s.safety >= 1)) throw new UsageError("--safety takes a number from 1 (the budget counts the expected cost times this)");
  return s;
}

function needModel(s) {
  if (typeof s.model !== "string" || !/^[A-Za-z0-9][A-Za-z0-9._:@/-]*$/.test(s.model)) throw new UsageError("give the model: --model <id> (or \"model\" in .content-batch/config.json)");
}
function needPrices(prices) {
  for (const [k, flag] of [["in", "--price-in"], ["out", "--price-out"], ["cache_read", "--price-cache-read"]]) {
    if (!(Number.isFinite(prices[k]) && prices[k] >= 0)) throw new UsageError(`give the list price ${flag} <USD per million tokens> (or "prices" in .content-batch/config.json): the estimate and the budget check need it`);
  }
}

/** The estimate of a run's requests (manifest items carry their token counts). */
export function runEstimate(items, prices, opts) {
  let total = 0;
  let worst = 0;
  const tokens = { system: 0, user: 0, output: 0, max: 0 };
  for (const it of items) {
    const c = requestCost(it.tokens, prices, opts);
    it.estimate_usd = round4(c.usd);
    total += c.usd;
    worst += c.worstUsd;
    tokens.system += it.tokens.systemTokens;
    tokens.user += it.tokens.userTokens;
    tokens.output += it.tokens.outputTokens;
    tokens.max += it.tokens.maxTokens;
  }
  return { requests: items.length, usd: round4(total), guard_usd: round4(total * (opts?.safety ?? DEFAULTS.safety)), worst_usd: round4(worst), tokens };
}

/** What the budget counts for a run: its guarded estimate (older manifests: the expected one). */
export const guardOf = (estimate) => estimate?.guard_usd ?? estimate?.usd ?? 0;
/** A run that went to the API, or may have: it has a batch id, or its submit did not finish. */
export const isSent = (manifest) => Boolean(manifest?.batch?.id) || manifest?.batch?.status === "submitting";

function estimateLines(manifest) {
  const e = manifest.estimate;
  const t = e.tokens;
  const k = (n) => `${Math.round(n / 1000).toLocaleString("en-US")}k`;
  return [
    `estimate (offline${manifest.exact ? ", input counted by the API" : ": input = characters / 3.5"}; batch = half the list price; cache ${manifest.cache_ttl}, ${Math.round(manifest.cache_hit_rate * 100)}% of system reads assumed):`,
    `  ${e.requests} requests · input ${k(t.system)} system (cached) + ${k(t.user)} other · output ~${k(t.output)} (with thinking at effort ${manifest.effort ?? "none"})`,
    `  expected ${usd(e.usd)} · guarded ${usd(guardOf(e))} (expected x ${manifest.safety ?? DEFAULTS.safety}: what the budget counts) · worst case ${usd(e.worst_usd)} (no cache hit, every request at its max_tokens)`,
    `  per request: ${usd(e.usd / Math.max(1, e.requests))} expected`,
  ];
}

// ---------------------------------------------------------------------------------------------------------------
// Commands.

/** Why P1 does not plan without --allow-editorials: the owner's words. */
export function editorialsRefusal() {
  return `P1 writes long editorials, and the owner said (8 Dec 2026): "${OWNER_NO_EDITORIALS}". So P1 does not plan unless --allow-editorials is given, and that flag is given only when the owner says so. The problems' long editorials still owed: node scripts/content-batch.mjs pending-editorials`;
}

/** The first words of problemsOnlyRules: a request whose last system block starts so is problems only. */
const PROBLEMS_ONLY_HEAD = "PROBLEMS-ONLY MODE (";
export const isProblemsOnlyRequest = (r) => {
  const system = r?.params?.system ?? [];
  return system.length > 0 && String(system[system.length - 1]?.text ?? "").startsWith(PROBLEMS_ONLY_HEAD);
};

/**
 * Why a planned run may not be sent (submit, and fix, which sends through submit), or null when it may: it would write
 * long editorials without the owner's word (8 Dec 2026). A run writes them when its job is P1, or P6 or P10 whose
 * requests are not problems only: a run planned before problems-only mode (its manifest has no `mode`), or one whose
 * requests lack the PROBLEMS-ONLY MODE block. Only a run planned with --allow-editorials goes then. A fix round has its
 * first run's manifest and system, so it is held the same way.
 */
export function editorialsGate(manifest, requests) {
  const job = manifest.job;
  if (job !== "P1" && !PROBLEM_JOBS.includes(job)) return null;
  if (manifest.selection?.["allow-editorials"] === true) return null;
  if (job !== "P1" && manifest.mode === "problems-only" && requests.length > 0 && requests.every(isProblemsOnlyRequest)) return null;
  const what =
    job === "P1"
      ? "it is a P1 run (long editorials)"
      : manifest.mode === "problems-only"
        ? `it says problems only, but ${requests.filter((r) => !isProblemsOnlyRequest(r)).length} of its requests have no PROBLEMS-ONLY MODE block, so they ask for the long editorial`
        : `its ${job} requests ask for the long editorial (it was planned ${manifest.mode === undefined ? "before problems-only mode" : `in mode "${manifest.mode}"`})`;
  const next = job === "P1" ? "The long editorials owed: node scripts/content-batch.mjs pending-editorials" : `Plan it again with this script, which plans ${job} problems only: node scripts/content-batch.mjs plan --job ${job} ... --name <a new run>`;
  return `run ${manifest.run} is not sent: ${what}, and the owner said (8 Dec 2026): "${OWNER_NO_EDITORIALS}". Nothing was sent. ${next}. Only on the owner's word: plan it with --allow-editorials`;
}

async function cmdPlan(flags, ctx) {
  const job = flags.job;
  if (!(job in JOBS)) throw new UsageError(`--job takes ${Object.keys(JOBS).join(", ")}`);
  if (job === "P1" && !flags.allowEditorials) throw new UsageError(editorialsRefusal());
  const problemsOnly = PROBLEM_JOBS.includes(job) && !flags.allowEditorials;
  const s = { ...settings(job, flags, ctx.config), problemsOnly };
  needModel(s);
  needPrices(s.prices);
  const prompts = packPrompts(ctx.packText());
  const system = systemBlocks([...jobPrompts(job, prompts), ...(problemsOnly ? [problemsOnlyRules(job)] : [])], s.cacheTtl);
  const plansDir = flags.plans === undefined ? undefined : resolvePlans(flags.plans, ctx);
  const name = flags.name ?? `${job}-${[...list(flags.stage), ...list(flags.cards)].join("-") || "sel"}-${ctx.now().toISOString().slice(0, 10)}`;
  const dir = runDir(ctx, name);
  const replace = existsSync(join(dir, "manifest.json"));
  if (replace) {
    const old = readJson(join(dir, "manifest.json"));
    if (isSent(old)) throw new UsageError(`run ${name} was submitted (${old.batch.id ? `batch ${old.batch.id}` : "its submit did not finish"}); plan a new run with --name`);
    if (!flags.force) throw new UsageError(`run ${name} exists; --force plans it again, or --name gives another`);
  }
  const skipped = [];
  const claimed = flags.again ? new Map() : claimedKeys(ctx.runsDir, job, name);
  const items = selectItems(job, flags, { ...ctx, plansDir, claimed, skipped, cardsText: job === "P6b" || job === "P6" ? ctx.cardsText() : "", warn: (w) => ctx.err(`warning: ${w}\n`), mcqMax: flags.mcqMax === undefined ? undefined : Number(flags.mcqMax) });
  if (skipped.length > 0) ctx.out(`${skippedLine(skipped)}\n`);
  if (items.length === 0) throw new UsageError(`${job}: nothing to plan for this selection (P1 skips editorials that are long already unless --all; P2 skips lessons of ${THIN_WORDS} words or more unless --all; items another run owns are skipped unless --again)`);
  if (replace) rmSync(dir, { recursive: true, force: true });
  const systemChars = system.reduce((n, b) => n + b.text.length, 0);
  const requests = [];
  const manifestItems = [];
  items.forEach((item, i) => {
    const id = customId(job, i + 1, item.key);
    const user = `${item.input.replace(/\s+$/, "")}\n\n${closingNote(job, item, { problemsOnly })}`;
    const out = outputPlan(job, item, s);
    const request = buildRequest({ customId: id, model: s.model, effort: s.effort, maxTokens: out.maxTokens, system, messages: [{ role: "user", content: user }] });
    requests.push(request);
    manifestItems.push({ custom_id: id, key: item.key, level: item.level, stage: item.stage, count: item.count, expect: item.expect, max_tokens: out.maxTokens, tokens: { systemTokens: tokensOf(systemChars), userTokens: tokensOf(user.length), outputTokens: out.expected, maxTokens: out.maxTokens } });
  });
  let exact = false;
  if (flags.exact) {
    const client = await apiClient(ctx);
    const sys = await client.messages.countTokens({ model: s.model, system, messages: [{ role: "user", content: "." }] });
    for (let i = 0; i < requests.length; i++) {
      const all = await client.messages.countTokens({ model: s.model, system, messages: requests[i].params.messages });
      manifestItems[i].tokens.systemTokens = sys.input_tokens;
      manifestItems[i].tokens.userTokens = Math.max(0, all.input_tokens - sys.input_tokens);
    }
    exact = true;
  }
  const manifest = {
    schema: "parikshaa.content-batch/run@1",
    run: name,
    job,
    round: 0,
    parent: null,
    created_at: ctx.now().toISOString(),
    model: s.model,
    effort: s.effort ?? "none",
    cache_ttl: s.cacheTtl,
    cache_hit_rate: s.cacheHitRate,
    max_tokens_cap: s.maxTokensCap,
    prices: s.prices,
    safety: s.safety,
    exact,
    again: Boolean(flags.again),
    // problems-only: P6 and P10 by default; full: P1, and P6 or P10 with --allow-editorials; none: the other jobs.
    mode: problemsOnly ? "problems-only" : PROBLEM_JOBS.includes(job) || job === "P1" ? "full" : "none",
    selection: Object.fromEntries([
      ...["stage", "level", "slugs", "chapters", "cards", "limit", "input", "plans", "all", "again"].filter((k) => flags[k] !== undefined).map((k) => [k, flags[k]]),
      ...(flags.allowEditorials ? [["allow-editorials", true]] : []),
    ]),
    items: manifestItems,
    estimate: null,
    batch: null,
  };
  const opts = { cacheTtl: s.cacheTtl, cacheHitRate: s.cacheHitRate, safety: s.safety };
  manifest.estimate = runEstimate(manifest.items, s.prices, opts);
  for (const r of requests) {
    const bad = requestProblems(r);
    if (bad.length > 0) throw new Error(`${r.custom_id}: ${bad.join("; ")}`);
  }
  mkdirSync(dir, { recursive: true });
  writeRequests(dir, requests);
  writeJson(join(dir, "manifest.json"), manifest);
  const pending = writePending(dir, manifest, null, ctx.now());
  const where = relative(process.cwd(), dir) || dir;
  ctx.out(`planned ${requests.length} ${job} request${requests.length === 1 ? "" : "s"} in ${where} (model ${s.model}, effort ${manifest.effort}, max_tokens ${Math.min(...manifestItems.map((m) => m.max_tokens))}-${Math.max(...manifestItems.map((m) => m.max_tokens))})\n`);
  for (const l of estimateLines(manifest)) ctx.out(`${l}\n`);
  if (problemsOnly) for (const l of problemsOnlyLines(job, items, manifest, s, opts, pending)) ctx.out(`${l}\n`);
  else if (manifest.mode === "full") ctx.out(`--allow-editorials: this run writes long editorials, which the owner stopped on 8 Dec 2026 ("${OWNER_NO_EDITORIALS}"); send it only on the owner's word\n`);
  ctx.out(`${budgetLine(ctx, guardOf(manifest.estimate), flags.maxUsd)}\n`);
  ctx.out(`next: node scripts/content-batch.mjs submit ${name} --max-usd <N> --dry-run, then without --dry-run\n`);
  return 0;
}

/**
 * What plan says about a problems-only run: the decision, and one problem's estimate (the run's average) next to what
 * it would be with the long editorial.
 */
function problemsOnlyLines(job, items, manifest, s, opts, pending) {
  const n = Math.max(1, items.length);
  const k = (x) => `${Math.round(x / 1000).toLocaleString("en-US")}k`;
  const long = items.map((it) => outputPlan(job, it, { ...s, problemsOnly: false }));
  const longTokens = long.reduce((sum, o) => sum + o.expected, 0) / n;
  const longUsd = long.reduce((sum, o, i) => sum + requestCost({ ...manifest.items[i].tokens, outputTokens: o.expected, maxTokens: o.maxTokens }, s.prices, opts).usd, 0) / n;
  const e = manifest.estimate;
  const [low, high] = SHORT_EDITORIAL.words;
  return [
    `problems only (owner, 8 Dec 2026: "${OWNER_NO_EDITORIALS}"): each problem in full with a short standard editorial (${low}-${high} words a language); ${pending.owed.length} long editorial${pending.owed.length === 1 ? "" : "s"} owed (${PENDING_FILE}; node scripts/content-batch.mjs pending-editorials)`,
    `  per problem: ~${k(e.tokens.output / n)} output tokens expected (with thinking), max_tokens ${k(e.tokens.max / n)}; ${usd(e.usd / n)} expected, ${usd(guardOf(e) / n)} guarded (with the long editorial: ~${k(longTokens)} tokens, ${usd(longUsd)} expected)`,
  ];
}

/** The items plan left out because another run owns them, by run. */
function skippedLine(skipped) {
  const byRun = new Map();
  for (const s of skipped) byRun.set(s.run, (byRun.get(s.run) ?? 0) + 1);
  return `skipped ${skipped.length} item${skipped.length === 1 ? "" : "s"} another run already owns (${[...byRun].map(([run, n]) => `${n} in ${run}`).join(", ")}): their fix rounds handle what failed; --again plans them anyway`;
}

function budgetLine(ctx, estimate, maxUsd) {
  const ledger = readLedger(ctx.ledgerFile);
  if (maxUsd === undefined) {
    const { spent, pending } = ledgerTotals(ledger);
    return `budget: spent ${usd(spent)}, pending ${usd(pending)} (give --max-usd N to check this run against it)`;
  }
  return `budget: ${budgetCheck(ledger, estimate, Number(maxUsd)).message}`;
}

function resolvePlans(value, ctx) {
  const asRun = join(ctx.runsDir, value, "delivery", "plans");
  if (RUN_NAME.test(value) && existsSync(asRun)) return asRun;
  const p = resolve(value);
  return existsSync(join(p, "plans")) ? join(p, "plans") : existsSync(join(p, "delivery", "plans")) ? join(p, "delivery", "plans") : p;
}

async function cmdEstimate(name, flags, ctx) {
  const { dir, manifest } = loadRun(ctx, name);
  const s = settings(manifest.job, { ...flags, model: manifest.model }, ctx.config);
  const prices = { in: s.prices.in ?? manifest.prices.in, out: s.prices.out ?? manifest.prices.out, cache_read: s.prices.cache_read ?? manifest.prices.cache_read };
  needPrices(prices);
  const safety = flags.safety === undefined ? (manifest.safety ?? DEFAULTS.safety) : s.safety;
  const opts = { cacheTtl: manifest.cache_ttl, cacheHitRate: flags.cacheHitRate === undefined ? manifest.cache_hit_rate : Number(flags.cacheHitRate), safety };
  const changed = { ...manifest, prices, safety, cache_hit_rate: opts.cacheHitRate, estimate: runEstimate(manifest.items, prices, opts) };
  if (!isSent(manifest)) writeJson(join(dir, "manifest.json"), changed);
  for (const l of estimateLines(changed)) ctx.out(`${l}\n`);
  ctx.out(`${budgetLine(ctx, guardOf(changed.estimate), flags.maxUsd)}\n`);
  return 0;
}

/** What to say when a run's submit did not finish: the batch may exist and be billed. */
function submittingMessage(name, manifest) {
  return `run ${name}: its submit started at ${manifest.batch.started_at} and did not finish, so the batch may exist and be billed. Do not submit it again: node scripts/content-batch.mjs recover ${name} looks for it in the account (--batch <id> takes one you know; --not-created clears the run when you are sure none was made)`;
}

/** The line for docs/LEARN-HANDOFF.md: run, job and selection, batch id, money. No model name, no key. */
export function handoffLine(manifest, status, date) {
  const sel = Object.entries(manifest.selection ?? {})
    .map(([k, v]) => (v === true ? `--${k}` : `--${k} ${v}`))
    .join(" ");
  const what = `${manifest.parent ? `${manifest.job} fix round ${manifest.round} of ${manifest.parent}` : `--job ${manifest.job} ${sel}`.trim()}${manifest.mode === "problems-only" ? " (problems only: long editorials owed)" : ""}`;
  const money = [`expected ${usd(manifest.estimate?.usd ?? 0)}`, `guarded ${usd(guardOf(manifest.estimate))}`, ...(manifest.actual_usd === undefined ? [] : [`actual ${usd(manifest.actual_usd)}`])].join(", ");
  return `| ${date} | ${manifest.run} | ${what} | ${manifest.batch?.id ?? "-"} | ${manifest.items.length} requests | ${money} | ${status} |`;
}

function printHandoff(ctx, manifest, status) {
  ctx.out(`handoff (copy this row into docs/LEARN-HANDOFF.md, so a new session knows the batch and the money): ${handoffLine(manifest, status, ctx.now().toISOString().slice(0, 10))}\n`);
}

/**
 * Sends a planned run as one batch, when the budget allows; --dry-run prints what would go. The create call is made
 * once (no SDK retries: it carries no idempotency key, so a retry after a lost answer would make a second, billed
 * batch), and the run is marked "submitting" before it: a call that fails without a clear "no" leaves that mark, and
 * the run waits for `recover`.
 */
async function cmdSubmit(name, flags, ctx) {
  const { dir, manifest } = loadRun(ctx, name);
  if (manifest.batch?.status === "submitting") throw new UsageError(submittingMessage(name, manifest));
  if (manifest.batch?.id) throw new UsageError(`run ${name} is already submitted (batch ${manifest.batch.id}); status or fetch it`);
  if (flags.model !== undefined && flags.model !== manifest.model) throw new UsageError(`run ${name} was planned for another model; plan it again with --model`);
  if (flags.maxUsd === undefined) throw new UsageError("submit needs --max-usd N: the most this run, the runs pending and the money spent may add up to");
  const requests = readRequests(dir);
  for (const r of requests) {
    const bad = requestProblems(r);
    if (bad.length > 0) throw new UsageError(`${r.custom_id}: ${bad.join("; ")}`);
  }
  const held = editorialsGate(manifest, requests);
  if (held !== null) throw new UsageError(held);
  const bytes = Buffer.byteLength(JSON.stringify({ requests }));
  if (requests.length > BATCH_LIMITS.requests || bytes > BATCH_LIMITS.bytes) throw new UsageError(`a batch holds at most ${BATCH_LIMITS.requests} requests and ${BATCH_LIMITS.bytes / 1024 / 1024} MB; this run has ${requests.length} and ${(bytes / 1024 / 1024).toFixed(1)} MB: plan smaller runs (--limit)`);
  const ledger = readLedger(ctx.ledgerFile);
  const guard = guardOf(manifest.estimate);
  const check = budgetCheck(ledger, guard, Number(flags.maxUsd));
  // Items another run took since this one was planned (a fix round's items are its first run's own).
  const claimed = manifest.parent || manifest.again ? new Map() : claimedKeys(ctx.runsDir, manifest.job, name);
  const overlap = manifest.items.filter((it) => claimed.has(it.key));
  const first = requests[0].params;
  const sys = first.system ?? [];
  const lines = [
    `run ${name}: ${requests.length} requests, ${(bytes / 1024 / 1024).toFixed(2)} MB, model ${first.model}, effort ${first.output_config?.effort ?? "(model default)"}, max_tokens ${Math.min(...requests.map((r) => r.params.max_tokens))}-${Math.max(...requests.map((r) => r.params.max_tokens))}`,
    `system: ${sys.length} blocks (${sys.map((b) => `${b.text.length} chars${b.cache_control ? `, cached ${b.cache_control.ttl ?? "5m"}` : ""}`).join("; ")}); the same in every request`,
    `turns: ${requests.map((r) => r.params.messages.length).reduce((a, b) => Math.max(a, b), 0)} at most; first request ${requests[0].custom_id}: "${String(first.messages[first.messages.length - 1].content).slice(0, 120).replace(/\n/g, " ")} ..."`,
    `money: expected ${usd(manifest.estimate.usd)}, guarded ${usd(guard)} (the budget counts the guarded figure)`,
    `budget: ${check.message}`,
  ];
  for (const l of lines) ctx.out(`${l}\n`);
  if (overlap.length > 0) {
    ctx.out(`refused: ${overlap.length} item${overlap.length === 1 ? "" : "s"} of this run went in another run since it was planned (${overlap.slice(0, 5).map((it) => `${it.key} in ${claimed.get(it.key)}`).join(", ")}${overlap.length > 5 ? ", ..." : ""}); plan it again (it skips them), or plan with --again to pay for them twice; nothing was sent\n`);
    return 1;
  }
  if (!check.ok) {
    ctx.out("refused: the budget would be passed; nothing was sent\n");
    return 1;
  }
  if (flags.dryRun) {
    ctx.out("dry run: nothing was sent\n");
    return 0;
  }
  const client = await apiClient(ctx);
  const startedAt = ctx.now().toISOString();
  manifest.batch = { status: "submitting", started_at: startedAt };
  writeJson(join(dir, "manifest.json"), manifest);
  const marked = readLedger(ctx.ledgerFile);
  marked.runs[name] = { job: manifest.job, round: manifest.round ?? 0, requests: requests.length, estimate_usd: manifest.estimate.usd, guard_usd: guard, status: "submitting", started_at: startedAt };
  writeJson(ctx.ledgerFile, marked);
  let batch;
  try {
    batch = await client.messages.batches.create({ requests }, { maxRetries: 0, timeout: CREATE_TIMEOUT_MS });
  } catch (e) {
    const said = String(e?.message ?? e).split("\n")[0];
    if (typeof e?.status === "number" && e.status < 500) {
      // The API answered and said no: no batch was made.
      manifest.batch = null;
      writeJson(join(dir, "manifest.json"), manifest);
      const l = readLedger(ctx.ledgerFile);
      delete l.runs[name];
      writeJson(ctx.ledgerFile, l);
      throw new UsageError(`API error ${e.status}: ${said}. No batch was created and nothing is billed; fix the cause, then submit again`);
    }
    const why = typeof e?.status === "number" ? `API error ${e.status}` : /^APIConnection/.test(e?.constructor?.name ?? "") ? "no answer from the API" : "the submit stopped";
    throw new UsageError(`${why} (${said}). The batch MAY have been created: do not submit again. Wait a minute, then run: node scripts/content-batch.mjs recover ${name} (it looks for the batch in the account and attaches it). If the error says the network or proxy refused the API's host, nothing left this machine: recover ${name} --not-created clears the run. Until then the ledger counts it as pending`);
  }
  manifest.batch = { id: batch.id, created_at: batch.created_at ?? startedAt, processing_status: batch.processing_status ?? "in_progress" };
  manifest.submitted_at = ctx.now().toISOString();
  writeJson(join(dir, "manifest.json"), manifest);
  const after = readLedger(ctx.ledgerFile);
  after.runs[name] = { job: manifest.job, round: manifest.round ?? 0, batch_id: batch.id, requests: requests.length, estimate_usd: manifest.estimate.usd, guard_usd: guard, status: "submitted", submitted_at: manifest.submitted_at };
  writeJson(ctx.ledgerFile, after);
  if (!manifest.parent) writePending(dir, manifest, null, ctx.now());
  ctx.out(`submitted: batch ${batch.id} (${batch.processing_status ?? "in_progress"}); next: node scripts/content-batch.mjs status ${name}\n`);
  printHandoff(ctx, manifest, "submitted");
  return 0;
}

async function cmdStatus(name, ctx) {
  const { dir, manifest } = loadRun(ctx, name);
  if (manifest.batch?.status === "submitting") throw new UsageError(submittingMessage(name, manifest));
  if (!manifest.batch?.id) throw new UsageError(`run ${name} is not submitted yet`);
  const client = await apiClient(ctx);
  const batch = await apiCall(() => client.messages.batches.retrieve(manifest.batch.id));
  manifest.batch.processing_status = batch.processing_status;
  manifest.batch.request_counts = batch.request_counts;
  manifest.batch.ended_at = batch.ended_at ?? null;
  writeJson(join(dir, "manifest.json"), manifest);
  const c = batch.request_counts ?? {};
  ctx.out(`run ${name}: batch ${batch.id} ${batch.processing_status}; processing ${c.processing ?? 0}, succeeded ${c.succeeded ?? 0}, errored ${c.errored ?? 0}, canceled ${c.canceled ?? 0}, expired ${c.expired ?? 0}${batch.ended_at ? `; ended ${batch.ended_at}` : batch.expires_at ? `; expires ${batch.expires_at}` : ""}\n`);
  if (batch.processing_status === "ended") ctx.out(`next: node scripts/content-batch.mjs fetch ${name}\n`);
  return 0;
}

/** The first run of a chain (a fix round's files go into its delivery). */
function rootOf(ctx, manifest) {
  return manifest.parent ? loadRun(ctx, manifest.parent) : { dir: runDir(ctx, manifest.run), manifest };
}

/** Results to files: each reply's files in the delivery, keyed by custom_id; the cost in the ledger. */
async function cmdFetch(name, flags, ctx) {
  const { dir, manifest } = loadRun(ctx, name);
  if (manifest.batch?.status === "submitting") throw new UsageError(submittingMessage(name, manifest));
  if (!manifest.batch?.id) throw new UsageError(`run ${name} is not submitted yet`);
  if (manifest.fetched_at && !flags.force) throw new UsageError(`run ${name} was fetched at ${manifest.fetched_at}; --force fetches it again`);
  const client = await apiClient(ctx);
  let batch = await apiCall(() => client.messages.batches.retrieve(manifest.batch.id));
  while (batch.processing_status !== "ended" && flags.wait) {
    const c = batch.request_counts ?? {};
    ctx.err(`batch ${batch.id} ${batch.processing_status}: ${c.processing ?? "?"} processing; next look in ${flags.pollSeconds ?? 60} s\n`);
    await ctx.sleep(Number(flags.pollSeconds ?? 60) * 1000);
    batch = await apiCall(() => client.messages.batches.retrieve(manifest.batch.id));
  }
  if (batch.processing_status !== "ended") {
    ctx.out(`run ${name}: batch ${batch.id} is ${batch.processing_status}; fetch again later (or --wait)\n`);
    return 3;
  }
  const root = rootOf(ctx, manifest);
  const delivery = join(root.dir, "delivery");
  const byId = new Map(manifest.items.map((it) => [it.custom_id, it]));
  const rootItems = new Map(root.manifest.items.map((it) => [it.custom_id, it]));
  const statePath = join(root.dir, "state.json");
  const state = JSON.parse(readIfThere(statePath) ?? '{"items":{}}');
  const report = { run: name, batch_id: batch.id, fetched_at: ctx.now().toISOString(), counts: {}, items: {}, usage: {}, cost_usd: 0, unknown: [] };
  const prices = manifest.prices;
  mkdirSync(join(dir, "replies"), { recursive: true });
  const stream = await apiCall(() => client.messages.batches.results(batch.id));
  for await (const result of stream) {
    const id = result.custom_id;
    const item = byId.get(id);
    if (item === undefined) {
      // Not one of this run's requests (a run planned again with other items): its reply is kept and its cost counted.
      report.unknown.push(id);
      if (result.result?.type === "succeeded") {
        const message = result.result.message;
        report.cost_usd += usageCost(message.usage, prices, manifest.cache_ttl);
        addUsage(report.usage, message.usage);
        if (CUSTOM_ID.test(String(id))) writeFileSync(join(dir, "replies", `${id}.md`), (message.content ?? []).filter((b) => b.type === "text").map((b) => b.text).join("\n"));
      }
      continue;
    }
    const expect = (rootItems.get(id) ?? item).expect;
    const r = { key: item.key, status: result.result?.type ?? "unknown", files: [], missing: [], problems: [] };
    report.items[id] = r;
    if (result.result?.type === "succeeded") {
      const message = result.result.message;
      r.stop_reason = message.stop_reason;
      r.usage = message.usage;
      r.cost_usd = round4(usageCost(message.usage, prices, manifest.cache_ttl));
      report.cost_usd += r.cost_usd;
      addUsage(report.usage, message.usage);
      const text = (message.content ?? []).filter((b) => b.type === "text").map((b) => b.text).join("\n");
      writeFileSync(join(dir, "replies", `${id}.md`), text);
      if (message.stop_reason === "refusal") {
        r.status = "refused";
        r.refusal = message.stop_details ?? null;
      } else {
        if (message.stop_reason === "max_tokens") r.status = "truncated";
        const parsed = parseReply(text);
        r.problems.push(...parsed.problems);
        r.self_check = parsed.status.selfCheck;
        if (parsed.status.disagree.length > 0) r.disagree = parsed.status.disagree;
        if (parsed.status.next.length + parsed.status.continues.length > 0) r.problems.push(`the reply asked for "continue" (${[...parsed.status.next, ...parsed.status.continues].join(" / ")}); the missing files go in a fix round`);
        if (parsed.stray > 0) r.problems.push(`${parsed.stray} lines of text outside the files`);
        for (const f of parsed.files) {
          if (!f.closed) {
            r.problems.push(`${f.path}: cut off (its fence never closes); not written`);
            r.cut = f.path;
            continue;
          }
          const fit = pathFits(manifest.job, expect, f.path);
          if (!fit.ok) {
            r.problems.push(`${f.path}: not written: ${fit.why}`);
            continue;
          }
          const owner = Object.entries(state.items).find(([other, s]) => other !== id && (s.files ?? []).includes(f.path));
          if (owner !== undefined) {
            r.problems.push(`${f.path}: not written: ${owner[0]} delivered it already`);
            continue;
          }
          const to = join(delivery, ...f.path.split("/"));
          if (manifest.parent && existsSync(to)) {
            const keep = join(dir, "replaced", ...f.path.split("/"));
            mkdirSync(dirname(keep), { recursive: true });
            cpSync(to, keep);
          }
          mkdirSync(dirname(to), { recursive: true });
          writeFileSync(to, f.content);
          r.files.push(f.path);
        }
      }
    } else if (result.result?.type === "errored") {
      const e = result.result.error?.error ?? result.result.error ?? {};
      r.error = { type: e.type ?? "error", message: e.message ?? "" };
    }
    const s = (state.items[id] ??= { key: item.key, files: [], rounds: [] });
    s.files = [...new Set([...(s.files ?? []), ...r.files])];
    s.rounds.push({ run: name, status: r.status, stop_reason: r.stop_reason ?? null, cost_usd: r.cost_usd ?? 0 });
    s.status = r.status;
  }
  // Each item's missing files, now that every reply is in.
  for (const [id, r] of Object.entries(report.items)) {
    const s = state.items[id];
    const files = Object.fromEntries((s.files ?? []).map((p) => [p, readIfThere(join(delivery, ...p.split("/"))) ?? ""]));
    const expect = (rootItems.get(id) ?? byId.get(id)).expect;
    r.missing = requiredFiles(manifest.job, expect, files).filter((p) => !(p in files));
    s.missing = r.missing;
  }
  for (const id of byId.keys()) if (!(id in report.items)) report.items[id] = { key: byId.get(id).key, status: "no result", files: [], missing: [], problems: ["the batch returned nothing for it"] };
  for (const r of Object.values(report.items)) report.counts[r.status] = (report.counts[r.status] ?? 0) + 1;
  report.cost_usd = round4(report.cost_usd);
  writeJson(join(dir, "report.json"), report);
  writeJson(statePath, state);
  manifest.fetched_at = report.fetched_at;
  manifest.batch.processing_status = "ended";
  manifest.actual_usd = report.cost_usd;
  writeJson(join(dir, "manifest.json"), manifest);
  // The first run's owed editorials, now with the slugs that came (a fix round's files are the first run's too).
  const pending = writePending(root.dir, manifest.parent ? root.manifest : manifest, state, ctx.now());
  const ledger = readLedger(ctx.ledgerFile);
  ledger.runs[name] = { ...(ledger.runs[name] ?? { job: manifest.job, batch_id: batch.id, estimate_usd: manifest.estimate.usd }), status: "fetched", actual_usd: report.cost_usd, usage: report.usage, fetched_at: report.fetched_at };
  writeJson(ctx.ledgerFile, ledger);
  const outTokens = report.usage.output_tokens ?? 0;
  const expectedOut = manifest.items.filter((it) => report.items[it.custom_id]?.usage).reduce((n, it) => n + it.tokens.outputTokens, 0);
  ctx.out(`run ${name}: ${Object.entries(report.counts).map(([k, n]) => `${n} ${k}`).join(", ")}; cost ${usd(report.cost_usd)} (estimate was ${usd(manifest.estimate.usd)})\n`);
  if (expectedOut > 0) ctx.out(`output tokens: ${outTokens.toLocaleString("en-US")}, ${(outTokens / expectedOut).toFixed(2)} times the estimate (set "output_factor" for ${manifest.job} in the config to match)\n`);
  if (report.unknown.length > 0) ctx.out(`${report.unknown.length} result${report.unknown.length === 1 ? "" : "s"} not of this run's requests (${report.unknown.slice(0, 3).join(", ")}${report.unknown.length > 3 ? ", ..." : ""}): cost counted, replies kept in replies/, files not written\n`);
  if (pending.mode === "problems-only") ctx.out(`long editorials owed by ${root.manifest.run}: ${pending.owed.length} (${pending.owed.filter((o) => o.status === "delivered").length} problems delivered; ${PENDING_FILE}; node scripts/content-batch.mjs pending-editorials)\n`);
  ctx.out(`files in ${relative(process.cwd(), delivery) || delivery}; next: node scripts/content-batch.mjs check ${root.manifest.run}\n`);
  printHandoff(ctx, manifest, "fetched");
  return 0;
}

// ---------------------------------------------------------------------------------------------------------------
// check: the pack's gates on the delivery (Hissa C), dry run only.

/** Runs one of the repo's scripts and gives its exit code and output. */
function runScript(script, args) {
  const r = spawnSync(process.execPath, [join(ROOT, "scripts", script), ...args], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
  return { status: r.status ?? 2, stdout: r.stdout ?? "", stderr: r.stderr ?? "" };
}

const parseJsonOut = (r, what) => {
  try {
    return JSON.parse(r.stdout);
  } catch {
    throw new UsageError(`${what} did not give its report (exit ${r.status}): ${(r.stderr || r.stdout).trim().split("\n").slice(-3).join(" / ") || "no output"}${/npm run build|dist/.test(r.stderr + r.stdout) ? "" : ' (has "npm run build" run?)'}`);
  }
};

/**
 * Each unit's (slug's or chapter's) problems from the job's gates: Map unit -> { messages, warnings }, and the run-level
 * messages (`globals`) that name no unit. A gate's whole-delivery message that names a folder of the delivery goes on
 * that folder's unit only, so one bad reply never fails (and re-buys) the others.
 */
export function gateResults(job, delivery, opts) {
  const tool = opts.runTool ?? runScript;
  const units = new Map();
  const unit = (u) => {
    if (!units.has(u)) units.set(u, { messages: [], warnings: [] });
    return units.get(u);
  };
  const globals = [];
  const there = (sub) => existsSync(join(delivery, sub));
  const runFlags = opts.runCode ? (opts.unsafeLocal ? ["--unsafe-local"] : []) : ["--no-run"];
  /** A gate's global message: on the unit whose delivery folder it names (`owner` for P6b's scratch item), or run-level. */
  const placeGlobal = (message, sub, owner) => {
    const m = sub === undefined ? null : new RegExp(`delivery/${sub}/([A-Za-z0-9][A-Za-z0-9._-]*)`).exec(message);
    const u = owner ?? (m === null ? undefined : m[1].replace(/\.(md|json)$/, ""));
    if (u === undefined) globals.push(message);
    else unit(u).messages.push(message);
  };
  const validator = (folder, label, prefix = "", sub = undefined, owner = undefined) => {
    const r = tool("content-validate.mjs", [folder, "--json", ...runFlags]);
    if (r.status === 2) throw new UsageError(`content-validate.mjs: ${(r.stderr || r.stdout).trim().split("\n").slice(-2).join(" / ")}`);
    const j = parseJsonOut(r, "content-validate.mjs");
    for (const g of j.global ?? []) placeGlobal(`${owner === undefined ? "" : prefix}validator: ${g}`, sub, owner);
    for (const it of j.items ?? []) {
      const u = label(it);
      unit(u).messages.push(...(it.errors ?? []).map((m) => `${prefix}${m}`));
      unit(u).warnings.push(...(it.warnings ?? []).map((m) => `${prefix}${m}`));
    }
  };
  if (job === "P1" || job === "P2") {
    const sub = job === "P1" ? "editorials" : "lessons";
    const main = job === "P1" ? "editorial.md" : "lesson.md";
    if (there(sub)) {
      // Intake takes each delivery folder by name: a folder without its main file (a reply cut off or misnamed) fails
      // its own item here, instead of a whole-delivery error on every item (or "no delivery found" stopping check).
      const folders = readdirSync(join(delivery, sub), { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith(".")).map((e) => e.name).sort();
      const ready = [];
      for (const f of folders) {
        if (existsSync(join(delivery, sub, f, main))) ready.push(join(delivery, sub, f));
        else unit(f).messages.push(`no ${main}, so the intake gates did not read this folder`);
      }
      const r = ready.length === 0 ? { status: 0, stdout: '{"global":[],"reports":[]}', stderr: "" } : tool("content-intake.mjs", [...ready, "--dry-run", "--json"]);
      if (r.status === 2) throw new UsageError(`content-intake.mjs: ${(r.stderr || r.stdout).trim().split("\n").slice(-2).join(" / ")}`);
      const j = parseJsonOut(r, "content-intake.mjs");
      for (const g of j.global ?? []) if (!g.startsWith("G6 (not from this intake)")) placeGlobal(`intake: ${g}`, sub);
      for (const rep of j.reports ?? []) {
        const u = unit(rep.slug);
        for (const [gate, list] of Object.entries(rep.gates ?? {})) for (const m of list) u.messages.push(`${gate}: ${m}`);
        u.warnings.push(...(rep.warnings ?? []), ...(rep.notes ?? []));
        if (rep.status === "UNCHANGED") u.warnings.push("unchanged: the delivery is the same as the content now");
      }
    }
  } else if (job === "P4") {
    if (there("markers")) {
      const r = tool("content-marker-patch.mjs", [join(delivery, "markers"), ...(opts.unsafeLocal ? ["--unsafe-local"] : [])]);
      if (r.status === 2) throw new UsageError(`content-marker-patch.mjs: ${(r.stderr || r.stdout).trim().split("\n").slice(-2).join(" / ")}`);
      let current = null;
      for (const line of r.stdout.split("\n")) {
        const m = /^(PASS|FAIL) (\S+?):?(?: (.*))?$/.exec(line);
        if (m !== null) {
          const slug = m[2].includes("/") ? (/markers\/([^/]+)\/patch\.json/.exec(m[2])?.[1] ?? m[2]) : m[2];
          current = unit(slug);
          if (m[1] === "FAIL" && m[3] !== undefined && !/^v\d/.test(m[3])) current.messages.push(m[3]);
          if (m[1] === "FAIL" && (m[3] === undefined || /^v\d/.test(m[3]))) current.failed = true;
          continue;
        }
        const sub = /^\s+(warning: )?(.+)$/.exec(line);
        if (sub !== null && current !== null) (sub[1] ? current.warnings : current.messages).push(sub[2]);
      }
      for (const u of units.values()) if (u.failed && u.messages.length === 0) u.messages.push("the patch failed (see content-marker-patch.mjs)");
    }
  } else if (job === "P3" || job === "P5") {
    if (there("mcq")) validator(join(delivery, "mcq"), (it) => it.slug, "", "mcq");
  } else if (job === "P6" || job === "P10") {
    if (there("problems")) {
      validator(join(delivery, "problems"), (it) => it.slug, "", "problems");
      const r = tool("content-editorial-depth.mjs", [join(delivery, "problems"), "--strict", "--json"]);
      if (r.status === 2) throw new UsageError(`content-editorial-depth.mjs: ${(r.stderr || r.stdout).trim().split("\n").slice(-2).join(" / ")}`);
      const j = parseJsonOut(r, "content-editorial-depth.mjs");
      for (const rep of j.reports ?? []) {
        const u = unit(rep.slug);
        u.messages.push(...(rep.errors ?? []).map((e) => `depth: ${e}`));
        for (const l of rep.languages ?? []) {
          u.messages.push(...[...(l.errors ?? []), ...(l.notes ?? [])].map((e) => `depth ${l.lang}: ${e}`));
          u.warnings.push(...(l.warnings ?? []).map((w) => `depth ${l.lang}: ${w}`));
        }
      }
    }
  } else if (job === "P6b") {
    const cards = chapterCards(opts.cardsText ?? "");
    for (const c of opts.units ?? []) {
      const u = unit(c);
      const plan = readIfThere(join(delivery, "plans", `${c}.md`));
      if (plan !== null && cards.has(c)) u.messages.push(...checkPlan(plan, cards.get(c).text).map((m) => `plans/${c}.md: ${m}`));
      if (!existsSync(join(delivery, "lessons", c, "lesson.md"))) continue;
      const scratch = mkdtempSync(join(tmpdir(), "content-batch-"));
      try {
        const out = join(scratch, c);
        // A new chapter's lesson: the writer kit made into the item (Hissa C, P6b), then the validator's schema and rules.
        const r = tool("content-from-docs.mjs", [join(delivery, "lessons", c), "--no-base", "--out", out]);
        if (r.status === 2) throw new UsageError(`content-from-docs.mjs: ${(r.stderr || r.stdout).trim().split("\n").slice(-2).join(" / ")}`);
        const said = `${r.stdout}\n${r.stderr}`.split("\n").map((l) => l.trim()).filter((l) => l !== "" && !/^wrote /.test(l));
        u.warnings.push(...said.filter((l) => /^warning: /.test(l)).map((l) => `lessons/${c}: converter ${l}`));
        if (r.status !== 0) {
          u.messages.push(...said.filter((l) => !/^warning: /.test(l)).map((l) => `lessons/${c}: converter: ${l.replace(/^FAIL /, "")}`));
          continue;
        }
        validator(out, () => c, `lessons/${c}: `, undefined, c);
      } finally {
        rmSync(scratch, { recursive: true, force: true });
      }
    }
  }
  return { units, globals };
}

/** The verdict per request: the gates' messages by unit, missing files, no reply. */
async function cmdCheck(name, flags, ctx) {
  const { manifest: own } = loadRun(ctx, name);
  const { dir, manifest } = rootOf(ctx, own);
  const state = JSON.parse(readIfThere(join(dir, "state.json")) ?? "null");
  if (state === null) throw new UsageError(`run ${manifest.run} has no results yet: fetch it first`);
  const delivery = join(dir, "delivery");
  const job = manifest.job;
  const unitsOf = (id) => {
    const s = state.items[id];
    const fromFiles = (s?.files ?? []).map(unitOf);
    const planned = manifest.items.find((it) => it.custom_id === id);
    const fixed = planned?.expect?.files?.map(unitOf) ?? (planned?.expect?.folder ? [unitOf(planned.expect.folder)] : []);
    return [...new Set([...fixed, ...fromFiles])];
  };
  const allUnits = [...new Set(manifest.items.flatMap((it) => unitsOf(it.custom_id)))];
  const { units, globals } = gateResults(job, delivery, { runTool: ctx.runTool, runCode: flags.runCode, unsafeLocal: flags.unsafeLocal, units: allUnits, cardsText: job === "P6b" ? ctx.cardsText() : "" });
  // The gates name the field or line; the file or folder goes in front (P6b's messages carry their own).
  const fileOf = (u) => ({ P1: `editorials/${u}: `, P2: `lessons/${u}: `, P3: `mcq/${u}/item.json: `, P4: `markers/${u}/patch.json: `, P5: `mcq/${u}/item.json: `, P6: `problems/${u}: `, P10: `problems/${u}: `, P6b: "" })[job];
  const roundsSeen = Object.values(state.items).flatMap((s) => s.rounds ?? []).length;
  const check = { run: manifest.run, job, checked_at: ctx.now().toISOString(), rounds_seen: roundsSeen, globals, items: {}, totals: {} };
  for (const it of manifest.items) {
    const s = state.items[it.custom_id];
    const entry = { key: it.key, verdict: "PASS", messages: [], warnings: [], units: [] };
    if (s === undefined || (s.files ?? []).length === 0) {
      entry.verdict = s?.status === "refused" ? "REFUSED" : "NO_REPLY";
      entry.messages.push(s === undefined ? "no result yet" : `no files: ${s.status}${s.status === "truncated" ? " (cut off before the first file closed)" : ""}`);
    } else {
      for (const m of s.missing ?? []) entry.messages.push(`${m}: missing${s.status === "truncated" ? ": the reply stopped at the length limit before this file; send it whole" : ""}`);
      if (job === "P3" || job === "P5") {
        const got = (s.files ?? []).length;
        if (it.count !== undefined && got < it.count) entry.messages.push(`only ${got} of the ${it.count} questions came; send the rest (numbers going on from the last one)`);
      }
      for (const u of unitsOf(it.custom_id)) {
        const g = units.get(u) ?? { messages: [], warnings: [] };
        entry.units.push({ unit: u, verdict: g.messages.length > 0 ? "FAIL" : "PASS", messages: g.messages, warnings: g.warnings });
        entry.messages.push(...g.messages.map((m) => `${fileOf(u)}${m}`));
        entry.warnings.push(...g.warnings.map((w) => `${fileOf(u)}${w}`));
      }
      if (entry.messages.length > 0) entry.verdict = "FAIL";
    }
    check.items[it.custom_id] = entry;
    check.totals[entry.verdict] = (check.totals[entry.verdict] ?? 0) + 1;
  }
  writeJson(join(dir, "check.json"), check);
  const md = reportMarkdown(manifest, check, readLedger(ctx.ledgerFile), ctx, flags);
  writeFileSync(join(dir, "report.md"), md);
  const t = check.totals;
  ctx.out(`run ${manifest.run} (${job}): ${manifest.items.length} items: ${t.PASS ?? 0} pass, ${t.FAIL ?? 0} fail, ${t.NO_REPLY ?? 0} no reply, ${t.REFUSED ?? 0} refused${globals.length > 0 ? `; ${globals.length} whole-delivery message${globals.length === 1 ? "" : "s"} (on no one item: see report.md)` : ""}\n`);
  ctx.out(`report: ${relative(process.cwd(), join(dir, "report.md"))}\n`);
  return (t.FAIL ?? 0) + (t.NO_REPLY ?? 0) + (t.REFUSED ?? 0) + globals.length > 0 ? 1 : 0;
}

/** Every run of a chain (the first and its fix rounds) in the ledger. */
function chainCost(ledger, root) {
  let spent = 0;
  let pending = 0;
  for (const [run, r] of Object.entries(ledger.runs ?? {})) {
    if (run !== root && !run.startsWith(`${root}-fix`)) continue;
    if (isSpent(r)) spent += r.actual_usd ?? 0;
    else if (isPending(r)) pending += r.guard_usd ?? r.estimate_usd ?? 0;
  }
  return { spent, pending };
}

/** check's report for the owner, in Hinglish and English. */
export function reportMarkdown(manifest, check, ledger, ctx, flags = {}) {
  const t = check.totals;
  const chain = chainCost(ledger, manifest.run);
  const all = ledgerTotals(ledger);
  const cell = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");
  const lines = [
    `# Batch check: ${manifest.run} (${manifest.job})`,
    "",
    `Jaanch ${check.checked_at.slice(0, 16).replace("T", " ")} UTC par hui (checked at, UTC). Sirf dry run: kuch import ya publish nahi hua (a dry run: nothing was imported or published).${flags.runCode || !["P3", "P5", "P6", "P10", "P6b"].includes(manifest.job) ? "" : " Code nahi chala (`--no-run`); poora runner wala gate `check --run-code` se (the code did not run; `--run-code` runs it)."}`,
    "",
    "## Saar (summary)",
    "",
    `- Items: **${manifest.items.length}** · paas (pass) **${t.PASS ?? 0}** · fail **${t.FAIL ?? 0}** · jawab nahi aaya (no reply) **${t.NO_REPLY ?? 0}** · AI ne mana kiya (refused) **${t.REFUSED ?? 0}**`,
    `- Kharch (cost): is run aur iske fix rounds par ${usd(chain.spent)} kharch, ${usd(chain.pending)} abhi chal raha (spent on this run and its fix rounds, pending) · poora ledger: ${usd(all.spent)} kharch, ${usd(all.pending)} pending (whole ledger)`,
  ];
  if (check.globals.length > 0) lines.push(`- Poore delivery ki galti, kisi ek item par nahi (whole delivery, on no one item; FIX round me nahi jaati, haath se dekho): ${check.globals.map(cell).join("; ")}`);
  lines.push("", "## Har item (each item)", "", "| custom_id | Item | Nateeja (verdict) | Pehli galti (first problem) |", "|---|---|---|---|");
  for (const [id, e] of Object.entries(check.items)) lines.push(`| ${id} | ${cell(e.key)} | ${e.verdict} | ${cell(e.messages[0] ?? (e.warnings[0] ? `warning: ${e.warnings[0]}` : ""))}${e.messages.length > 1 ? ` (+${e.messages.length - 1})` : ""} |`);
  lines.push(
    "",
    "## Aage kya (next)",
    "",
    "- **Fail aur no reply:** `node scripts/content-batch.mjs fix " + manifest.run + " --max-usd <N> --dry-run` dekho, phir bina `--dry-run`. Fix round sirf galat files dobara likhwata hai (the fix round asks only for the files that change).",
    "- **Paas items:** Hissa C ki import commands se, `--dry-run` ke baad (import with Hissa C's commands). Review: har batch ka kam se kam 10 me 1 item poora padhna (read at least 1 item in 10 in full).",
    "- Har item ki saari galtiyan `check.json` me (every message per item is in check.json).",
    "",
  );
  return lines.join("\n");
}

// ---------------------------------------------------------------------------------------------------------------
// fix: a follow-up batch for what failed.

/** The follow-up requests of a fix round: the item's turn, its files now, then FIX and the messages. */
export function fixRequests({ manifest, requests, check, state, delivery, fixBox, includeRefused = false }) {
  const byId = new Map(requests.map((r) => [r.custom_id, r]));
  const thinking = 1 + (THINKING_SHARE[manifest.effort ?? "none"] ?? THINKING_SHARE.none);
  const out = [];
  const items = [];
  for (const it of manifest.items) {
    const e = check.items[it.custom_id];
    if (e === undefined || e.verdict === "PASS") continue;
    if (e.verdict === "REFUSED" && !includeRefused) continue;
    const original = byId.get(it.custom_id);
    if (original === undefined) continue;
    const s = state.items[it.custom_id];
    const files = (s?.files ?? []).map((p) => ({ path: p, content: readIfThere(join(delivery, ...p.split("/"))) ?? "" }));
    // A reply cut at the length limit gets the run's cap this time.
    const maxTokens = s?.status === "truncated" ? Math.max(original.params.max_tokens, manifest.max_tokens_cap ?? original.params.max_tokens) : original.params.max_tokens;
    let params;
    let kind;
    if (files.length === 0) {
      kind = "retry";
      params = { ...original.params, max_tokens: maxTokens };
    } else {
      kind = "fix";
      const fix = `${fixBox.replace(/\s+$/, "")}\n${e.messages.join("\n")}\n\n${fixNote()}`;
      params = { ...original.params, max_tokens: maxTokens, messages: [original.params.messages[0], { role: "assistant", content: renderFiles(files) }, { role: "user", content: fix }] };
    }
    const request = { custom_id: it.custom_id, params };
    out.push(request);
    const chars = (m) => (typeof m.content === "string" ? m.content.length : JSON.stringify(m.content).length);
    const systemChars = (params.system ?? []).reduce((n, b) => n + b.text.length, 0);
    // A fix returns the files that change: about the size of the files the messages name, a missing file at its
    // planned share, and the thinking at the run's effort on top (a retry: the first estimate, thinking in it).
    const named = files.filter((f) => e.messages.some((m) => m.startsWith(f.path) || m.startsWith(f.path.split("/").slice(0, 2).join("/"))));
    const missing = (s?.missing ?? []).length;
    const share = missing > 0 && files.length + missing > 0 ? (it.tokens.outputTokens * missing) / (files.length + missing) : 0;
    const fixOut = kind === "retry" ? it.tokens.outputTokens : Math.max(2000, tokensOf((named.length > 0 ? named : files).reduce((n, f) => n + f.content.length, 0)) * 1.5 * thinking + share);
    items.push({ ...it, kind, messages: e.messages.length, tokens: { systemTokens: tokensOf(systemChars), userTokens: tokensOf(params.messages.reduce((n, m) => n + chars(m), 0)), outputTokens: Math.round(Math.min(fixOut, params.max_tokens)), maxTokens: params.max_tokens } });
  }
  return { requests: out, items };
}

async function cmdFix(name, flags, ctx) {
  const { manifest: own } = loadRun(ctx, name);
  const { dir, manifest } = rootOf(ctx, own);
  const check = JSON.parse(readIfThere(join(dir, "check.json")) ?? "null");
  const state = JSON.parse(readIfThere(join(dir, "state.json")) ?? "null");
  if (check === null || state === null) throw new UsageError(`run ${manifest.run}: fetch and check it first`);
  const lastFetch = Object.values(state.items).flatMap((s) => s.rounds ?? []).length;
  if (check.rounds_seen !== undefined && check.rounds_seen < lastFetch) throw new UsageError("check is older than the last fetch: run check again");
  if (flags.maxUsd === undefined) throw new UsageError("fix needs --max-usd N, as submit does");
  // A round sends its first run's system again: it is held as that run is (and submit holds the round too).
  const held = editorialsGate(manifest, readRequests(dir));
  if (held !== null) throw new UsageError(held);
  // A round still running (or whose submit did not finish) has these items in it already: another round would pay twice.
  for (let n = 1; existsSync(join(ctx.runsDir, `${manifest.run}-fix${n}`, "manifest.json")); n++) {
    const m = readJson(join(ctx.runsDir, `${manifest.run}-fix${n}`, "manifest.json"));
    if (m.batch?.status === "submitting") throw new UsageError(submittingMessage(m.run, m));
    if (m.batch?.id && !m.fetched_at) throw new UsageError(`fix round ${n} (run ${m.run}, batch ${m.batch.id}) is still running: node scripts/content-batch.mjs fetch ${m.run} --wait, then check ${manifest.run}, then fix`);
  }
  // A round not submitted yet is planned again; a submitted one is never touched.
  let round = 1;
  while (existsSync(join(ctx.runsDir, `${manifest.run}-fix${round}`, "manifest.json")) && readJson(join(ctx.runsDir, `${manifest.run}-fix${round}`, "manifest.json")).batch?.id) round++;
  const prompts = packPrompts(ctx.packText());
  const built = fixRequests({ manifest, requests: readRequests(dir), check, state, delivery: join(dir, "delivery"), fixBox: fixPrompt(prompts), includeRefused: flags.includeRefused });
  if (built.requests.length === 0) {
    ctx.out(`run ${manifest.run}: nothing to fix${Object.values(check.items).some((e) => e.verdict === "REFUSED") ? " (refused items are left out; --include-refused sends them again)" : ""}\n`);
    return 0;
  }
  for (const r of built.requests) {
    const bad = requestProblems(r);
    if (bad.length > 0) throw new Error(`${r.custom_id}: ${bad.join("; ")}`);
  }
  const fixName = `${manifest.run}-fix${round}`;
  const fixDir = runDir(ctx, fixName);
  rmSync(fixDir, { recursive: true, force: true });
  const fixManifest = {
    ...manifest,
    run: fixName,
    round,
    parent: manifest.run,
    created_at: ctx.now().toISOString(),
    items: built.items,
    batch: null,
    submitted_at: undefined,
    fetched_at: undefined,
    actual_usd: undefined,
  };
  fixManifest.estimate = runEstimate(fixManifest.items, manifest.prices, { cacheTtl: manifest.cache_ttl, cacheHitRate: manifest.cache_hit_rate, safety: manifest.safety });
  mkdirSync(fixDir, { recursive: true });
  writeRequests(fixDir, built.requests);
  writeJson(join(fixDir, "manifest.json"), fixManifest);
  const kinds = built.items.reduce((m, it) => ({ ...m, [it.kind]: (m[it.kind] ?? 0) + 1 }), {});
  ctx.out(`fix round ${round} of ${manifest.run}: ${built.requests.length} requests (${Object.entries(kinds).map(([k, n]) => `${n} ${k}`).join(", ")}) in ${relative(process.cwd(), fixDir)}\n`);
  for (const l of estimateLines(fixManifest)) ctx.out(`${l}\n`);
  return cmdSubmit(fixName, { maxUsd: flags.maxUsd, dryRun: flags.dryRun }, ctx);
}

/** The ledger; --add-spent N --note <text> adds money spent elsewhere (another session, read off the Console). */
function cmdLedger(flags, ctx) {
  if (flags.addSpent !== undefined) {
    if (typeof flags.note !== "string" || flags.note.trim() === "") throw new UsageError("--add-spent needs --note <where the number comes from>, e.g. \"Console usage page, 9 Dec: pilot in another session\"");
    const ledger = readLedger(ctx.ledgerFile);
    const at = ctx.now().toISOString();
    ledger.runs[`manual-${at.replace(/[:.]/g, "-")}`] = { status: "manual", actual_usd: round4(Number(flags.addSpent)), note: flags.note.trim(), added_at: at };
    writeJson(ctx.ledgerFile, ledger);
    ctx.out(`added: ${usd(Number(flags.addSpent))} spent (${flags.note.trim()})\n`);
  }
  const ledger = readLedger(ctx.ledgerFile);
  const { spent, pending } = ledgerTotals(ledger);
  ctx.out(`spent ${usd(spent)} · pending ${usd(pending)} (guarded estimate of runs submitted and not fetched)\n`);
  for (const [run, r] of Object.entries(ledger.runs)) {
    if (r.status === "manual") ctx.out(`  ${run}: added by hand · ${usd(r.actual_usd ?? 0)} · ${r.note ?? ""}\n`);
    else ctx.out(`  ${run}: ${r.status}${r.batch_id ? ` (batch ${r.batch_id})` : ""} · estimate ${usd(r.estimate_usd ?? 0)}${r.guard_usd !== undefined ? `, guarded ${usd(r.guard_usd)}` : ""}${r.actual_usd !== undefined ? ` · actual ${usd(r.actual_usd)}` : ""}\n`);
  }
  return 0;
}

const totalRequests = (b) => Object.values(b.request_counts ?? {}).reduce((n, v) => n + (Number(v) || 0), 0);

/** The account's batches, newest first, at most `limit` (the SDK pages them). */
async function listBatches(client, limit) {
  const out = [];
  for await (const b of client.messages.batches.list({ limit: Math.min(limit, 100) })) {
    out.push(b);
    if (out.length >= limit) break;
  }
  return out;
}

/** The account's recent batches and the run each belongs to here (a new session: find what an earlier one sent). */
async function cmdBatches(flags, ctx) {
  const limit = flags.limit === undefined ? 20 : Number(flags.limit);
  if (!Number.isInteger(limit) || limit < 1) throw new UsageError("--limit takes a whole number from 1");
  const client = await apiClient(ctx);
  const batches = await apiCall(() => listBatches(client, limit));
  const known = knownBatches(ctx);
  if (batches.length === 0) ctx.out("no batches in this account\n");
  for (const b of batches) {
    const c = b.request_counts ?? {};
    ctx.out(`${b.id} · created ${b.created_at} · ${b.processing_status} · ${totalRequests(b)} requests (succeeded ${c.succeeded ?? 0}, errored ${c.errored ?? 0}, expired ${c.expired ?? 0}, canceled ${c.canceled ?? 0}) · ${known.has(b.id) ? `run ${known.get(b.id)}` : "not in this ledger: recover <run> --batch <id> attaches it to its run"}\n`);
  }
  return 0;
}

/**
 * Puts a run and its batch together again: after a submit that did not finish (the batch may exist), or in a new
 * session that planned the run again (same selection and --name; the handoff row has them). --batch <id> names the
 * batch; without it, the account's batches with this run's request count that no run here knows are the candidates,
 * and a run whose submit did not finish takes the one candidate made after it started. --not-created clears a submit
 * that did not finish when no candidate exists.
 */
async function cmdRecover(name, flags, ctx) {
  const { dir, manifest } = loadRun(ctx, name);
  const submitting = manifest.batch?.status === "submitting";
  if (flags.notCreated && !submitting) throw new UsageError(`run ${name} ${manifest.batch?.id ? `has batch ${manifest.batch.id}: it was sent` : "was never submitted"}; --not-created is only for a submit that did not finish`);
  if (flags.notCreated && flags.batch !== undefined) throw new UsageError("--not-created and --batch say opposite things: give one");
  if (manifest.batch?.id && flags.batch === undefined) {
    ctx.out(`run ${name} already has batch ${manifest.batch.id}: nothing to recover; status or fetch it\n`);
    return 0;
  }
  if (manifest.batch?.id && flags.batch !== manifest.batch.id) throw new UsageError(`run ${name} already has batch ${manifest.batch.id}`);
  const count = readRequests(dir).length;
  const client = await apiClient(ctx);
  const known = knownBatches(ctx);
  const attach = async (id) => {
    const b = await apiCall(() => client.messages.batches.retrieve(id));
    if (known.has(b.id) && known.get(b.id) !== name) throw new UsageError(`batch ${b.id} belongs to run ${known.get(b.id)}`);
    if (totalRequests(b) !== count && !flags.force) throw new UsageError(`batch ${b.id} has ${totalRequests(b)} requests, run ${name} has ${count}: not this run's (--force attaches it all the same; results that are not this run's are counted and kept, not written)`);
    manifest.batch = { id: b.id, created_at: b.created_at ?? ctx.now().toISOString(), processing_status: b.processing_status ?? "in_progress", recovered_at: ctx.now().toISOString() };
    manifest.submitted_at = b.created_at ?? manifest.batch.recovered_at;
    writeJson(join(dir, "manifest.json"), manifest);
    const ledger = readLedger(ctx.ledgerFile);
    ledger.runs[name] = { ...(ledger.runs[name] ?? {}), job: manifest.job, round: manifest.round ?? 0, batch_id: b.id, requests: count, estimate_usd: manifest.estimate.usd, guard_usd: guardOf(manifest.estimate), status: "submitted", submitted_at: manifest.submitted_at, recovered: true };
    delete ledger.runs[name].started_at;
    writeJson(ctx.ledgerFile, ledger);
    if (!manifest.parent) writePending(dir, manifest, null, ctx.now());
    ctx.out(`recovered: run ${name} has batch ${b.id} (${b.processing_status}); next: node scripts/content-batch.mjs status ${name}\n`);
    printHandoff(ctx, manifest, "submitted (recovered)");
    return 0;
  };
  if (flags.batch !== undefined) return attach(flags.batch);
  const since = submitting ? Date.parse(manifest.batch.started_at) - 10 * 60 * 1000 : flags.since === undefined ? -Infinity : Date.parse(flags.since);
  if (Number.isNaN(since)) throw new UsageError("--since takes a date, e.g. 2026-12-08 or 2026-12-08T10:00:00Z");
  let candidates;
  try {
    const scan = Number(flags.limit ?? 100);
    if (!Number.isInteger(scan) || scan < 1) throw new UsageError("--limit takes a whole number from 1");
    candidates = (await apiCall(() => listBatches(client, scan))).filter((b) => !known.has(b.id) && totalRequests(b) === count && Date.parse(b.created_at) >= since);
  } catch (e) {
    if (!(flags.notCreated && submitting && e instanceof UsageError)) throw e;
    candidates = null;
    ctx.err(`could not look in the account (${e.message}); clearing as asked\n`);
  }
  if (flags.notCreated) {
    if (candidates !== null && candidates.length > 0 && !flags.force) throw new UsageError(`not cleared: the account has ${candidates.length} batch${candidates.length === 1 ? "" : "es"} that may be this run's (${candidates.map((b) => `${b.id}, created ${b.created_at}`).join("; ")}): recover ${name} --batch <id> attaches one (--force clears all the same)`);
    manifest.batch = null;
    writeJson(join(dir, "manifest.json"), manifest);
    const ledger = readLedger(ctx.ledgerFile);
    delete ledger.runs[name];
    writeJson(ctx.ledgerFile, ledger);
    if (!manifest.parent) writePending(dir, manifest, null, ctx.now());
    ctx.out(`cleared: run ${name} was not sent; submit may send it again\n`);
    return 0;
  }
  if (submitting && candidates.length === 1) return attach(candidates[0].id);
  if (candidates.length === 0) {
    ctx.out(`no batch in the account looks like run ${name}'s (${count} requests${submitting ? `, made after ${manifest.batch.started_at}` : ""}, not known to a run here)${submitting ? `: if a minute has passed, none was made: recover ${name} --not-created clears it` : ""}\n`);
    return 1;
  }
  ctx.out(`${candidates.length === 1 ? "1 batch" : `${candidates.length} batches`} in the account may be run ${name}'s (${count} requests, not known to a run here):\n`);
  for (const b of candidates) ctx.out(`  ${b.id} · created ${b.created_at} · ${b.processing_status}\n`);
  ctx.out(`attach the right one: node scripts/content-batch.mjs recover ${name} --batch <id> (the others are billed too as they run: cancel them in the Console, or attach each to a copy of this run)\n`);
  return 1;
}

// ---------------------------------------------------------------------------------------------------------------
// The long editorials still owed (owner, 8 Dec 2026), and the INPUT files.

/** The order stages are listed in: S0 to S12, then the contest problems, then anything else. */
const stageOrder = (s) => (/^S\d+$/.test(s) ? Number(s.slice(1)) : s === "contest" ? 100 : 200);
const STATUSES = ["delivered", "sent", "planned"];

/**
 * Every long editorial still owed: each first run's editorial-pending.json, and the S0-S5 problems of content/launch
 * whose item.json is not `form: "long"`; a run's problem that is in content/launch by now counts there, once. By stage,
 * then each run's problems; --list adds every content slug, --json gives it all.
 */
export function pendingEditorials(runsDir, launchRoot) {
  const runs = [];
  const unreadable = [];
  for (const [name, m] of allRuns(runsDir)) {
    if (m.parent) continue;
    const text = readIfThere(join(runsDir, name, PENDING_FILE));
    if (text === null) continue;
    try {
      const doc = JSON.parse(text);
      if ((doc.owed ?? []).length > 0) runs.push({ run: name, job: doc.job, mode: doc.mode, updated_at: doc.updated_at, owed: doc.owed });
    } catch {
      unreadable.push(name);
    }
  }
  const content = [];
  for (const p of launchIndex(launchRoot).problems.values()) {
    const item = readJson(p.file);
    if (item.editorial_length?.form !== "long") content.push({ slug: p.slug, stage: p.stage, chapter: p.chapter, level: item.level ?? null, form: item.editorial_length?.form ?? null });
  }
  const inContent = new Set(content.map((c) => c.slug));
  const byStage = new Map();
  const bump = (stage, key) => {
    const row = byStage.get(stage) ?? { content: 0, delivered: 0, sent: 0, planned: 0 };
    row[key] += 1;
    byStage.set(stage, row);
  };
  for (const c of content) bump(c.stage, "content");
  // A problem not delivered yet counts once across runs (a pilot and a bigger plan of the same cards), at its furthest
  // status, and not at all once a run delivered it; a delivered one counts by its slug.
  const rank = (st) => (STATUSES.includes(st) ? STATUSES.length - STATUSES.indexOf(st) : 0);
  const best = new Map();
  for (const r of runs) {
    for (const o of r.owed) {
      const at = `${r.job}:${o.item}`;
      if (rank(o.status) > rank(best.get(at)?.status)) best.set(at, o);
    }
  }
  const slugs = new Set();
  for (const r of runs) {
    for (const o of r.owed) {
      o.in_content = o.slug !== null && inContent.has(o.slug);
      o.counted = !o.in_content && (o.slug !== null ? !slugs.has(o.slug) : best.get(`${r.job}:${o.item}`) === o);
      if (o.slug !== null) slugs.add(o.slug);
      if (o.counted) bump(o.stage ?? "?", STATUSES.includes(o.status) ? o.status : "planned");
    }
  }
  const stages = [...byStage.entries()].sort((a, b) => stageOrder(a[0]) - stageOrder(b[0]) || a[0].localeCompare(b[0])).map(([stage, row]) => ({ stage, ...row, total: row.content + row.delivered + row.sent + row.planned }));
  const total = stages.reduce((n, s) => n + s.total, 0);
  return { decision: OWNER_NO_EDITORIALS, total, stages, runs, content, unreadable };
}

function cmdPendingEditorials(flags, ctx) {
  const p = pendingEditorials(ctx.runsDir, ctx.launchRoot);
  if (flags.json) {
    ctx.out(`${JSON.stringify(p, null, 2)}\n`);
    return 0;
  }
  const pad = (s, n) => String(s).padEnd(n);
  const num = (s, n) => String(s).padStart(n);
  ctx.out(`long editorials still owed: ${p.total} (owner, 8 Dec 2026: "${p.decision}")\n`);
  ctx.out(`  ${pad("stage", 8)} ${num("owed", 5)}   S0-S5 content · run problems delivered · sent · planned\n`);
  for (const s of p.stages) ctx.out(`  ${pad(s.stage, 8)} ${num(s.total, 5)}   ${s.content} · ${s.delivered} · ${s.sent} · ${s.planned}\n`);
  ctx.out(`  ${pad("total", 8)} ${num(p.total, 5)}\n`);
  for (const r of p.runs) {
    const counts = STATUSES.map((st) => [st, r.owed.filter((o) => o.status === st).length]).filter(([, n]) => n > 0);
    ctx.out(`run ${r.run} (${r.job}, problems only): ${r.owed.length} owed (${counts.map(([st, n]) => `${n} ${st}`).join(", ")})\n`);
    for (const o of r.owed) ctx.out(`  ${pad(o.slug ?? o.item, 40)} ${pad(o.stage ?? "?", 8)} ${pad(o.level ?? "", 3)} ${o.status === "delivered" ? "delivered" : o.status === "sent" ? "sent, no problem yet" : "planned, not sent"}${o.in_content ? " (in content/launch now: counted there)" : o.counted ? "" : " (counted in another run)"}\n`);
  }
  if (p.unreadable.length > 0) ctx.err(`warning: ${PENDING_FILE} is not JSON in ${p.unreadable.join(", ")}: passed over\n`);
  if (flags.list) for (const c of p.content) ctx.out(`content ${pad(c.stage, 3)} ${pad(c.level ?? "", 3)} ${pad(c.slug, 40)} ${c.chapter} (${c.form ?? "no editorial_length"})\n`);
  else if (p.content.length > 0) ctx.out(`content: ${p.content.length} S0-S5 problems of content/launch whose item.json is not "form": "long" (--list prints each)\n`);
  ctx.out(`later, on the owner's word: P1 --allow-editorials for the S0-S5 problems; the run problems' long editorials once they are in content/launch\n`);
  return 0;
}

/**
 * Writes content/incoming/inputs/ from the curriculum (and the related candidates from content/launch and the chapter
 * cards); --check only says whether the files there are the same.
 */
function cmdInputs(flags, ctx) {
  let files;
  try {
    files = inputFiles(undefined, { launch: launchIndex(ctx.launchRoot), cardsText: ctx.cardsText() });
  } catch (e) {
    throw new UsageError(`inputs: ${e.message}; nothing was written`);
  }
  let differ = 0;
  for (const [name, text] of Object.entries(files)) {
    const path = join(ctx.inputsDir, name);
    const where = relative(process.cwd(), path) || path;
    const boxes = text.split("\n").filter((l) => /^(CHECKPOINT CARD|INPUT FOR P10)$/.test(l)).length;
    if (flags.check) {
      const same = readIfThere(path) === text;
      if (!same) differ++;
      ctx.out(`${same ? "same" : "DIFFERS"}: ${where} (${boxes} boxes)${same ? "" : ": node scripts/content-batch.mjs inputs writes it again"}\n`);
      continue;
    }
    mkdirSync(ctx.inputsDir, { recursive: true });
    writeFileSync(path, text);
    ctx.out(`wrote ${where} (${boxes} boxes)\n`);
  }
  return differ > 0 ? 1 : 0;
}

// ---------------------------------------------------------------------------------------------------------------
// The API: the official SDK, created only when a command needs it; the key stays with the SDK.

// Cloud sessions do not pass the SDK's own variable into the sandbox (it would steer the session itself), so the
// owner's key can also arrive as CONTENT_BATCH_API_KEY; that one wins when both are set.
export const BATCH_KEY_VAR = "CONTENT_BATCH_API_KEY";
export const hasKey = (env = process.env) => Boolean(env[BATCH_KEY_VAR] || env.ANTHROPIC_API_KEY || env.ANTHROPIC_AUTH_TOKEN);

async function apiClient(ctx) {
  if (ctx.client !== undefined) return ctx.client;
  const env = ctx.env ?? process.env;
  if (!hasKey(env)) throw new UsageError(`no API key in this environment (${BATCH_KEY_VAR}, or the variable the SDK reads): nothing was sent. The owner sets it in the environment's settings; never paste it in chat or in a file.`);
  const { default: Anthropic } = await import("@anthropic-ai/sdk");
  ctx.client = env[BATCH_KEY_VAR] ? new Anthropic({ apiKey: env[BATCH_KEY_VAR] }) : new Anthropic();
  return ctx.client;
}

async function apiCall(fn) {
  try {
    return await fn();
  } catch (e) {
    // The SDK's errors carry the status and the API's message; never the request's headers.
    if (typeof e?.status === "number") throw new UsageError(`API error ${e.status}: ${String(e.message ?? "").split("\n")[0]}`);
    if (/^APIConnection/.test(e?.constructor?.name ?? "")) throw new UsageError(`could not reach the API (${String(e.message ?? "").split("\n")[0]}): is the API's host allowed in this environment's network settings?`);
    throw e;
  }
}

// ---------------------------------------------------------------------------------------------------------------

const VALUE_FLAGS = {
  "--job": "job",
  "--stage": "stage",
  "--level": "level",
  "--slugs": "slugs",
  "--chapters": "chapters",
  "--cards": "cards",
  "--limit": "limit",
  "--input": "input",
  "--plans": "plans",
  "--name": "name",
  "--model": "model",
  "--effort": "effort",
  "--price-in": "priceIn",
  "--price-out": "priceOut",
  "--price-cache-read": "priceCacheRead",
  "--cache-ttl": "cacheTtl",
  "--cache-hit-rate": "cacheHitRate",
  "--max-tokens": "maxTokens",
  "--max-tokens-cap": "maxTokensCap",
  "--max-usd": "maxUsd",
  "--max-mcq": "mcqMax",
  "--poll-seconds": "pollSeconds",
  "--config": "config",
  "--safety": "safety",
  "--batch": "batch",
  "--since": "since",
  "--add-spent": "addSpent",
  "--note": "note",
};
const BOOL_FLAGS = { "--all": "all", "--exact": "exact", "--dry-run": "dryRun", "--force": "force", "--wait": "wait", "--run-code": "runCode", "--unsafe-local": "unsafeLocal", "--include-refused": "includeRefused", "--again": "again", "--not-created": "notCreated", "--allow-editorials": "allowEditorials", "--list": "list", "--json": "json", "--check": "check" };
const USAGE = `usage: node scripts/content-batch.mjs plan --job P1|P2|P3|P4|P5|P6|P6b|P10 [--stage ..] [--level ..] [--slugs ..] [--chapters ..] [--cards ..] [--input file] [--plans dir] [--limit N] [--all] --model <id> --price-in N --price-out N --price-cache-read N [--effort ..] [--safety 1.5] [--again] [--allow-editorials (owner's word only)] [--name run] [--max-usd N]
       node scripts/content-batch.mjs estimate <run> [prices] [--safety N] [--max-usd N]
       node scripts/content-batch.mjs submit <run> --max-usd N [--dry-run]
       node scripts/content-batch.mjs status <run>
       node scripts/content-batch.mjs fetch <run> [--wait] [--poll-seconds 60] [--force]
       node scripts/content-batch.mjs check <run> [--run-code] [--unsafe-local]
       node scripts/content-batch.mjs fix <run> --max-usd N [--dry-run] [--include-refused]
       node scripts/content-batch.mjs ledger [--add-spent N --note <text>]
       node scripts/content-batch.mjs batches [--limit N]
       node scripts/content-batch.mjs recover <run> [--batch <id>] [--not-created] [--since <date>]
       node scripts/content-batch.mjs pending-editorials [--list] [--json]
       node scripts/content-batch.mjs inputs [--check]`;

export function parseArgs(argv) {
  const [command, ...rest] = argv;
  const flags = {};
  const positional = [];
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    if (a in VALUE_FLAGS) {
      const v = rest[++i];
      if (v === undefined || v.startsWith("--")) throw new UsageError(`${a} needs a value`);
      flags[VALUE_FLAGS[a]] = v;
    } else if (a in BOOL_FLAGS) flags[BOOL_FLAGS[a]] = true;
    else if (a.startsWith("--")) throw new UsageError(`unknown option ${a}`);
    else positional.push(a);
  }
  for (const k of ["maxUsd", "priceIn", "priceOut", "priceCacheRead", "pollSeconds", "safety", "addSpent"]) if (flags[k] !== undefined && !(Number.isFinite(Number(flags[k])) && Number(flags[k]) >= 0)) throw new UsageError(`--${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)} takes a number`);
  return { command, flags, positional };
}

/**
 * The command; returns the exit code. `options` (for tests): `out`/`err`, `client` (an object with the SDK's
 * messages.batches and messages.countTokens), `runsDir`, `stateDir`, `pack` (the pack's text), `cards`, `launchRoot`,
 * `todo`, `runTool`, `now`, `sleep`, `env`, `inputsDir`.
 */
export async function main(argv, options = {}) {
  const out = options.out ?? ((s) => process.stdout.write(s));
  const err = options.err ?? ((s) => process.stderr.write(s));
  try {
    const { command, flags, positional } = parseArgs(argv);
    const stateDir = options.stateDir ?? STATE;
    const configFile = flags.config === undefined ? join(stateDir, "config.json") : resolve(flags.config);
    const configText = readIfThere(configFile);
    let config = {};
    try {
      config = configText === null ? {} : JSON.parse(configText);
    } catch (e) {
      throw new UsageError(`${relative(process.cwd(), configFile) || configFile} is not JSON: ${e.message}`);
    }
    const ctx = {
      out,
      err,
      client: options.client,
      env: options.env ?? process.env,
      runsDir: options.runsDir ?? RUNS,
      ledgerFile: join(stateDir, "ledger.json"),
      config,
      packText: () => options.pack ?? readFileSync(PACK, "utf8"),
      cardsText: () => options.cards ?? readFileSync(CARDS, "utf8"),
      launchRoot: options.launchRoot,
      inputsDir: options.inputsDir ?? INPUTS,
      todo: options.todo,
      runTool: options.runTool,
      now: options.now ?? (() => new Date()),
      sleep: options.sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms))),
    };
    const one = () => {
      if (positional.length !== 1) throw new UsageError(`${command} takes one run name`);
      return positional[0];
    };
    switch (command) {
      case "plan":
        if (positional.length > 0) throw new UsageError(`plan takes no run name (--name gives one): ${positional.join(" ")}`);
        return await cmdPlan(flags, ctx);
      case "estimate":
        return await cmdEstimate(one(), flags, ctx);
      case "submit":
        return await cmdSubmit(one(), flags, ctx);
      case "status":
        return await cmdStatus(one(), ctx);
      case "fetch":
        return await cmdFetch(one(), flags, ctx);
      case "check":
        return await cmdCheck(one(), flags, ctx);
      case "fix":
        return await cmdFix(one(), flags, ctx);
      case "ledger":
        if (positional.length > 0) throw new UsageError("ledger takes no run name");
        return cmdLedger(flags, ctx);
      case "batches":
        return await cmdBatches(flags, ctx);
      case "recover":
        return await cmdRecover(one(), flags, ctx);
      case "pending-editorials":
        if (positional.length > 0) throw new UsageError("pending-editorials takes no run name: it reads every run");
        return cmdPendingEditorials(flags, ctx);
      case "inputs":
        if (positional.length > 0) throw new UsageError("inputs takes no name: it writes content/incoming/inputs/");
        return cmdInputs(flags, ctx);
      default:
        throw new UsageError(command === undefined ? "say what to do" : `unknown command ${command}`);
    }
  } catch (e) {
    if (e instanceof UsageError) {
      err(`${e.message}\n${/^(say what|unknown)/.test(e.message) ? `${USAGE}\n` : ""}`);
      return 2;
    }
    throw e;
  }
}

/**
 * Behind an HTTPS proxy (a cloud session's egress), Node's own fetch, which the SDK uses, reads the proxy from the
 * environment only with NODE_USE_ENV_PROXY=1, set before Node starts: so the command runs itself again with it.
 */
export const needsProxyRerun = (env = process.env) => Boolean(env.HTTPS_PROXY || env.https_proxy) && env.NODE_USE_ENV_PROXY !== "1";

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (needsProxyRerun()) {
    const again = spawnSync(process.execPath, ["--disable-warning=UNDICI-EHPA", ...process.argv.slice(1)], { stdio: "inherit", env: { ...process.env, NODE_USE_ENV_PROXY: "1" } });
    process.exitCode = again.status ?? 2;
  } else process.exitCode = await main(process.argv.slice(2));
}
