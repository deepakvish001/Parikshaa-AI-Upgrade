#!/usr/bin/env node
/**
 * Lesson briefs for the owner's writers (tracker 142w; owner decision 11, 3 Dec 2026; STAGING-FINISH.md §6.3). A
 * writer gets one brief per chapter and writes that chapter's lesson in English, in the writer kit's Markdown
 * (docs/content/WRITER-GUIDE.md, docs/content/templates/). DSA editorials are not in a brief: Claude writes those.
 *
 *   node scripts/content-briefs.mjs --chapter dohraao-decisions   write docs/content/briefs/S1/dohraao-decisions.md
 *   node scripts/content-briefs.mjs --stage S2                    every chapter of a stage
 *   node scripts/content-briefs.mjs --all                         every chapter of S0-S5 (120)
 *   node scripts/content-briefs.mjs --check                       exit 1 if a brief in docs/content/briefs differs from
 *                                                                 what the data gives now (its angle kept)
 *   --stdout                                                      print instead of writing
 *
 * A brief is made from data: the chapter in docs/content/curriculum/dsa-cp.json (its module, reading sections and
 * target, worked examples, quiz count, dry run, C++ and Java notes) and the lesson and problems already in
 * content/launch/S<n>/<chapter>/ (the English headings and kinds of its sections, its outcomes, its dry-run steps, its
 * code, its quiz, the problems that come after it). The one part a person writes is the angle, between the lines
 * `<!-- angle:start -->` and `<!-- angle:end -->`: what is special about this chapter, the pictures to draw, the
 * examples to use; and they may improve the SEO draft between `<!-- seo:start -->` and `<!-- seo:end -->`. A refresh
 * keeps both as they are and rewrites the rest; a brief without an angle says so at the top. Briefs are in simple English (STAGING-FINISH §7, decision 11): the curriculum's own words are Hinglish, so the
 * generator takes the English it can from the lesson, and quotes the curriculum's notes as they are.
 *
 * Exit code 0 on success, 1 when --check finds a difference, 2 on a usage error.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CURRICULUM = join(ROOT, "docs", "content", "curriculum", "dsa-cp.json");
const LAUNCH = join(ROOT, "content", "launch");
const BRIEFS = join(ROOT, "docs", "content", "briefs");
/** The stages the launch content covers: their chapters get briefs now (S6-S12 come later, tracker 142w). */
export const STAGES = Object.freeze(["S0", "S1", "S2", "S3", "S4", "S5"]);
/** Every S0-S5 lesson is at least this long (STAGING-FINISH §6.1: max(reading target, 2,500)). */
export const LESSON_WORDS = 2500;
/** A quick check has this many questions at least and at most (owner decision 11: 3-5). */
export const QUIZ_MIN = 3;
export const QUIZ_MAX = 5;
/** How much of the words a section of each kind takes, before rounding. */
const KIND_WEIGHT = { why: 0.5, concept: 1, example: 2, note: 0.7, misconception: 1, interview: 1, summary: 0.5 };
const ANGLE_START = "<!-- angle:start -->";
const ANGLE_END = "<!-- angle:end -->";
const SEO_START = "<!-- seo:start -->";
const SEO_END = "<!-- seo:end -->";
const NO_ANGLE = "_Not written yet. Claude writes the angle before this brief goes to a writer: what is special about this chapter, the examples to use, the pictures to draw and the slides to show._";

/** What each kind of section is for, in a writer's words (WRITER-GUIDE §4). */
const KIND_WHAT = {
  why: "Where this shows up: a contest, an interview, real code. 2-4 short paragraphs. No story about yourself.",
  concept: "One idea, explained simply, with a small example. Bold the one line to remember.",
  example: "Worked examples: the problem, the thinking, the C++ and Java program, what it prints.",
  note: "A short list the learner keeps: traps, differences, rules. Callouts welcome.",
  misconception: "\"Many learners think X. Actually Y, because Z.\" Each one with a tiny example that shows it.",
  interview: "Questions an interviewer asks, each with the answer a strong candidate gives (2-5 sentences).",
  summary: "The cheat sheet: 5-8 bullets, then the revision card (a question and a 3-line answer).",
};

const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const text = (value, dir) => {
  if (typeof value === "string") return value;
  if (value !== null && typeof value === "object" && typeof value.$file === "string") {
    const path = resolve(dir, value.$file);
    return existsSync(path) ? readFileSync(path, "utf8") : "";
  }
  return "";
};
const countWords = (md) =>
  md
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
const cell = (s) =>
  String(s ?? "")
    .replace(/\|/g, "\\|")
    .replace(/\s*\n\s*/g, " ")
    .trim();
const thousands = (n) => n.toLocaleString("en-US");

/** Every chapter of the curriculum with its stage and module, in order. */
export function chapters(curriculum = read(CURRICULUM)) {
  const out = [];
  for (const stage of curriculum.levels) {
    for (const module of stage.modules) {
      for (const chapter of module.chapters) out.push({ stage: stage.id, module, chapter });
    }
  }
  return out;
}

/** The lesson and problems already written for a chapter (content/launch/S<n>/<chapter>/), or null parts. */
export function launchContent(stage, slug, root = LAUNCH) {
  const dir = join(root, stage, slug);
  const lessonFile = join(dir, "lesson", "item.json");
  const lesson = existsSync(lessonFile) ? read(lessonFile) : null;
  const lessonDir = dirname(lessonFile);
  const problems = [];
  const problemsDir = join(dir, "problems");
  if (existsSync(problemsDir)) {
    for (const name of readdirSync(problemsDir).sort()) {
      const file = join(problemsDir, name, "item.json");
      if (!existsSync(file)) continue;
      const item = read(file);
      problems.push({ slug: item.slug, title: item.title, level: item.level, position: item.placement?.[0]?.position ?? 0 });
    }
  }
  problems.sort((a, b) => a.position - b.position || a.slug.localeCompare(b.slug));
  return { lesson, lessonDir, problems };
}

/** The words each section gets, by its kind, adding up to about `total` (each a multiple of 50, at least 100). */
export function sectionWords(kinds, total) {
  const weights = kinds.map((k) => KIND_WEIGHT[k] ?? 1);
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => Math.max(100, Math.round((total * w) / sum / 50) * 50));
}

/** A frames@1 dry run as the writer kit's slides table (WRITER-GUIDE §6): Step, What happens, and its layers. */
export function slidesTable(visual) {
  const data = visual?.data;
  if (data?.schema !== "parikshaa.visual/frames@1" || !Array.isArray(data.frames)) return null;
  const layers = (data.layers ?? []).filter((l) => ["vars", "array", "stack", "output"].includes(l.layer));
  const head = { vars: "Variables", array: "Array", stack: "Stack", output: "Output" };
  const columns = ["Step", "What happens", ...layers.map((l) => head[l.layer])];
  const show = (layer, state) => {
    if (state === undefined) return "";
    if (layer === "vars") return (state.vars ?? []).map((v) => `${v.name} = ${typeof v.v === "string" ? v.v : JSON.stringify(v.v)}`).join(", ");
    if (layer === "output") return (state.lines ?? []).join(" / ");
    const items = (state.cells ?? state.items ?? []).map((x, i) => (i === state.active ? `*${x}*` : String(x)));
    return `[${items.join(", ")}]`;
  };
  const rows = data.frames.map((f, i) => [String(i + 1), f.caption ?? "", ...layers.map((l) => show(l.layer, f.state?.[l.id]))]);
  return [
    "> [!STEPS]",
    `> ${cell(visual.alt)}`,
    ">",
    `> | ${columns.join(" | ")} |`,
    `> |${columns.map(() => "---").join("|")}|`,
    ...rows.map((r) => `> | ${r.map(cell).join(" | ")} |`),
  ].join("\n");
}

/**
 * A first draft of the search fields (CONTENT-FORMAT §2j), from the lesson's title, outcomes and tags, inside the
 * limits where the data allows: the brief keeps a better one written over it.
 */
export function seoDraft(lesson, moduleTitle) {
  const plain = (x) => x.replace(/[`*_]/g, "").replace(/\s+/g, " ").trim();
  const name = plain(lesson.title);
  const title = name.length + " in C++ and Java".length <= 60 ? `${name} in C++ and Java` : name.slice(0, 60).trim();
  const outcomes = (lesson.outcomes ?? []).map((o) => plain(o).replace(/^can /, "").replace(/\.$/, ""));
  const list = (xs) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
  const tries = [3, 2, 1].map((n) => `Learn to ${list(outcomes.slice(0, n))} in C++ and Java.`).filter((d) => d.length <= 155);
  let description = tries[0] ?? `${name}: worked examples in C++ and Java.`;
  for (const more of [" With worked examples, common mistakes and a quick check.", " With worked examples and a quick check.", " With worked examples."]) {
    if (description.length < 120 && description.length + more.length <= 155) description += more;
  }
  const keywords = [...new Set([...(lesson.tags?.topics ?? []), ...(lesson.tags?.patterns ?? [])].map((t) => t.replace(/-/g, " ")))].slice(0, 6);
  if (moduleTitle !== undefined && keywords.length < 4) keywords.push(moduleTitle.toLowerCase().replace(/[:,]/g, ""));
  keywords.push("c++ and java");
  return { title, description, keywords: [...new Set(keywords)].slice(0, 8) };
}

/** The SEO block of a brief, as YAML lines with each field's length. */
export function seoBlock(seo) {
  return [
    "```yaml",
    `seo_title: ${JSON.stringify(seo.title)}   # ${seo.title.length} characters (at most 60)`,
    `seo_description: ${JSON.stringify(seo.description)}   # ${seo.description.length} characters (120-155)`,
    `seo_keywords: ${JSON.stringify(seo.keywords)}   # ${seo.keywords.length} (4-8)`,
    "```",
  ].join("\n");
}

/** The text between two marker lines of a brief, or null. */
const between = (md, from, to) => {
  const start = md.indexOf(from);
  const end = md.indexOf(to);
  if (start === -1 || end === -1 || end < start) return null;
  const inside = md.slice(start + from.length, end).trim();
  return inside === "" ? null : inside;
};
/** The angle a brief file already has (between its markers), or null. */
export function angleOf(md) {
  const angle = between(md, ANGLE_START, ANGLE_END);
  return angle === NO_ANGLE ? null : angle;
}
/** The SEO block a brief file already has (between its markers), or null: a refresh keeps it. */
export const seoOf = (md) => between(md, SEO_START, SEO_END);

/**
 * A chapter's brief, as Markdown.
 * @param {{ stage: string, module: object, chapter: object }} entry a chapter of the curriculum
 * @param {{ angle?: string | null, seo?: string | null, root?: string }} options the angle and SEO block to keep; the
 *   launch content's folder
 */
export function brief(entry, options = {}) {
  const { stage, module, chapter } = entry;
  const { lesson, lessonDir, problems } = launchContent(stage, chapter.slug, options.root ?? LAUNCH);
  if (lesson === null) throw new Error(`${stage}/${chapter.slug}: no lesson in content/launch to brief from`);
  const angle = options.angle ?? null;
  const total = Math.max(chapter.reading?.target_words ?? 0, LESSON_WORDS);
  const quiz = Math.min(QUIZ_MAX, Math.max(QUIZ_MIN, chapter.quiz_mcq ?? QUIZ_MIN));
  const kinds = lesson.sections.map((s) => s.kind);
  const words = sectionWords(kinds, total);
  const sections = lesson.sections.map((s, i) => ({ ...s, words: words[i], now: countWords(text(s.body, lessonDir)) }));
  const nowWords = sections.reduce((n, s) => n + s.now, 0);
  const dryRuns = lesson.sections.flatMap((s) => (s.visual?.kind === "dry-run" ? [s.visual] : []));
  const tables = lesson.sections.flatMap((s) => (s.visual?.kind === "table" ? [s.visual] : []));
  const code = lesson.sections.flatMap((s) => (s.code ?? []).map((c) => ({ ...c, section: s.heading })));
  const levels = Object.entries(chapter.problems ?? {}).filter(([, n]) => n > 0);
  const seo = seoDraft(lesson, module.title_en);
  const out = [];
  out.push(`# Lesson brief: ${lesson.title}`);
  out.push("");
  out.push(`<!-- Made by scripts/content-briefs.mjs from docs/content/curriculum/dsa-cp.json and content/launch/${stage}/${chapter.slug}/. Change only the angle (between the angle lines); run \`node scripts/content-briefs.mjs --chapter ${chapter.slug}\` to refresh the rest. -->`);
  out.push("");
  if (angle === null) out.push("> [!WARNING]\n> Draft: the angle is not written yet. Do not send this brief to a writer until it is.\n");
  out.push("For the writer: read [WRITER-GUIDE.md](../../WRITER-GUIDE.md) once, then copy [templates/lesson.md](../../templates/lesson.md)");
  out.push("and [templates/quiz.md](../../templates/quiz.md) into a folder named after the chapter, and write. Simple English. This brief");
  out.push("says what this lesson needs; the guide says how every lesson is written.");
  out.push("");
  out.push("| | |");
  out.push("|---|---|");
  out.push(`| Chapter | \`${chapter.slug}\` (its address: never changes) |`);
  out.push(`| Where | ${stage}, module "${module.title_en ?? module.title}", after: ${(chapter.prereqs ?? []).map((p) => `\`${p}\``).join(", ") || "nothing"} |`);
  out.push(`| Words | about ${thousands(total)} of lesson text (code not counted; the page now has ${thousands(nowWords)}) |`);
  out.push(`| Sections | ${sections.length}, in the order below |`);
  out.push(`| Slides | ${chapter.visual_dry_run === true ? `yes: at least 1 dry run as a \`[!STEPS]\` table (§ Slides)` : "only if a walk helps; not required"} |`);
  out.push(`| Pictures | at least 1 concept picture: WebP or PNG, 1600 px wide or more, alt text and a caption (§ Pictures) |`);
  out.push(`| Code | C++ and Java, the same program in both, each one whole and runnable; worked examples: ${chapter.worked_examples ?? 0} or more |`);
  out.push(`| Quick check | ${quiz} questions in \`quiz.md\` |`);
  out.push(`| Asked in interviews | ${chapter.interview ?? "medium"} |`);
  out.push(`| Hand in | a folder or zip \`${chapter.slug}/\` with \`lesson.md\`, \`quiz.md\` and \`images/\` |`);
  out.push("");
  out.push("## After this lesson the learner can");
  out.push("");
  for (const o of lesson.outcomes ?? []) out.push(`- ${o.replace(/^can /, "")}`);
  out.push("");
  out.push("## Angle");
  out.push("");
  out.push(ANGLE_START);
  out.push(angle ?? NO_ANGLE);
  out.push(ANGLE_END);
  out.push("");
  out.push("## Sections and words");
  out.push("");
  out.push("Keep this order and these kinds; you may make a heading clearer. Each section starts `## [kind] Heading`.");
  out.push("");
  out.push("| # | Kind | Heading | Words | What goes in it |");
  out.push("|---|---|---|---|---|");
  sections.forEach((s, i) => out.push(`| ${i + 1} | \`${s.kind}\` | ${cell(s.heading)} | ${s.words} | ${cell(KIND_WHAT[s.kind] ?? "")} |`));
  out.push("");
  out.push("## Slides");
  out.push("");
  if (dryRuns.length === 0) out.push(chapter.visual_dry_run === true ? "This chapter needs a dry run: walk the main example step by step as a `[!STEPS]` table (WRITER-GUIDE §6)." : "Not required. Add one only where a walk through the steps helps.");
  else {
    out.push(`The lesson on the page now has ${dryRuns.length === 1 ? "this walk" : "these walks"}. Keep the idea and make it better: every step one`);
    out.push("short sentence, the values after the step, 5-12 steps. The sentence above the table says what the whole walk shows.");
    for (const v of dryRuns) {
      const table = slidesTable(v);
      if (table === null) continue;
      out.push("");
      out.push(table);
    }
  }
  if (tables.length > 0) {
    out.push("");
    out.push(`Tables on the page now: ${tables.map((t) => `"${cell(t.alt)}"`).join("; ")}. Write them as Markdown tables.`);
  }
  out.push("");
  out.push("## Pictures");
  out.push("");
  out.push("At least 1 concept picture, as the angle says: what it shows, its alt text (what someone who cannot see it needs to know) and");
  out.push("its caption. WebP or PNG, at least 1600 px wide, at most 2 MB, light background, no words inside the picture, no SVG.");
  out.push("A drawing of data (an array, a table of values, a step-by-step walk) is a table or slides, not a picture.");
  out.push("");
  out.push("## Code");
  out.push("");
  out.push("Every program whole (it compiles and runs as it is), C++ first and then the same program in Java, each block marked");
  out.push("```` ```cpp run ```` / ```` ```java run ```` with its input and output blocks after it (WRITER-GUIDE §7).");
  if (code.length > 0) {
    out.push("The lesson on the page now runs these; keep what is good:");
    out.push("");
    for (const c of code) out.push(`- ${c.lang}: ${cell(c.caption ?? `a program in "${c.section}"`)}`);
  }
  const notes = [chapter.cpp_notes ? `C++: ${chapter.cpp_notes}` : null, chapter.java_notes ? `Java: ${chapter.java_notes}` : null].filter((x) => x !== null);
  if (notes.length > 0) {
    out.push("");
    out.push("The curriculum's notes on the two languages (in Hinglish; the angle says them in English):");
    out.push("");
    for (const n of notes) out.push(`- ${cell(n)}`);
  }
  out.push("");
  out.push("## Quick check");
  out.push("");
  out.push(`${quiz} questions, 4 options each, one right; each with a one-line "why". Test understanding, not a sentence from the lesson.`);
  if ((lesson.quiz ?? []).length > 0) {
    out.push("The questions on the page now (you may use an idea, in your own words):");
    out.push("");
    for (const q of lesson.quiz) out.push(`- ${cell(q.stem).slice(0, 140)}`);
  }
  out.push("");
  out.push("## The problems after this lesson");
  out.push("");
  out.push(`The learner practises these next (${levels.map(([l, n]) => `${l}: ${n}`).join(", ") || "none"}). Claude writes them; do not write them. Your examples should`);
  out.push("prepare the learner for them without solving one.");
  out.push("");
  for (const p of problems) out.push(`- \`${p.slug}\` (${p.level}): ${cell(p.title)}`);
  out.push("");
  out.push("## SEO");
  out.push("");
  out.push("Claude sets the search fields when your lesson comes in (English only: CONTENT-FORMAT §2j). They are here so your title");
  out.push("and first paragraph say the same thing in plain words. Suggest a better title if one comes to you.");
  out.push("");
  out.push(SEO_START);
  out.push(options.seo ?? seoBlock(seo));
  out.push(SEO_END);
  out.push("");
  out.push("## Before you hand it in");
  out.push("");
  out.push(`- [ ] About ${thousands(total)} words; every section of the table, in order, with its \`[kind]\`.`);
  out.push("- [ ] Simple English: short sentences, one idea in each, everyday words, no story about yourself, no links to other problem sites.");
  out.push(`- [ ] ${chapter.visual_dry_run === true ? "A dry run as a `[!STEPS]` table; " : ""}a cheat sheet (\`[summary]\`) and an interview section with 2 or more questions.`);
  out.push("- [ ] Every program runs, in C++ and in Java, and prints what you wrote under it.");
  out.push("- [ ] Every picture in `images/`, WebP or PNG, 1600 px wide or more, with alt text and a caption.");
  out.push(`- [ ] \`quiz.md\` with ${quiz} questions.`);
  out.push("");
  return out.join("\n");
}

/** Where a chapter's brief lives. */
export const briefPath = (stage, slug, dir = BRIEFS) => join(dir, stage, `${slug}.md`);

/** The briefs index: every brief there is, and whether its angle is written. */
export function index(entries, dir = BRIEFS) {
  const rows = [];
  for (const e of entries) {
    const path = briefPath(e.stage, e.chapter.slug, dir);
    if (!existsSync(path)) continue;
    const angle = angleOf(readFileSync(path, "utf8"));
    rows.push(`| ${e.stage} | [\`${e.chapter.slug}\`](${e.stage}/${e.chapter.slug}.md) | ${angle === null ? "draft (no angle)" : "ready"} |`);
  }
  return [
    "# Lesson briefs",
    "",
    "<!-- Made by scripts/content-briefs.mjs: run it again after adding a brief. -->",
    "",
    "One brief per chapter, for the owner's writers (tracker 142w; owner decision 11). How to write a lesson:",
    "[WRITER-GUIDE.md](../WRITER-GUIDE.md); the files to copy: [templates/](../templates/). DSA editorials have no brief: Claude",
    "writes them. Briefs are made from the curriculum and the content: `node scripts/content-briefs.mjs --chapter <slug>`.",
    "",
    "| Stage | Chapter | State |",
    "|---|---|---|",
    ...rows,
    "",
  ].join("\n");
}

/**
 * The command: writes (or checks) the briefs, returns the exit code. `options` (for tests): `out` and `err` for what
 * it prints, `dir` for the briefs folder, `root` for the launch content, `curriculum` for the curriculum.
 */
export function main(argv, options = {}) {
  const out = options.out ?? ((s) => process.stdout.write(s));
  const err = options.err ?? ((s) => process.stderr.write(s));
  const usage = (message) => {
    err(`${message}\nusage: node scripts/content-briefs.mjs (--chapter <slug> | --stage <S0-S5> | --all | --check) [--stdout]\n`);
    return 2;
  };
  const dir = options.dir ?? BRIEFS;
  const root = options.root ?? LAUNCH;
  const all = chapters(options.curriculum ?? read(CURRICULUM)).filter((e) => STAGES.includes(e.stage));
  let pick = null;
  let check = false;
  let stdout = false;
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--chapter") {
      const slug = argv[++i];
      const found = all.filter((e) => e.chapter.slug === slug);
      if (found.length === 0) return usage(`--chapter: no chapter "${slug}" in S0-S5 of the curriculum`);
      pick = [...(pick ?? []), ...found];
    } else if (a === "--stage") {
      const stage = argv[++i];
      if (!STAGES.includes(stage)) return usage(`--stage takes ${STAGES.join(", ")}`);
      pick = [...(pick ?? []), ...all.filter((e) => e.stage === stage)];
    } else if (a === "--all") pick = all;
    else if (a === "--check") check = true;
    else if (a === "--stdout") stdout = true;
    else return usage(`unknown argument ${a}`);
  }
  if (check) {
    const differ = [];
    for (const e of all) {
      const path = briefPath(e.stage, e.chapter.slug, dir);
      if (!existsSync(path)) continue;
      const now = readFileSync(path, "utf8");
      if (brief(e, { angle: angleOf(now), seo: seoOf(now), root }) !== now) differ.push(relative(ROOT, path));
    }
    const indexPath = join(dir, "README.md");
    if (existsSync(indexPath) && readFileSync(indexPath, "utf8") !== index(all, dir)) differ.push(relative(ROOT, indexPath));
    out(differ.length === 0 ? "every brief matches the curriculum and the content\n" : `out of date (run the generator for these): ${differ.join(", ")}\n`);
    return differ.length === 0 ? 0 : 1;
  }
  if (pick === null) return usage("say which briefs: --chapter <slug>, --stage <S0-S5> or --all");
  for (const e of pick) {
    const path = briefPath(e.stage, e.chapter.slug, dir);
    const before = existsSync(path) ? readFileSync(path, "utf8") : "";
    const md = brief(e, { angle: angleOf(before), seo: seoOf(before), root });
    if (stdout) out(md);
    else {
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, md);
      out(`wrote ${relative(ROOT, path)}\n`);
    }
  }
  if (!stdout) writeFileSync(join(dir, "README.md"), index(all, dir));
  return 0;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
