#!/usr/bin/env node
/**
 * Chapter cards for the stages that have no content yet, S6-S12 (owner's ask, 8 Dec 2026: the rest of Learn's content
 * is written by another AI from copy-paste prompts; docs/learn/launch/CONTENT-PROMPTS.md). The other AI has no access
 * to this repository, so each chapter gets one compact block of plain text the owner pastes as the INPUT of prompt P6
 * (one new DSA problem) and P6b (the chapter's lesson and quiz): its stage, module, chapter, the placement it uses,
 * the problems it needs by level, the lesson's sections and length, the curriculum's C++ and Java notes, the
 * problems that exist already for its `related` list (each with its stage, level, title and tags, so the AI can say
 * what it shares without seeing it), what the previous stage covered (for the first chapter of a stage, whose quiz
 * revises it), the starter style, and the author.
 *
 *   node scripts/content-chapter-cards.mjs            write docs/content/briefs/CHAPTER-CARDS-S6-S12.md
 *   node scripts/content-chapter-cards.mjs --check    exit 1 when that file differs from what the data gives now
 *   node scripts/content-chapter-cards.mjs --stdout   print it instead of writing it
 *
 * Everything comes from data: docs/content/curriculum/dsa-cp.json (stages, modules, chapters in order) and, for the
 * `related` candidates only, the problems of the S0-S5 chapters in content/launch (slugs never change). Nothing
 * here is written by hand except MODULE_EN, the English module titles the S6-S12 modules do not have in the
 * curriculum yet (a module's own `title_en` wins once the curriculum has one: CONTENT-FORMAT §3, FACTORY.md §2), and
 * LADDER_BUCKETS, the rating buckets DSA-CP.md §5d gives the ladder chapters.
 *
 * Exit code 0 on success, 1 when --check finds a difference, 2 on a usage error.
 */
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chapters, readIfThere } from "./content-briefs.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CURRICULUM = join(ROOT, "docs", "content", "curriculum", "dsa-cp.json");
const LAUNCH = join(ROOT, "content", "launch");
/** Who an item's `authoring.author` names when the owner's team writes it (every card says so). */
export const AUTHOR = "Parikshaa content team";
export const CARDS = join(ROOT, "docs", "content", "briefs", "CHAPTER-CARDS-S6-S12.md");
/** The stages the cards cover: the ones with no content in content/launch yet. */
export const STAGES = Object.freeze(["S6", "S7", "S8", "S9", "S10", "S11", "S12", "S13"]);
/** The stages whose problems exist, for the related candidates. */
const WRITTEN = Object.freeze(["S0", "S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"]);
/** How many existing problem slugs a card offers for `related` (the schema takes 2-8). */
export const RELATED_MAX = 6;
/** Level → the item's difficulty (CONTENT-FORMAT §2b). */
export const LEVEL_DIFFICULTY = Object.freeze({ L0: "easy", L1: "easy", L2: "medium", L3: "hard", L4: "hard" });
const LEVELS = Object.freeze(["L0", "L1", "L2", "L3", "L4"]);

/**
 * English titles for the S6-S12 modules: the base-language title an item's `placement.module` names and the stage's
 * manifest lists (CONTENT-FORMAT §2g). The curriculum gives these modules a Hinglish title only; once a stage is merged
 * the coordinating session copies the English title into dsa-cp.json as `title_en` (FACTORY.md §2), which then wins.
 * Each title is unique in the dsa-cp track (a test checks it against the 24 S0-S5 titles too).
 */
export const MODULE_EN = Object.freeze({
  "s6-binary-trees": "Binary trees",
  "s6-bst-trie": "BST, ordered sets and trie",
  "s6-graph-basics": "Graph basics",
  "s6-shortest-paths-dsu": "Shortest paths, DSU and MST",
  "s6-review": "The S6 ladder",
  "s7-dp-foundations": "DP foundations",
  "s7-dp-classic": "Classic DP families",
  "s7-dp-advanced-intro": "Further forms of DP",
  "s7-dp-review": "DP revision",
  "s8-interview-method": "The interview method",
  "s8-design-ds": "The data structure design round",
  "s8-patterns": "Pattern recognition, the hard set and the OA",
  "s8-language-rounds": "Language rounds and machine coding",
  "s8-mocks": "Mocks and final preparation",
  "s9-contest-craft": "Contest craft",
  "s9-math-1": "CP maths I",
  "s9-greedy-constructive": "Greedy proofs, constructive and bits",
  "s9-search-sweep": "Sweep, search and new formats",
  "s9-practice": "The rating plan and the S9 ladder",
  "s10-range-queries": "Range query structures",
  "s10-graphs-2": "Graphs II and trees",
  "s10-dp-2": "DP II",
  "s10-strings-2": "Strings II",
  "s10-math-3": "Maths III and geometry I",
  "s10-adhoc": "Ad hoc, greedy and maths: the heart of Div 2 C and D",
  "s10-icpc-team": "Starting an ICPC team: format and roles",
  "s10-ladder": "The S10 ladder",
  "s11-advanced-ds": "Advanced data structures",
  "s11-advanced-trees": "Advanced trees",
  "s11-dp-optimizations": "DP optimizations",
  "s11-graphs-3": "Graphs III",
  "s11-strings-3": "Strings III",
  "s11-math-4": "Maths IV and geometry II",
  "s11-problem-solving-2000": "Problem solving at 2000",
  "s12-contest-craft": "Contest craft II",
  "s12-icpc": "ICPC team practice",
  "s13-hard-adhoc": "Hard ad hoc, constructive and games",
  "s13-hard-dp": "Hard DP",
  "s13-mixed-ds": "Data structures together",
  "s13-graphs-strings": "Graphs, flows and strings",
  "s13-counting": "Hard counting and number theory",
  "s13-mixed": "Timed mixed sets 2200-2500",
});

/** The rating buckets of the ladder chapters (DSA-CP.md §5d), "rating: count". */
export const LADDER_BUCKETS = Object.freeze({
  "ladder-800": "800: 20",
  "ladder-1000-1200": "1000: 6 · 1100: 12 (L1) · 1200: 12 (L2)",
  "ladder-1200-1400": "1100: 4 (L1 warm-up) · 1200: 10 · 1300: 12 · 1400: 8",
  "ladder-1400-1600": "1400: 10 · 1500: 10 · 1600: 9 · 1800: 3 (stretch)",
  "dp-pattern-recognition": "1300: 3 · 1400: 4 · 1500: 4 · 1600: 4 · 1700: 3 · 1800: 8",
  "ladder-1500-1700": "1500: 10 · 1600: 12 · 1700: 9 · 1800: 4 (stretch)",
  "ladder-1700-1900": "1700: 8 (L2) · 1800: 14 · 1900: 14",
  "ladder-1900-2200": "1900: 12 · 2000: 14 · 2100: 14 · 2200: 10",
  "mixed-practice-blind-sets": "1800: 5 · 1900: 6 · 2000: 7 · 2100: 7 · 2200: 6 · 2400: 2 (stretch)",
});

/**
 * A reading section's kind, from its curriculum heading (DSA-CP.md §5a "Section → lesson@1 kind"): the first is the
 * why; worked examples are `example`; "C++ aur Java ..." is the `note`; mistakes and wrong beliefs the
 * `misconception`; "Interview ...", "Contest me ..." and "Sawaal-jawab ..." the `interview` (with questions and
 * answers); "Saar aur revision card" the `summary`; every other one (a dry run too) a `concept`.
 */
export function sectionKind(index, heading) {
  if (index === 0) return "why";
  if (/saar aur revision/i.test(heading)) return "summary";
  if (/udaharan|worked examples/i.test(heading)) return "example";
  if (/^dry run/i.test(heading)) return "concept";
  if (/^c\+\+ aur java/i.test(heading)) return "note";
  if (/galtiyan|galat-fehmi/i.test(heading)) return "misconception";
  if (/^(interview|contest me|sawaal-jawab)/i.test(heading)) return "interview";
  return "concept";
}

/** The module's English title: the curriculum's own `title_en`, else MODULE_EN's. */
export const moduleTitle = (module) => module.title_en ?? MODULE_EN[module.slug] ?? null;

/** "1-13", or "4" for one place. */
const span = (from, to) => (from === to ? `${from}` : `${from}-${to}`);

/**
 * The problems written for a chapter (content/launch/<stage>/<chapter>/problems), easiest first: each one's slug,
 * stage, level, title and tags.
 */
export function writtenProblems(stage, chapter, root = LAUNCH) {
  let names = [];
  try {
    names = readdirSync(join(root, stage, chapter, "problems"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
  } catch {
    return [];
  }
  const out = [];
  for (const name of names.sort()) {
    const text = readIfThere(join(root, stage, chapter, "problems", name, "item.json"));
    if (text === null) continue;
    const item = JSON.parse(text);
    out.push({ slug: item.slug, stage, level: item.level, title: item.title, topics: item.tags?.topics ?? [], patterns: item.tags?.patterns ?? [], position: item.placement?.[0]?.position ?? 0 });
  }
  return out.sort((a, b) => a.position - b.position || a.slug.localeCompare(b.slug));
}

/**
 * Up to RELATED_MAX problems that exist already (S0-S8), for a chapter's `related`: the chapter's prerequisites
 * first, breadth first through theirs, taking from each written chapter its last (hardest) 3 problems.
 */
export function relatedCandidates(entry, bySlug, problemsOf) {
  const out = [];
  const seen = new Set([entry.chapter.slug]);
  const queue = [...entry.chapter.prereqs];
  while (queue.length > 0 && out.length < RELATED_MAX) {
    const slug = queue.shift();
    if (seen.has(slug)) continue;
    seen.add(slug);
    const e = bySlug.get(slug);
    if (e === undefined) continue;
    if (WRITTEN.includes(e.stage)) for (const p of problemsOf(e).slice(-3).reverse()) if (!out.some((x) => x.slug === p.slug)) out.push(p);
    queue.push(...e.chapter.prereqs);
  }
  return out.slice(0, RELATED_MAX);
}

/** A related candidate's line: what the AI may say about a problem it cannot see. */
export const relatedLine = (p) =>
  `- ${p.slug} (${p.stage}, ${p.level}): "${p.title}"${p.topics.length === 0 ? "" : ` · topics: ${p.topics.join(", ")}`}${p.patterns.length === 0 ? "" : ` · patterns: ${p.patterns.join(", ")}`}`;

/** One chapter's card: the plain text the owner pastes as P6 or P6b INPUT. */
export function card(entry, place, related) {
  const { stage, module, chapter } = entry;
  const p = chapter.problems;
  const total = LEVELS.reduce((n, l) => n + (p[l] ?? 0), 0);
  const base = place.chapterIndex * 100;
  const lines = [];
  lines.push(`CHAPTER CARD · Parikshaa dsa-cp curriculum · ${stage} · ${chapter.slug}`);
  lines.push(`stage: ${stage}, ${place.stageTitle}`);
  lines.push(`stage target: ${place.stageTarget}`);
  lines.push(`module: ${module.slug} (module ${place.moduleIndex + 1} of ${place.modules} in ${stage}); curriculum title: ${module.title}`);
  lines.push(`placement.module (English, use exactly): ${moduleTitle(module)}`);
  lines.push(`chapter: ${chapter.slug} (chapter ${place.chapterIndex + 1} of ${module.chapters.length} in this module)`);
  lines.push(`chapter title in the curriculum (Hinglish; write your own English title): ${chapter.title}`);
  lines.push(`position base: ${base} (the lesson at position ${base}; its problems at ${total === 0 ? "none" : span(base + 1, base + total)}, easiest first)`);
  if (total === 0) lines.push("problems: none (this chapter's practice is its quiz; no dsa-problem items)");
  else {
    const parts = LEVELS.filter((l) => (p[l] ?? 0) > 0).map((l) => `${l} ${p[l]} (${LEVEL_DIFFICULTY[l]})`);
    lines.push(`problems: ${total} = ${parts.join(" · ")}`);
    let at = base + 1;
    const positions = [];
    for (const l of LEVELS) {
      const n = p[l] ?? 0;
      if (n === 0) continue;
      positions.push(`${l} at ${span(at, at + n - 1)}`);
      at += n;
    }
    lines.push(`problem positions by level: ${positions.join(" · ")}`);
    lines.push("ladder inside each level (DSA-CP §5c): A warm-up 30% · B same idea, new story 40% · C one twist 20% · D stretch 10% (optional)");
  }
  lines.push(`rating band (the problems' "rating" field): ${chapter.cf_rating}${LADDER_BUCKETS[chapter.slug] === undefined ? " (spread evenly; the lower levels in the lower half)" : ""}`);
  if (LADDER_BUCKETS[chapter.slug] !== undefined) lines.push(`rating buckets (rating: problems): ${LADDER_BUCKETS[chapter.slug]}`);
  lines.push(`asked in interviews: ${chapter.interview} · ICPC: ${chapter.icpc ? "yes" : "no"}`);
  lines.push(`prerequisites (chapter slugs): ${chapter.prereqs.length === 0 ? "none" : chapter.prereqs.join(", ")}`);
  if (related.length === 0) lines.push('related candidates (problems that exist): none yet: use the slugs of other problems of this chapter in "related"');
  else {
    lines.push('related candidates (problems that exist; use 2-4 of these in "related", easier to harder by stage and level; say about each only what its line says):');
    for (const r of related) lines.push(relatedLine(r));
  }
  lines.push("objectives (Hinglish; write the lesson's outcomes in English, each starting with a verb):");
  for (const o of chapter.objectives) lines.push(`- ${o}`);
  const sections = chapter.reading.sections;
  lines.push(
    `lesson: about ${chapter.reading.target_words.toLocaleString("en-US")} words of English and as many of Hinglish; ${sections.length} sections; ${chapter.worked_examples} worked examples (each a whole program in C++ and in Java); ${chapter.quiz_mcq} quiz questions${place.stageFirst ? " (5 of them revise the previous stage)" : ""}; dry-run slides: ${chapter.visual_dry_run ? "yes, at least 1" : "no"}`,
  );
  if (place.stageFirst && place.previous !== undefined) {
    const prev = place.previous;
    lines.push(`previous stage, for the 5 revision questions: ${prev.id}, ${prev.title}; its modules: ${prev.modules.join(" · ")}; its chapters: ${prev.chapters.join(", ")}`);
  }
  lines.push("lesson sections in order (kind: curriculum heading; write each heading in English):");
  sections.forEach((s, i) => lines.push(`${String(i + 1).padStart(2, " ")}. ${sectionKind(i, s)}: ${s}`));
  lines.push(`C++ notes (Hinglish): ${chapter.cpp_notes}`);
  lines.push(`Java notes (Hinglish): ${chapter.java_notes}`);
  lines.push("languages: lesson programs in C++ and Java (the same program in both); problem references in C, C++, Java, Python and JavaScript");
  lines.push("starters (DSA-CP §5d, as the S4-S5 problems have them): main with fast I/O and a comment where the learner reads the input, calls the function and prints, plus a stub of one function named for the task (the right parameter and return types) that returns a default; at least 1 problem of the chapter (a blank starter) with only main and the In class");
  lines.push(`folder: content/launch/${stage}/${chapter.slug}/ (lesson/ and problems/<slug>/)`);
  lines.push(`author: ${AUTHOR}`);
  return lines.join("\n");
}

/** The whole cards file, from the curriculum and the S0-S5 problem slugs. */
export function cardsFile(curriculum, options = {}) {
  const root = options.root ?? LAUNCH;
  const all = chapters(curriculum);
  const bySlug = new Map(all.map((e) => [e.chapter.slug, e]));
  const cache = new Map();
  const problemsOf = (e) => {
    if (!cache.has(e.chapter.slug)) cache.set(e.chapter.slug, writtenProblems(e.stage, e.chapter.slug, root));
    return cache.get(e.chapter.slug);
  };
  /** A stage as the first chapter of the next one names it, for the quiz's revision questions. */
  const previousOf = (id) => {
    const k = curriculum.levels.findIndex((s) => s.id === id);
    const prev = k > 0 ? curriculum.levels[k - 1] : undefined;
    if (prev === undefined) return undefined;
    return { id: prev.id, title: prev.title, modules: prev.modules.map((m) => moduleTitle(m) ?? m.title), chapters: prev.modules.flatMap((m) => m.chapters.map((c) => c.slug)) };
  };
  const stages = curriculum.levels.filter((s) => STAGES.includes(s.id));
  const out = [];
  out.push("# Chapter cards: S6 to S13");
  out.push("");
  out.push("<!-- Made by scripts/content-chapter-cards.mjs from docs/content/curriculum/dsa-cp.json (and the S0-S8 problem slugs in content/launch). Do not edit by hand: run the script again (`--check` says when the data moved on). -->");
  out.push("");
  out.push("Owner ke liye: har chapter ka ek block. Bahar ke AI ko naya chapter banwana ho to us chapter ka poora code box copy karke");
  out.push("prompt P6 (ek naya DSA problem) ya P6b (chapter ka lesson aur quiz) ke INPUT me paste karo:");
  out.push("[CONTENT-PROMPTS.md](../../learn/launch/CONTENT-PROMPTS.md). Module ka English title (placement.module) abhi Claude ka sujhaav hai;");
  out.push("stage ka manifest banate waqt wahi rehta hai jab tak owner badalne ko na kahe.");
  out.push("");
  out.push("| Stage | Chapters | Problems | L0 | L1 | L2 | L3 | L4 | Quiz MCQs | Lesson words |");
  out.push("|---|---|---|---|---|---|---|---|---|---|");
  const sum = { chapters: 0, problems: 0, L0: 0, L1: 0, L2: 0, L3: 0, L4: 0, quiz: 0, words: 0 };
  for (const s of stages) {
    const row = { chapters: 0, problems: 0, L0: 0, L1: 0, L2: 0, L3: 0, L4: 0, quiz: 0, words: 0 };
    for (const m of s.modules) {
      for (const c of m.chapters) {
        row.chapters++;
        for (const l of LEVELS) {
          row[l] += c.problems[l] ?? 0;
          row.problems += c.problems[l] ?? 0;
        }
        row.quiz += c.quiz_mcq;
        row.words += c.reading.target_words;
      }
    }
    for (const k of Object.keys(sum)) sum[k] += row[k];
    const n = (x) => x.toLocaleString("en-US");
    out.push(`| ${s.id} | ${row.chapters} | ${n(row.problems)} | ${row.L0} | ${row.L1} | ${row.L2} | ${n(row.L3)} | ${row.L4} | ${row.quiz} | ${n(row.words)} |`);
  }
  const n = (x) => x.toLocaleString("en-US");
  out.push(`| **All** | **${sum.chapters}** | **${n(sum.problems)}** | **${sum.L0}** | **${sum.L1}** | **${sum.L2}** | **${n(sum.L3)}** | **${sum.L4}** | **${sum.quiz}** | **${n(sum.words)}** |`);
  out.push("");
  for (const s of stages) {
    out.push(`## ${s.id}: ${s.title}`);
    out.push("");
    out.push(`Target: ${s.target}.`);
    out.push("");
    s.modules.forEach((m, mi) => {
      out.push(`### ${s.id} module ${mi + 1}: ${moduleTitle(m) ?? m.title} (\`${m.slug}\`)`);
      out.push("");
      m.chapters.forEach((c, ci) => {
        const entry = bySlug.get(c.slug);
        out.push(`#### \`${c.slug}\``);
        out.push("");
        out.push("```text");
        const stageFirst = mi === 0 && ci === 0;
        out.push(card(entry, { stageTitle: s.title, stageTarget: s.target, moduleIndex: mi, modules: s.modules.length, chapterIndex: ci, stageFirst, ...(stageFirst ? { previous: previousOf(s.id) } : {}) }, relatedCandidates(entry, bySlug, problemsOf)));
        out.push("```");
        out.push("");
      });
    });
  }
  return out.join("\n");
}

/**
 * The command: writes, prints or checks the cards file; returns the exit code. `options` (for tests): `out` and `err`
 * for what it prints, `file` for the cards file, `curriculum` and `root` for the data.
 */
export function main(argv, options = {}) {
  const out = options.out ?? ((s) => process.stdout.write(s));
  const err = options.err ?? ((s) => process.stderr.write(s));
  const file = options.file ?? CARDS;
  let check = false;
  let stdout = false;
  for (const a of argv) {
    if (a === "--check") check = true;
    else if (a === "--stdout") stdout = true;
    else {
      err(`unknown argument ${a}\nusage: node scripts/content-chapter-cards.mjs [--check | --stdout]\n`);
      return 2;
    }
  }
  const curriculum = options.curriculum ?? JSON.parse(readIfThere(CURRICULUM) ?? "null");
  const md = cardsFile(curriculum, { ...(options.root === undefined ? {} : { root: options.root }) });
  if (check) {
    const same = readIfThere(file) === md;
    out(same ? "the chapter cards match the curriculum\n" : `out of date: run node scripts/content-chapter-cards.mjs (${relative(ROOT, file)})\n`);
    return same ? 0 : 1;
  }
  if (stdout) out(md);
  else {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, md);
    out(`wrote ${relative(ROOT, file)}\n`);
  }
  return 0;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
