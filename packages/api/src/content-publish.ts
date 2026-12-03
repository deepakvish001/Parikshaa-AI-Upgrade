import { questionId, validateQuestion, type CodeQuestion, type CodeTest, type Question } from "@parikshaa/core";
import type { ContentType, GateProblem } from "@parikshaa/store";
import { defaultSet, type Built, type BuiltTest } from "./content-gates.js";
import type { ContentChecker, DsaItem, HandsOn, KeptHandsOn, LessonItem, McqItem, SqlItem, Tags, Visual } from "./content/types.js";
import type { KeptTests } from "./test-sets.js";

/**
 * What a content item becomes on the practice site when it is published
 * (docs/content/CONTENT-FORMAT.md §4–§7, "Stored as"): a `practice_problems`
 * row for a DSA, SQL or MCQ item; a `prep_lessons` row for a lesson, with its
 * quiz and hands-on tasks as problems of their own. Projects and system design
 * have no page on Learn yet, so they stay drafts.
 *
 * Variants are not per learner yet: the projection is the default set's.
 * Hint rungs after the first, revision cards, related links, per-language
 * time limits and company claims stay with the item in `content_items` until
 * the platform has a place for them (CONTENT-FORMAT §12).
 */

export interface ProblemProjection {
  readonly slug: string;
  readonly title: string;
  readonly question: Question;
  readonly difficulty: "easy" | "medium" | "hard";
  readonly tags: readonly string[];
  readonly editorial: string;
  readonly hint: string;
}

export interface LessonProjection {
  readonly slug: string;
  readonly title: string;
  readonly body: string;
  readonly estMinutes: number;
  readonly videoUrl: string;
}

export type Projection =
  | { readonly kind: "problem"; readonly problem: ProblemProjection }
  | { readonly kind: "lesson"; readonly lesson: LessonProjection; readonly quiz: readonly ProblemProjection[]; readonly handsOn: readonly ProblemProjection[] }
  | { readonly kind: "none"; readonly reason: string };

export const NOT_ON_LEARN: Partial<Record<ContentType, string>> = {
  project: "Learn has no project page yet (Kadam 3/4): a project stays a draft until it does.",
  "system-design": "Learn has no system design page yet (Kadam 3/4): a design case stays a draft until it does.",
};

const LESSON_BODY_MAX = 200_000;

const FENCE: Record<string, string> = { c: "c", cpp: "cpp", java: "java", python: "python", javascript: "javascript", sql: "sql" };

/**
 * A problem's tags, once each: `first` (an MCQ's section and topic, a lesson's course), then the item's topics, patterns
 * and extra labels. Learn's aptitude screen groups choice questions by the first two (section, then topic).
 */
const tagsOf = (tags: Tags, first: readonly string[] = []) => [...new Set([...first, ...tags.topics, ...(tags.patterns ?? []), ...(tags.extra ?? [])])];

const fenced = (lang: string, src: string) => {
  const ticks = src.includes("```") ? "````" : "```";
  return `${ticks}${FENCE[lang] ?? lang}\n${src.replace(/\n+$/, "")}\n${ticks}`;
};

const FRAMES_SCHEMA = "parikshaa.visual/frames@1";

/**
 * How a published text is written: `now`, or `before-142p`, as the server before plan 142p (3 Dec 2026) wrote it (an
 * authored dry run as a table, `viz:` markers in the code, a description in `*` whatever it holds). Only re-projecting
 * the live rows asks for the second (content-reproject.ts): a row holding it was written by a publish, and is written
 * again; a row holding neither was edited on the site, and is left.
 */
export type TextFormat = "now" | "before-142p";

/**
 * A line of text in italics. The brand Markdown has no escapes, and its `*` emphasis ends at the next `*`: a
 * description with one in it (`a * a + b * b = 13`, 15 dry runs' and 4 code captions' in S0-S5, 3 Dec 2026) went live
 * half italic, with a stray `*` at its end. Such a line is put in `_` (none of them holds one), else left upright.
 * Inside, the renderer still reads a `*` pair that touches words (`2+3*4 ... dal*2`) as italics: 6 S4-S5 trace alts
 * lose those stars until it has an escape or the text says `×`.
 */
function emphasised(text: string, format: TextFormat): string {
  if (format === "before-142p" || !text.includes("*")) return `*${text}*`;
  return text.includes("_") ? text : `_${text}_`;
}

/**
 * A visual as text, until Learn draws them (P15, P20a): anything as what it shows, its `alt`. An authored dry run
 * (frames@1) then lists its steps' captions, numbered (plan 142p, 3 Dec 2026: the 112 S0-S5 lesson dry runs went live
 * as the table below, a line of pipes with an empty Note column: frames@1 keeps a step's text in `caption`, and the
 * brand Markdown has no table). A dry run of `vars` and `note` (content/samples) stays a table of its frames. A traced
 * one (trace@1, the DSA editorials) is its alt alone: its `frames` is a range, and its steps come from running it (P04).
 */
export function visualText(visual: Visual, format: TextFormat = "now"): string {
  const frames = visual.data.frames;
  const alt = emphasised(visual.alt, format);
  if (format === "now" && visual.data.schema === FRAMES_SCHEMA && Array.isArray(frames)) {
    const captions = frames.flatMap((f) => (typeof f === "object" && f !== null && typeof f.caption === "string" && f.caption.trim() !== "" ? [f.caption.trim().replace(/\s*\n\s*/g, " ")] : []));
    return [alt, ...(captions.length === 0 ? [] : ["", ...captions.map((c, i) => `${i + 1}. ${c}`)])].join("\n");
  }
  if (visual.kind === "dry-run" && Array.isArray(frames) && frames.length > 0) {
    const rows = frames.filter((f): f is Record<string, unknown> => typeof f === "object" && f !== null);
    const vars = [...new Set(rows.flatMap((f) => (typeof f.vars === "object" && f.vars !== null ? Object.keys(f.vars) : [])))];
    const cell = (v: unknown) => String(typeof v === "object" && v !== null ? JSON.stringify(v) : (v ?? "")).replace(/\|/g, "\\|").replace(/\n/g, " ");
    const head = ["Step", ...vars, "Note"];
    return [
      alt,
      "",
      `| ${head.join(" | ")} |`,
      `| ${head.map(() => "---").join(" | ")} |`,
      ...rows.map((f) => `| ${[cell(f.step), ...vars.map((v) => cell((f.vars as Record<string, unknown> | undefined)?.[v])), cell(f.note)].join(" | ")} |`),
    ].join("\n");
  }
  return alt;
}

/**
 * A line's trailing dry-run marker: `// viz: leaf`, `# viz: combine-left`, nothing after it. Line by line (`m`), and a
 * line ending `\r\n` is a line too: a ZIP made on Windows keeps its line endings, and `$` stops before the `\r`.
 */
const VIZ_MARKER = /[ \t]*(?:\/\/|#) viz: [a-z0-9_-]+[ \t]*$/gm;

/**
 * Solution code as a learner reads it: each line's trailing `// viz: <id>` or `# viz: <id>` gone. The marker names a
 * step of the traced dry run (trace@1) for the runner harness (P04); on Learn it was noise (plan 142p, 3 Dec 2026:
 * 9,261 `//` and 4,629 `#` markers in the 1,672 S0-S5 editorials' C++, Java and Python, every one a whole trailing
 * comment). Exactly that form only: `#include`, `// vizier`, a string holding the words and any other comment stay.
 * A line that held only a marker stays, empty (none in S0-S5): the player highlights a step's line by its number in
 * the tab the learner reads, the same text (F2-dryrun.md §3.2.3, "line numbers unchanged").
 */
export function stripVizMarkers(src: string): string {
  return src.replace(VIZ_MARKER, "");
}

/** The editorial with its markers replaced: the references' code for `[[code-tabs]]` (without dry-run markers), each visual as text. */
function editorialText(md: string, code: readonly { readonly lang: string; readonly src: string }[], visuals: readonly Visual[], format: TextFormat): string {
  return md
    .replace(/\[\[code-tabs\]\]/g, () => code.map((c) => fenced(c.lang, format === "now" ? stripVizMarkers(c.src) : c.src)).join("\n\n"))
    .replace(/\[\[visual:([a-z0-9-]+)\]\]/g, (m, id: string) => {
      const v = visuals.find((x) => x.id === id);
      return v === undefined ? m : visualText(v, format);
    });
}

const checkerOf = (c: ContentChecker | undefined): CodeQuestion["checker"] | undefined => (c === undefined || c.kind === "exact" ? undefined : c);

/** The gates' tests as a question's: weight 1 each. The same tests give the same JSON, so a draft and its problem share one stored set. */
export const codeTests = (tests: readonly BuiltTest[]): CodeTest[] =>
  tests.map((t) => ({ id: t.id, input: t.input, expected: t.expected, hidden: t.hidden, weight: 1, ...(t.explanation === undefined ? {} : { explanation: t.explanation }) }));

/** A problem's tests from what the gates made: the reference to them in storage when the draft keeps one (test-sets.ts), else inline. */
const testsOf = (built: Built): Pick<CodeQuestion, "tests" | "storedTests"> =>
  built.storedTests !== undefined ? { storedTests: built.storedTests } : { tests: codeTests(built.tests ?? []) };

function dsa(original: DsaItem, built: Built, format: TextFormat): ProblemProjection {
  const item = defaultSet(original);
  const references = item.languages.flatMap((lang) => item.solutions.filter((s) => s.role === "reference" && s.lang === lang).slice(0, 1));
  const checker = checkerOf(item.checker);
  const question: CodeQuestion = {
    id: questionId(item.slug),
    kind: "code",
    stem: item.statement,
    maxScore: 10,
    rubric: [],
    language: "python",
    languages: [...item.languages],
    starters: { ...item.starters } as Record<string, string>,
    inputFormat: item.input_format,
    outputFormat: item.output_format,
    constraints: item.constraints,
    ...testsOf(built),
    ...(checker === undefined ? {} : { checker }),
    limits: { timeMs: Math.max(...Object.values(item.limits.time_ms).map(Number)), memoryMb: item.limits.memory_mb },
  };
  return {
    slug: item.slug,
    title: item.title,
    question,
    difficulty: item.difficulty,
    tags: tagsOf(item.tags),
    editorial: editorialText(item.editorial, references, item.visuals ?? [], format),
    hint: item.hints[0] ?? "",
  };
}

function sql(original: SqlItem, built: Built, format: TextFormat): ProblemProjection {
  const item = defaultSet(original);
  const question: CodeQuestion = {
    id: questionId(item.slug),
    kind: "code",
    stem: item.stem,
    maxScore: 10,
    rubric: [],
    language: "sql",
    languages: ["sql"],
    starter: item.starter,
    outputFormat: "One row to a line, columns separated by a tab, `NULL` for a null.",
    ...testsOf(built),
    ...(item.order_matters ? {} : { checker: { kind: "unordered" as const } }),
  };
  const code = [item.reference, ...(item.alternatives ?? [])].map((src) => ({ lang: "sql", src }));
  return { slug: item.slug, title: item.title, question, difficulty: item.difficulty, tags: tagsOf(item.tags), editorial: editorialText(item.editorial, code, [], format), hint: item.hints[0] ?? "" };
}

function mcq(original: McqItem, built: Built): ProblemProjection {
  const item = defaultSet(original);
  const values = built.values ?? {};
  const fill = (s: string) => s.replace(/\{\{([a-z][a-z0-9_]{0,30})\}\}/g, (m, n: string) => (n in values ? String(values[n]) : m));
  const stem = fill(item.stem) + (item.kind === "numeric" && item.unit !== undefined ? `\n\nGive the answer in ${item.unit}.` : "");
  const passage = item.passage === undefined ? {} : { passage: { id: item.passage.id, text: fill(item.passage.text), ...(item.passage.title === undefined ? {} : { title: item.passage.title }) } };
  const question: Question =
    item.kind === "numeric"
      ? { id: questionId(item.slug), kind: "numeric", stem, maxScore: 1, rubric: [], expected: item.answer ?? 0, tolerance: item.tolerance ?? 0, ...passage }
      : { id: questionId(item.slug), kind: "mcq", stem, maxScore: 1, rubric: [], options: (item.options ?? []).map(fill), correctIndex: item.correct ?? 0, ...passage };
  // From the default set, like every other text: a shortcut may name a variant parameter ({{up}}).
  const shortcut = (item as { shortcut?: string }).shortcut;
  return {
    slug: item.slug,
    title: item.title,
    question,
    difficulty: item.difficulty,
    tags: tagsOf(item.tags, [item.section, item.topic]),
    editorial: fill(item.explanation) + (shortcut === undefined ? "" : `\n\n> **Shortcut:** ${fill(shortcut)}`),
    hint: "",
  };
}

/**
 * A hands-on task's tests as its problem's question holds them: weight 1 unless the item gives one, no group or note.
 * The same tests give the same JSON, so a lesson's draft and its task's problem share one stored set (`storeHandsOn`).
 */
export const handsOnTests = (h: HandsOn): CodeTest[] => h.tests.map((t) => ({ id: t.id, input: t.input, expected: t.expected, hidden: t.hidden, weight: t.weight ?? 1 }));

/**
 * A lesson item as its draft keeps it in `content_items.item` (plan 142o, owner, 3 Dec 2026: "Storage me rakho"; on
 * staging 84 of 198 hands-on sets were over 64 KiB, the item column ~26 MB): each hands-on task whose tests `keep`
 * puts in storage (over 64 KiB) holds their reference, `storedTests` with the samples, in place of `tests`; the rest
 * of the item as it came, a task already holding a reference too. `keep` gets the task's problem's tests
 * (`handsOnTests`), so the object is the one publishing names. `stored` is how many tasks went to storage; with none
 * the item given is given back. Whatever `keep` throws (TestsUnavailable) comes through, and the caller writes nothing
 * of the item: never one with some tasks moved and others not.
 *
 * A stored task keeps its tests only as its problem does: a weight always, and each test's `group`, `milestone` and
 * `note` kept nowhere, in the item or the object (re-importing the same version is skipped by the hash, so they do not
 * come back). Nothing reads them from a kept item: the rules and the shortfall read the incoming upload's item, before
 * this, and the bundle in the repository keeps them. A feature that wants them later reads the bundle, not this.
 */
export async function storeHandsOn(item: unknown, keep: (tests: readonly CodeTest[]) => Promise<KeptTests>): Promise<{ readonly item: unknown; readonly stored: number }> {
  const tasks = typeof item === "object" && item !== null ? (item as { hands_on?: unknown }).hands_on : undefined;
  if (!Array.isArray(tasks)) return { item, stored: 0 };
  let stored = 0;
  const handsOn: KeptHandsOn[] = [];
  for (const task of tasks as readonly KeptHandsOn[]) {
    if (typeof task !== "object" || task === null || !("tests" in task) || !Array.isArray(task.tests)) {
      handsOn.push(task);
      continue;
    }
    const kept = await keep(handsOnTests(task));
    if ("tests" in kept) {
      handsOn.push(task);
      continue;
    }
    const { tests: _, ...rest } = task;
    handsOn.push({ ...rest, storedTests: kept.storedTests });
    stored++;
  }
  return stored === 0 ? { item, stored } : { item: { ...(item as object), hands_on: handsOn }, stored };
}

/** A child problem's slug: the lesson's, then a suffix, cut so the whole stays a slug (80 characters). */
export function childSlug(lesson: string, suffix: string): string {
  const tail = `-${suffix}`;
  return `${lesson.slice(0, 80 - tail.length).replace(/-+$/, "")}${tail}`;
}

/** A lesson's sections as Markdown: a heading each, its text, its code, its picture as text, its questions and answers. */
export function lessonBody(item: LessonItem, format: TextFormat = "now"): string {
  const parts: string[] = [];
  for (const s of item.sections) {
    parts.push(`## ${s.heading}`, s.body.trim());
    for (const c of s.code ?? []) {
      parts.push(fenced(c.lang, c.src));
      if (c.caption !== undefined) parts.push(emphasised(c.caption, format));
      if (c.expected_output !== undefined) parts.push(`Output:\n\n${fenced("text", c.expected_output)}`);
    }
    if (s.visual !== undefined) parts.push(visualText(s.visual, format));
    for (const qa of s.qa ?? []) parts.push(`**Q:** ${qa.q}\n\n**A:** ${qa.a}`);
  }
  return `${parts.join("\n\n")}\n`;
}

function lesson(original: LessonItem, format: TextFormat): Extract<Projection, { kind: "lesson" }> {
  const item = defaultSet(original);
  const tags = tagsOf(item.tags, [item.course]);
  const quiz = item.quiz.map((q, i): ProblemProjection => {
    const slug = childSlug(item.slug, `q${i + 1}`);
    return {
      slug,
      title: `${item.title.slice(0, 140)}: question ${i + 1}`,
      question: { id: questionId(slug), kind: "mcq", stem: q.stem, maxScore: 1, rubric: [], options: [...q.options], correctIndex: q.correct },
      difficulty: item.difficulty,
      tags,
      editorial: q.explanation,
      hint: "",
    };
  });
  // A draft's item may hold a task's tests as their reference in storage (`storeHandsOn`): its problem gets the same one.
  const handsOn = ((item.hands_on ?? []) as readonly KeptHandsOn[]).map((h): ProblemProjection => {
    const slug = childSlug(item.slug, h.id);
    const checker = checkerOf(h.checker);
    return {
      slug,
      title: h.title,
      question: {
        id: questionId(slug),
        kind: "code",
        stem: h.task,
        maxScore: 10,
        rubric: [],
        language: h.lang,
        languages: [h.lang],
        starter: h.starter,
        ...("storedTests" in h ? { storedTests: h.storedTests } : { tests: handsOnTests(h) }),
        ...(checker === undefined ? {} : { checker }),
      },
      difficulty: item.difficulty,
      tags,
      editorial: `${fenced(h.lang, h.solution)}\n`,
      hint: "",
    };
  });
  return {
    kind: "lesson",
    lesson: { slug: item.slug, title: item.title, body: lessonBody(item, format), estMinutes: Math.min(600, Math.max(1, item.est_minutes)), videoUrl: item.video_url ?? "" },
    quiz,
    handsOn,
  };
}

/**
 * An item's base text as Learn shows it once published, without running
 * anything: the title, then the statement, the stem (an MCQ's solver values
 * not filled in) or the lesson's body. What the language rule compares with
 * the live version's (F1-A2: `ContentStore.publishedTexts` reads the same from
 * the live row).
 */
export function shownText(type: ContentType, original: unknown): string {
  if (type === "dsa-problem") {
    const item = defaultSet(original as DsaItem);
    return `${item.title}\n${item.statement}`;
  }
  if (type === "sql-problem" || type === "mcq") {
    const item = defaultSet(original as SqlItem | McqItem);
    const unit = type === "mcq" && (item as McqItem).kind === "numeric" && (item as McqItem).unit !== undefined ? `\n\nGive the answer in ${(item as McqItem).unit}.` : "";
    return `${item.title}\n${item.stem}${unit}`;
  }
  if (type === "lesson") {
    const item = defaultSet(original as LessonItem);
    return `${item.title}\n${lessonBody(item)}`;
  }
  return "";
}

/** What an item is published as; with `before-142p`, the text as the server before plan 142p wrote it (`TextFormat`). */
export function project(type: ContentType, item: unknown, built: Built, format: TextFormat = "now"): Projection {
  if (type === "dsa-problem") return { kind: "problem", problem: dsa(item as DsaItem, built, format) };
  if (type === "sql-problem") return { kind: "problem", problem: sql(item as SqlItem, built, format) };
  if (type === "mcq") return { kind: "problem", problem: mcq(item as McqItem, built) };
  if (type === "lesson") return lesson(item as LessonItem, format);
  return { kind: "none", reason: NOT_ON_LEARN[type] ?? "Learn cannot show this yet." };
}

/** What the site would refuse in a projection: checked with the gates, so a passed item can always be published. */
export function projectionProblems(projection: Projection): GateProblem[] {
  const out: GateProblem[] = [];
  const problem = (p: ProblemProjection, what: string) => {
    if (p.title.length > 160) out.push({ gate: "store", message: `${what}: the title is over 160 characters` });
    for (const x of validateQuestion(p.question, what)) out.push({ gate: "store", message: `${x.path}: ${x.message}` });
  };
  if (projection.kind === "problem") problem(projection.problem, "problem");
  if (projection.kind === "lesson") {
    if (projection.lesson.body.length > LESSON_BODY_MAX) out.push({ gate: "store", message: `the lesson's text is ${projection.lesson.body.length} characters; at most ${LESSON_BODY_MAX} fit` });
    projection.quiz.forEach((q, i) => problem(q, `quiz[${i}]`));
    projection.handsOn.forEach((h) => problem(h, `hands_on ${h.slug}`));
    const slugs = [projection.lesson.slug, ...projection.quiz.map((q) => q.slug), ...projection.handsOn.map((h) => h.slug)];
    if (new Set(slugs.slice(1)).size !== slugs.length - 1) out.push({ gate: "store", message: "two of the lesson's quiz and hands-on problems would get the same address" });
  }
  return out;
}
