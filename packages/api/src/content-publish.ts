import { createHash } from "node:crypto";
import {
  buildAuthored,
  familyOf,
  guardVisualDoc,
  isTextLanguage,
  questionId,
  unitLine,
  validateQuestion,
  VISUAL_LIMITS,
  isWebQuestion,
  WEB_LANGUAGE,
  webFileKind,
  type CodeQuestion,
  type ProblemExtras,
  type ProblemExtrasText,
  type CodeTest,
  type Question,
  type TextLanguage,
  type VisualDoc,
} from "@parikshaa/core";
import { guardScene, SCENE_LIMITS } from "@parikshaa/core/scene";
import {
  contentSeo,
  lessonTextOverlay,
  moduleTextOverlay,
  seoOf,
  STORED_VISUAL_KINDS,
  type ContentSeo,
  problemTextOverlay,
  trackTextOverlay,
  type ContentType,
  type GateProblem,
  type MediaText,
  type MediaUseInput,
  type ModuleTextOverlay,
  type StoredVisualKind,
  type TrackTextOverlay,
  type Translations,
  type VisualAlt,
  type VisualInput,
} from "@parikshaa/store";
import { canonicalJson } from "./content-bundle.js";
import { defaultSet, type Built, type BuiltTest } from "./content-gates.js";
import { extrasOf } from "./content-extras.js";
import { webSetup } from "./content-rules.js";
import { collectMedia } from "./content-media-refs.js";
import { localizeItem } from "./content-text.js";
import { currentVisuals, traceVisualsOf } from "./content-visuals.js";
import { newlinesAsSpaces, withoutTrailing } from "./linear-text.js";
import type { ContentChecker, DsaItem, HandsOn, KeptHandsOn, LabItem, Level, LessonItem, LessonSection, LessonTextOverlay, McqItem, ProblemTextOverlay, Project2Item, SqlItem, Tags, Visual, WebItem } from "./content/types.js";
import { isProject2 } from "./content/schema-file.js";
import type { LabBuilt } from "./content-lab.js";
import type { KeptTests } from "./test-sets.js";

/**
 * What a content item becomes on the practice site when it is published
 * (docs/content/CONTENT-FORMAT.md §4–§7, "Stored as"): a `practice_problems`
 * row for a DSA, SQL or MCQ item; a `prep_lessons` row for a lesson, with its
 * quiz and hands-on tasks as problems of their own. Projects and system design
 * have no page on Learn yet, so they stay drafts.
 *
 * Variants are not per learner yet: the projection is the default set's.
 * A DSA or SQL problem's extras (migration 0100, lane L4a: its level, every
 * hint rung, approaches, related slugs, topics, patterns, company claims and
 * the v1.2 predict question, doubts, follow-ups, facts and video) go on the
 * live row with it (`extrasOf`), their text in other languages in each
 * overlay's `extras`; the first hint stays the row's `hint` too, for the
 * tutor. Revision cards stay with the item in `content_items` (CONTENT-FORMAT
 * §12). Each language's time limit goes in the
 * question (`limits.timeMsByLanguage`, beside the largest as `timeMs`), and the
 * search fields (`seo`) on the problem's or lesson's row (`pageSeo`).
 *
 * Dry runs (plan P20a, lane 3A): each visual Learn can draw is a row of
 * `content_visuals` (`visualsOf`), and the text keeps its marker,
 * `[[visual:<id>]]`, where it stands: a DSA editorial's traced dry run whose
 * doc is built for what the item holds now (content-visuals.ts), a lesson
 * section's hand-written one (frames@1) as it builds (`buildAuthored`). Every
 * other visual is text, as before: its alt, a frames@1 dry run's numbered
 * captions, a table's cells as a GFM table (coordinator, 8 Dec 2026: the 14
 * lesson tables stay tables, with no row). A marker is never written without
 * its row: publishing writes both in one transaction (content-uploads.ts
 * SiteWriter, ContentStore.setLiveText), and a reader without the player gets
 * each marker as its alt text (core content-markers.ts `withMarkerAlt`).
 *
 * Pictures (plan P20b): each `[[img:<key>]]` stays in the text, and the
 * picture it names is a use (`content_media_uses`) of the row it shows on,
 * opened by the lock that guards its text (`mediaOf`): a problem's statement
 * or editorial, or the lesson (a lesson's quiz and hands-on problems take the
 * lesson's). An MCQ's `images[]` are its question's `images` too, by hash.
 */

export interface ProblemProjection {
  readonly slug: string;
  readonly title: string;
  readonly question: Question;
  readonly difficulty: "easy" | "medium" | "hard";
  readonly tags: readonly string[];
  readonly editorial: string;
  readonly hint: string;
  /** A DSA or SQL problem's level (migration 0100); absent for an MCQ and a lesson's quiz and hands-on problems (none). */
  readonly level?: Level | null;
  /** A DSA or SQL problem's extras (migration 0100, `extrasOf`); absent for the rest (none). */
  readonly extras?: ProblemExtras;
}

export interface LessonProjection {
  readonly slug: string;
  readonly title: string;
  readonly body: string;
  readonly estMinutes: number;
  readonly videoUrl: string;
}

/**
 * What an item is published as. `visuals`: the dry runs its text marks (`[[visual:<key>]]`), each a `content_visuals`
 * row of the problem (opened with its editorial) or of the lesson; none in a format before `now`. `media`: the
 * pictures its texts show, as uses of its rows (`mediaOf`).
 */
export type Projection =
  | { readonly kind: "problem"; readonly problem: ProblemProjection; readonly visuals: readonly VisualInput[]; readonly media: ItemMedia }
  | {
      readonly kind: "lesson";
      readonly lesson: LessonProjection;
      readonly quiz: readonly ProblemProjection[];
      readonly handsOn: readonly ProblemProjection[];
      readonly visuals: readonly VisualInput[];
      readonly media: ItemMedia;
    }
  /** A project (`project@2`) stands in tables of its own, whole: its page takes each language's words from the item. */
  | { readonly kind: "project"; readonly project: Project2Item; readonly visuals: readonly VisualInput[]; readonly media: ItemMedia }
  /** A lab (`lab@1`) too, with what its gates made. */
  | { readonly kind: "lab"; readonly lab: LabItem; readonly built: LabBuilt; readonly visuals: readonly VisualInput[]; readonly media: ItemMedia }
  | { readonly kind: "none"; readonly reason: string };

export const NOT_ON_LEARN: Partial<Record<ContentType, string>> = {
  project: "A project in the old form (project@1) has no page: write it as project@2 (docs/content/PROJECT.md).",
  "system-design": "Learn has no system design page yet (Kadam 3/4): a design case stays a draft until it does.",
};

const LESSON_BODY_MAX = 200_000;

const FENCE: Record<string, string> = { c: "c", cpp: "cpp", java: "java", python: "python", javascript: "javascript", sql: "sql", bash: "bash" };

/**
 * A problem's tags, once each: `first` (an MCQ's section and topic, a lesson's course), then the item's topics, patterns
 * and extra labels. Learn's aptitude screen groups choice questions by the first two (section, then topic).
 */
const tagsOf = (tags: Tags, first: readonly string[] = []) => [...new Set([...first, ...tags.topics, ...(tags.patterns ?? []), ...(tags.extra ?? [])])];
/**
 * A code problem's tags. An ML or web problem's leave out its patterns: they name the trick, and for a find-the-bug
 * problem the bug, and a row's tags are in every list, search, filter and page. Staff keep them, in the item and in the
 * row's extras, which no learner route serves. A DSA problem's tags name its patterns on purpose, as they always did.
 */
const problemTags = (item: { readonly slug: string; readonly tags: Tags }): string[] => {
  if (familyOf(item.slug) === "dsa") return tagsOf(item.tags);
  const named = new Set((item.tags.patterns ?? []).map((t) => t.toLowerCase()));
  return tagsOf({ ...item.tags, patterns: [] }).filter((t) => !named.has(t.toLowerCase()));
};

const fenced = (lang: string, src: string) => {
  const ticks = src.includes("```") ? "````" : "```";
  return `${ticks}${FENCE[lang] ?? lang}\n${withoutTrailing(src, "\n")}\n${ticks}`;
};

const FRAMES_SCHEMA = "parikshaa.visual/frames@1";

/** The sentences publishing writes itself: a numeric MCQ's unit line, an SQL problem's output format, a lesson's quiz question's title. */
interface Said {
  readonly unit: (unit: string) => string;
  readonly sqlOutput: string;
  /** A lesson's quiz question's problem title: the lesson's, cut to 140 characters, and its number (`n`, from 1). */
  readonly quizTitle: (lesson: string, n: number) => string;
}

/**
 * Publishing's sentences in each language. An item's own language always gets the English ones, whatever it is: they
 * are what every projection said before P19, what the live rows hold, and what the language rule compares a new
 * version with (`shownText`, F1-A2; review of H1, 3 Dec 2026). Only a translation's projection (`projectIn`) says
 * them in its language, among its words.
 */
const SAID: Readonly<Record<TextLanguage, Said>> = {
  en: {
    unit: (unit) => unitLine("en", unit),
    sqlOutput: "One row to a line, columns separated by a tab, `NULL` for a null.",
    quizTitle: (lesson, n) => `${lesson.slice(0, 140)}: question ${n}`,
  },
  // Faisle "Hinglish projection ke apne shabd" (3 Dec 2026): a quiz question's title says "sawaal n" (slice H3).
  "hi-Latn": {
    unit: (unit) => unitLine("hi-Latn", unit),
    sqlOutput: "Har row ek line me, columns ke beech ek tab, null ke liye `NULL`.",
    quizTitle: (lesson, n) => `${lesson.slice(0, 140)}: sawaal ${n}`,
  },
};

/**
 * How a published text is written: `now`; `before-3a`, as the server from lane 1A until lane 3A wrote it (every
 * visual as text, no `[[visual:<id>]]` marker: what `now` writes for a visual Learn cannot draw, and what a publish
 * writes first, before the rows and markers, content-uploads.ts SiteWriter; and no "Input:" block for a lesson's code,
 * lane 3D, which came in the same wave); `142p`, as the server from plan 142p (3
 * Dec 2026) until lane 1A wrote it (a dry run's steps without their loop state, a table visual as its description
 * alone, a lesson's sections without their callouts); or `before-142p`, as the server before plan 142p wrote it (an
 * authored dry run as a table, `viz:` markers in the code, a description in `*` whatever it holds). Only
 * re-projecting the live rows asks for the earlier three (content-reproject.ts): a row holding one of them was
 * written by a publish, and is written again; a row holding none was edited on the site, and is left.
 */
export type TextFormat = "now" | "before-3a" | "142p" | "before-142p";

/**
 * The formats a publish has written, newest first: what re-projecting takes for a row a publish wrote. A format a new
 * server stops writing goes in here, or re-projecting takes every row an earlier one wrote for a staff edit, and
 * leaves it (lane 3A: 1,672 editorials and 112 lessons would never get their dry runs, and nothing would say why).
 */
export const TEXT_FORMATS: readonly TextFormat[] = ["now", "before-3a", "142p", "before-142p"];

/** Whether a format writes what lane 1A added: a dry run step's loop state, a table visual's cells, a lesson section's callout. */
const since1A = (format: TextFormat) => format === "now" || format === "before-3a";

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

/** Text as inline code: in backticks, more of them than any run it holds (CommonMark), spaced from them when it holds one. */
function inlineCode(text: string): string {
  const longest = Math.max(0, ...(text.match(/`+/g) ?? []).map((run) => run.length));
  const ticks = "`".repeat(longest + 1);
  return longest === 0 ? `${ticks}${text}${ticks}` : `${ticks} ${text} ${ticks}`;
}

/**
 * Markdown source as one cell of a GFM table: each `|` written `\|`, as GFM asks ("including inside other inline
 * spans"), and nothing else touched. A backslash stays as it is, on purpose: a cell is Markdown, not plain text (code's
 * `\\` is two backslashes, an author's `\*` an escape), and both readers take `\|` as a pipe wherever it stands, a
 * backslash before it included (the brand Markdown's cells(); cmark-gfm's unescape_pipes), so a cell's `a\|b` reads
 * back as `a\|b`. Doubling the backslash too, as CodeQL's js/incomplete-sanitization asks, would show learners two.
 */
export function pipesEscaped(markdown: string): string {
  return markdown.split("|").join("\\|");
}

/** A table cell as GFM writes one: on one line, its pipes escaped (the brand Markdown reads `\|` as a pipe). */
const tableCell = (value: unknown) =>
  pipesEscaped(newlinesAsSpaces(String(typeof value === "object" && value !== null ? JSON.stringify(value) : (value ?? "")))).trim();

/**
 * A table visual's `data` (`headers`, `rows` of cells) as a GFM table (plan 1A, STAGING-FINISH §3: the 14 S0-S5 lesson
 * tables went live as their description alone, 3 Dec 2026). A row as wide as the head: a short one gets empty cells,
 * a long one loses what is past it. Null when there is no head to draw.
 */
function tableMarkdown(data: Readonly<Record<string, unknown>>): string | null {
  const headers = Array.isArray(data.headers) ? data.headers : [];
  if (headers.length === 0) return null;
  const rows = (Array.isArray(data.rows) ? data.rows : []).filter((r): r is unknown[] => Array.isArray(r));
  const line = (cells: readonly unknown[]) => `| ${headers.map((_, i) => tableCell(cells[i])).join(" | ")} |`;
  return [line(headers), `| ${headers.map(() => "---").join(" | ")} |`, ...rows.map(line)].join("\n");
}

/**
 * A visual as text, where Learn does not draw it (`visualsOf` gives no row for it, or a format before `now`): anything
 * as what it shows, its `alt`. An authored dry run
 * (frames@1) then lists its steps' captions, numbered (plan 142p, 3 Dec 2026: the 112 S0-S5 lesson dry runs went live
 * as the table below, a line of pipes with an empty Note column: frames@1 keeps a step's text in `caption`, and the
 * brand Markdown has no table); a step whose label holds the loop's state (an `=`: `i = 1`, `a = 1, b = 2`; 144 of the
 * 909 in S0-S5) gives it first, as code (plan 142r, owner 3 Dec 2026: "haa"). The label is the item's in every
 * language (a translation has captions, not labels). A table (`kind: table`) then gives its cells as a GFM table, in
 * the language's words (plan 1A). A dry run of `vars` and `note` (content/samples) stays a table of its frames. A traced
 * one (trace@1, the DSA editorials) is its alt alone: its `frames` is a range, and its steps come from running it (P04).
 */
export function visualText(visual: Visual, format: TextFormat = "now"): string {
  const frames = visual.data.frames;
  const alt = emphasised(visual.alt, format);
  if (format !== "before-142p" && visual.data.schema === FRAMES_SCHEMA && Array.isArray(frames)) {
    const state = (f: Record<string, unknown>) => (since1A(format) && typeof f.step === "string" && f.step.includes("=") ? `${inlineCode(f.step.trim())}: ` : "");
    const steps = frames.flatMap((f) =>
      typeof f === "object" && f !== null && typeof f.caption === "string" && f.caption.trim() !== "" ? [`${state(f as Record<string, unknown>)}${newlinesAsSpaces(f.caption.trim())}`] : [],
    );
    return [alt, ...(steps.length === 0 ? [] : ["", ...steps.map((c, i) => `${i + 1}. ${c}`)])].join("\n");
  }
  if (since1A(format) && visual.kind === "table") {
    const table = tableMarkdown(visual.data);
    if (table !== null) return `${alt}\n\n${table}`;
  }
  if (visual.kind === "dry-run" && Array.isArray(frames) && frames.length > 0) {
    const rows = frames.filter((f): f is Record<string, unknown> => typeof f === "object" && f !== null);
    const vars = [...new Set(rows.flatMap((f) => (typeof f.vars === "object" && f.vars !== null ? Object.keys(f.vars) : [])))];
    const cell = (v: unknown) => pipesEscaped(String(typeof v === "object" && v !== null ? JSON.stringify(v) : (v ?? ""))).replace(/\n/g, " ");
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
 * A line's trailing dry-run marker from its `//` or `#` on: `// viz: leaf`, `# viz: combine-left`, nothing after it.
 * The spaces and tabs before it are walked back by hand (withoutVizMarker): the pattern was `[ \t]*(?:\/\/|#) viz: …$`
 * with `gm`, tried from each character of a long run of tabs, quadratic (1 s on 50,000 tabs), as core's was (PR #137).
 */
const VIZ_MARKER = /(?:\/\/|#) viz: [a-z0-9_-]+[ \t]*$/;

/**
 * Where a line ends, for the marker: each of the four characters `$` stops before with `m` (a line feed, a carriage
 * return, U+2028, U+2029). A line ending `\r\n` is a line too: a ZIP made on Windows keeps its line endings, and the
 * marker ends before the `\r`.
 */
const LINE_END = /([\n\r\u2028\u2029])/;

/** `line` (no line end in it) without a trailing marker and the spaces and tabs before it, in time linear in the line. */
function withoutVizMarker(line: string): string {
  const marker = VIZ_MARKER.exec(line);
  if (marker === null) return line;
  let start = marker.index;
  while (start > 0 && (line[start - 1] === " " || line[start - 1] === "\t")) start--;
  return line.slice(0, start);
}

/**
 * Solution code as a learner reads it: each line's trailing `// viz: <id>` or `# viz: <id>` gone. The marker names a
 * step of the traced dry run (trace@1) for the runner harness (P04); on Learn it was noise (plan 142p, 3 Dec 2026:
 * 9,261 `//` and 4,629 `#` markers in the 1,672 S0-S5 editorials' C++, Java and Python, every one a whole trailing
 * comment). Exactly that form only: `#include`, `// vizier`, a string holding the words and any other comment stay.
 * A line that held only a marker stays, empty (none in S0-S5): the player highlights a step's line by its number in
 * the tab the learner reads, the same text (F2-dryrun.md §3.2.3, "line numbers unchanged").
 */
export function stripVizMarkers(src: string): string {
  // Split on a captured line end: lines at even places, their ends between them, kept as they were.
  return src
    .split(LINE_END)
    .map((part, i) => (i % 2 === 0 ? withoutVizMarker(part) : part))
    .join("");
}

/**
 * The editorial with its markers replaced: the references' code for `[[code-tabs]]` (without dry-run markers), each
 * visual as text, but one Learn draws (`drawn`, its id): that one's marker stays, for the player.
 */
function editorialText(md: string, code: readonly { readonly lang: string; readonly src: string }[], visuals: readonly Visual[], format: TextFormat, drawn: ReadonlySet<string>): string {
  // In one pass, so the code put in is never read for markers itself.
  return md.replace(/\[\[(?:code-tabs|visual:([a-z0-9-]+))\]\]/g, (m, id: string | undefined) => {
    if (id === undefined) return code.map((c) => fenced(c.lang, format === "before-142p" ? c.src : stripVizMarkers(c.src))).join("\n\n");
    const v = visuals.find((x) => x.id === id);
    // A scene stands under the statement: the page places it, no marker does.
    if (drawn.has(id) && v?.kind !== "scene") return m;
    return v === undefined ? m : visualText(v, format);
  });
}

// --- the dry runs Learn draws (plan P20a, lane 3A) ---------------------------------------------------------------

/** The dry runs an item's text marks, as `content_visuals` rows (`visuals`), and why each other one is text (`asText`, for the author). */
export interface ItemVisuals {
  readonly visuals: readonly VisualInput[];
  readonly asText: readonly string[];
}

const NO_VISUALS: ItemVisuals = { visuals: [], asText: [] };
/** A visual's key, as `content_visuals` (0081) and the marker take it. */
const VISUAL_KEY = /^[a-z0-9-]{1,40}$/;
/** The 0081 checks on a row's size: each side over 0, at most 100,000. */
const SIDE_MAX = 100_000;
const BYTES_MIN = 2;

/** A doc's alt as a row keeps it: each language's, when it has words, at most 2,000 characters (0081). */
function rowAlt(doc: { readonly alt: { readonly en?: unknown; readonly "hi-Latn"?: unknown } }): VisualAlt | null {
  const out: { en?: string; "hi-Latn"?: string } = {};
  for (const lang of ["en", "hi-Latn"] as const) {
    const text = doc.alt[lang];
    if (typeof text !== "string" || text.trim() === "") continue;
    if (text.length > VISUAL_LIMITS.alt) return null;
    out[lang] = text;
  }
  return Object.keys(out).length === 0 ? null : out;
}

/**
 * A doc as a `content_visuals` row, or why it cannot be one: checked by core's guard (a built doc is read back from
 * `content_items.built`, written by an earlier server perhaps), then against the table's own checks (0081: frames 1 to
 * 20, at most 262,144 bytes, a size, an alt), so `replaceFor` never refuses a row publishing gives it.
 */
function visualRow(
  doc: unknown,
  meta: { readonly key: string; readonly kind: string; readonly source: VisualInput["source"]; readonly lockedWith: VisualInput["lockedWith"] },
): VisualInput | string {
  if (!VISUAL_KEY.test(meta.key)) return "its id is not one a marker can name (a-z, 0-9 and -, up to 40)";
  const guarded = guardVisualDoc(doc);
  if (!guarded.ok) return `the doc is refused: ${guarded.error}`;
  const checked = guarded.doc;
  const text = canonicalJson(checked);
  const bytes = Buffer.byteLength(text);
  const frames = checked.frames.length;
  const { w, h } = checked.size;
  const alt = rowAlt(checked);
  if (bytes < BYTES_MIN || bytes > VISUAL_LIMITS.bytes) return `the doc is ${bytes} bytes; at most ${VISUAL_LIMITS.bytes}`;
  if (frames < 1 || frames > VISUAL_LIMITS.frames) return `${frames} frames; at most ${VISUAL_LIMITS.frames}`;
  if (!(w > 0 && w <= SIDE_MAX && h > 0 && h <= SIDE_MAX)) return `its stage is ${w} by ${h}`;
  if (alt === null) return `its alt text is empty or over ${VISUAL_LIMITS.alt} characters`;
  const kind: StoredVisualKind = (STORED_VISUAL_KINDS as readonly string[]).includes(meta.kind) ? (meta.kind as StoredVisualKind) : "dry-run";
  return {
    key: meta.key,
    kind,
    source: meta.source,
    lockedWith: meta.lockedWith,
    alt,
    size: { w, h },
    doc: checked,
    hash: createHash("sha256").update(text).digest("hex"),
    bytes,
    frames,
  };
}

/** A scene's key, whatever the item calls it: a problem has one. */
const SCENE_KEY = "scene";
/** The room a page keeps for a scene until its doc comes. */
const SCENE_SIZE = { w: 640, h: 360 } as const;

/**
 * A DSA problem's scene (the interactive picture under an ML problem's statement, docs/learn/ML-WEB-BUILD.md) as a row:
 * the item's data as it is, checked by core's guard, opened with the statement, its alt in each language the item has.
 * No text marks it. One the page cannot draw is not published, and `asText` says why, for the author.
 */
export function sceneVisual(item: unknown): ItemVisuals {
  const dsa = defaultSet(item as DsaItem);
  const v = Array.isArray(dsa.visuals) ? dsa.visuals.find((x) => x?.kind === "scene") : undefined;
  if (v === undefined) return NO_VISUALS;
  const row = sceneRow(dsa, v);
  return typeof row === "string" ? { visuals: [], asText: [`scene ${v.id}: ${row}; not shown on Learn`] } : { visuals: [row], asText: [] };
}

function sceneRow(item: DsaItem, v: Visual): VisualInput | string {
  const checked = guardScene(v.data);
  if (!checked.ok) return `the doc is refused: ${checked.error}`;
  const doc = checked.doc;
  const text = canonicalJson(doc);
  const bytes = Buffer.byteLength(text);
  if (bytes > VISUAL_LIMITS.bytes) return `the doc is ${bytes} bytes; at most ${VISUAL_LIMITS.bytes}`;
  const { own } = itemLanguages(item);
  const translations = (item as { translations?: unknown }).translations;
  const altIn = (lang: "en" | "hi-Latn"): unknown => {
    if (lang === own) return v.alt;
    const over = isRecord(translations) ? translations[lang] : undefined;
    const list = isRecord(over) && Array.isArray(over.visuals) ? (over.visuals as unknown[]) : [];
    return list.filter(isRecord).find((x) => x.id === v.id)?.alt;
  };
  const alt = rowAlt({ alt: { en: altIn("en"), "hi-Latn": altIn("hi-Latn") } });
  if (alt === null) return `its alt text is empty or over ${VISUAL_LIMITS.alt} characters`;
  return {
    key: SCENE_KEY,
    kind: "scene",
    source: "authored",
    lockedWith: "statement",
    alt,
    size: SCENE_SIZE,
    doc,
    hash: createHash("sha256").update(text).digest("hex"),
    bytes,
    frames: Math.min(SCENE_LIMITS.frames, Math.max(...doc.scenes.map((s) => s.frames.length))),
  };
}

/**
 * A DSA problem's rows: its scene (`sceneVisual`), and its editorial's traced dry runs whose doc is built for what the
 * item holds now (content-visuals.ts `currentVisuals`).
 */
function dsaVisuals(item: unknown, built: unknown): ItemVisuals {
  const scene = sceneVisual(item);
  const traced = traceVisualsOf(defaultSet(item as DsaItem));
  if (traced.length === 0) return scene;
  const current = new Map(currentVisuals(item, built).map((v) => [v.id, v]));
  const visuals: VisualInput[] = [...scene.visuals];
  const asText: string[] = [...scene.asText];
  for (const v of traced) {
    const doc = current.get(v.id);
    if (doc === undefined) {
      asText.push(`dry run ${v.id}: not built for what the item holds now; Learn shows its alt text until it is (the upload's check builds it, or the visuals command)`);
      continue;
    }
    if (visuals.some((x) => x.key === v.id)) continue;
    const row = visualRow(doc.doc, { key: v.id, kind: v.kind, source: "trace", lockedWith: "editorial" });
    if (typeof row === "string") asText.push(`dry run ${v.id}: ${row}; Learn shows its alt text`);
    else visuals.push(row);
  }
  return { visuals, asText };
}

/**
 * A lesson's hand-written dry runs (frames@1, one a section at most), each built with its Hinglish from the item's
 * `translations["hi-Latn"]` mirror (sections by position, as `localizeItem` reads them). Only for an item in English:
 * a doc's text is English, its Hinglish beside it. A table (`kind: table`) and anything else stay text; so does a
 * dry run that does not build (its errors in `asText`), or a second one with the same id.
 */
function lessonVisuals(item: unknown): ItemVisuals {
  const lesson = defaultSet(item as LessonItem);
  const sections = Array.isArray(lesson.sections) ? lesson.sections : [];
  if (!sections.some((s) => s.visual?.data?.schema === FRAMES_SCHEMA)) return NO_VISUALS;
  const { own } = itemLanguages(lesson);
  const tr = (lesson as { translations?: unknown }).translations;
  const hg = own === "en" && isRecord(tr) && isRecord(tr["hi-Latn"]) && Array.isArray(tr["hi-Latn"].sections) ? (tr["hi-Latn"].sections as unknown[]) : [];
  const visuals: VisualInput[] = [];
  const asText: string[] = [];
  sections.forEach((s, i) => {
    const v = s.visual;
    if (v === undefined || v.data?.schema !== FRAMES_SCHEMA) return;
    if (visuals.some((x) => x.key === v.id)) {
      asText.push(`dry run ${v.id}: a second visual with this id in the lesson; shown as text`);
      return;
    }
    if (own !== "en") {
      asText.push(`dry run ${v.id}: a lesson in ${own}: Learn draws a dry run in English with its Hinglish; shown as text`);
      return;
    }
    const mirror = hg[i];
    const built = buildAuthored(v, isRecord(mirror) ? mirror.visual : undefined);
    const errors = built.problems.filter((p) => p.level === "error").map((p) => p.message);
    if (built.doc === null) {
      asText.push(`dry run ${v.id} does not build (${errors.join("; ") || "no doc"}); shown as text`);
      return;
    }
    const row = visualRow(built.doc, { key: v.id, kind: v.kind, source: "authored", lockedWith: "lesson" });
    if (typeof row === "string") asText.push(`dry run ${v.id}: ${row}; shown as text`);
    else visuals.push(row);
  });
  return { visuals, asText };
}

/**
 * The dry runs Learn draws for an item, as publishing writes them to `content_visuals` (plan P20a, lane 3A; F2 §3.5):
 * a DSA problem's traced ones whose doc `built` holds for what the item holds now (each opened with the editorial) and
 * its scene (opened with the statement, marked by no text: `sceneVisual`), a
 * lesson's hand-written ones as they build (each opened with the lesson). The text marks each of them
 * (`[[visual:<key>]]`) and shows every other visual as text (`visualText`); `asText` says why one is text. Pure, so
 * the gates, publishing and re-projecting work out the same rows.
 */
export function visualsOf(type: ContentType, item: unknown, built: unknown): ItemVisuals {
  if (!isRecord(item)) return NO_VISUALS;
  if (type === "dsa-problem") return dsaVisuals(item, built);
  if (type === "lesson") return lessonVisuals(item);
  return NO_VISUALS;
}

/** A row's dry run as `content_visuals` holds it (`LiveVisual`), as far as `liveDrawn` reads it. */
export interface LiveDrawnRow {
  readonly key: string;
  readonly kind: string;
  readonly source: VisualInput["source"];
  readonly lockedWith: VisualInput["lockedWith"];
  readonly itemSlug: string;
  readonly itemVersion: number;
}

/**
 * Of a live row's dry runs, the keys re-projecting draws as they are (content-reproject.ts, `project`'s `live`): each
 * one `visualsOf` no longer gives, though the item still has it as a dry run Learn draws (the same key, kind, source
 * and lock), written for this very version. Its doc was built for this version's item, and is not current only
 * because what builds it changed since (a new trace harness, `TRACE_GEN`) or cannot be read back here: its row and
 * its marker stay until the visuals command builds it again, rather than the text showing its alt in the meantime.
 */
export function liveDrawn(type: ContentType, item: unknown, now: readonly VisualInput[], rows: readonly LiveDrawnRow[], from: { readonly slug: string; readonly version: number }): ReadonlySet<string> {
  if (!isRecord(item) || rows.length === 0) return NONE_DRAWN;
  const drawable = drawableVisuals(type, item);
  const drawn = drawnOf(now);
  const out = new Set<string>();
  for (const r of rows) {
    const want = drawable.get(r.key);
    if (want === undefined || drawn.has(r.key) || r.itemSlug !== from.slug || r.itemVersion !== from.version) continue;
    if (r.kind === want.kind && r.source === want.source && r.lockedWith === want.lockedWith) out.add(r.key);
  }
  return out;
}

/** The dry runs an item has that Learn draws once built, by id: what `visualsOf` makes a row of, when it builds. */
function drawableVisuals(type: ContentType, item: Record<string, unknown>): ReadonlyMap<string, { readonly kind: StoredVisualKind; readonly source: VisualInput["source"]; readonly lockedWith: VisualInput["lockedWith"] }> {
  const stored = (kind: string): StoredVisualKind => ((STORED_VISUAL_KINDS as readonly string[]).includes(kind) ? (kind as StoredVisualKind) : "dry-run");
  const out = new Map<string, { kind: StoredVisualKind; source: VisualInput["source"]; lockedWith: VisualInput["lockedWith"] }>();
  if (type === "dsa-problem") {
    if (defaultSet(item as unknown as DsaItem).visuals?.some((v) => v.kind === "scene") === true) out.set(SCENE_KEY, { kind: "scene", source: "authored", lockedWith: "statement" });
    for (const v of traceVisualsOf(defaultSet(item as unknown as DsaItem))) if (!out.has(v.id)) out.set(v.id, { kind: stored(v.kind), source: "trace", lockedWith: "editorial" });
  } else if (type === "lesson") {
    const lesson = defaultSet(item as unknown as LessonItem);
    if (itemLanguages(lesson).own !== "en") return out;
    for (const s of Array.isArray(lesson.sections) ? lesson.sections : []) {
      const v = s.visual;
      if (v !== undefined && v.data?.schema === FRAMES_SCHEMA && !out.has(v.id)) out.set(v.id, { kind: stored(v.kind), source: "authored", lockedWith: "lesson" });
    }
  }
  return out;
}

const checkerOf = (c: ContentChecker | undefined): CodeQuestion["checker"] | undefined => (c === undefined || c.kind === "exact" ? undefined : c);

/** The gates' tests as a question's: weight 1 each. The same tests give the same JSON, so a draft and its problem share one stored set. */
export const codeTests = (tests: readonly BuiltTest[]): CodeTest[] =>
  tests.map((t) => ({ id: t.id, input: t.input, expected: t.expected, hidden: t.hidden, weight: 1, ...(t.explanation === undefined ? {} : { explanation: t.explanation }) }));

/** A problem's tests from what the gates made: the reference to them in storage when the draft keeps one (test-sets.ts), else inline. */
const testsOf = (built: Built): Pick<CodeQuestion, "tests" | "storedTests"> =>
  built.storedTests !== undefined ? { storedTests: built.storedTests } : { tests: codeTests(built.tests ?? []) };

/**
 * Each language's own time limit, for each language the problem offers, in its order (plan P35g, its data part;
 * NEXT-UI P35u): what Learn shows for the language a learner chose. `timeMs` stays the largest, which the judge uses
 * until it reads these (practice.ts). None when the item gives no offered language one (the rules refuse that).
 */
function timesByLanguage(item: DsaItem): { readonly timeMsByLanguage?: Readonly<Record<string, number>> } {
  const byLanguage = Object.fromEntries(
    item.languages.flatMap((lang) => {
      const ms = item.limits.time_ms[lang];
      return ms === undefined ? [] : [[lang, Number(ms)] as const];
    }),
  );
  return Object.keys(byLanguage).length === 0 ? {} : { timeMsByLanguage: byLanguage };
}

function dsa(original: DsaItem, built: Built, format: TextFormat, drawn: ReadonlySet<string>): ProblemProjection {
  const item = defaultSet(original);
  const references = item.languages.flatMap((lang) => item.solutions.filter((s) => s.role === "reference" && s.lang === lang).slice(0, 1));
  const checker = checkerOf(item.checker);
  const question: CodeQuestion = {
    id: questionId(item.slug),
    kind: "code",
    stem: item.statement,
    maxScore: 10,
    rubric: [],
    // A language track's problem is in its own language alone.
    language: item.languages.includes("python") ? "python" : item.languages[0]!,
    languages: [...item.languages],
    starters: { ...item.starters } as Record<string, string>,
    inputFormat: item.input_format,
    outputFormat: item.output_format,
    constraints: item.constraints,
    ...testsOf(built),
    ...(checker === undefined ? {} : { checker }),
    limits: { timeMs: Math.max(...Object.values(item.limits.time_ms).map(Number)), memoryMb: item.limits.memory_mb, ...timesByLanguage(item) },
  };
  return {
    slug: item.slug,
    title: item.title,
    question,
    difficulty: item.difficulty,
    tags: problemTags(item),
    editorial: editorialText(item.editorial, references, item.visuals ?? [], format, drawn),
    hint: item.hints[0] ?? "",
    level: item.level,
    extras: extrasOf(item),
  };
}

function sql(original: SqlItem, built: Built, format: TextFormat, said: Said): ProblemProjection {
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
    outputFormat: said.sqlOutput,
    ...testsOf(built),
    ...(item.order_matters ? {} : { checker: { kind: "unordered" as const } }),
  };
  const code = [item.reference, ...(item.alternatives ?? [])].map((src) => ({ lang: "sql", src }));
  return {
    slug: item.slug,
    title: item.title,
    question,
    difficulty: item.difficulty,
    tags: problemTags(item),
    editorial: editorialText(item.editorial, code, [], format, NONE_DRAWN),
    hint: item.hints[0] ?? "",
    level: item.level,
    extras: extrasOf(item),
  };
}

/**
 * A web problem: a code question in the language `web`. Its row holds the starter's files and the checks; the reference
 * and the wrong answers stay in the item (the reference's changed files are in the editorial, behind its lock).
 */
function web(item: WebItem, built: Built, format: TextFormat): ProblemProjection {
  const question: CodeQuestion = {
    id: questionId(item.slug),
    kind: "code",
    stem: item.statement,
    maxScore: 10,
    rubric: [],
    language: WEB_LANGUAGE,
    languages: [WEB_LANGUAGE],
    starters: { [WEB_LANGUAGE]: JSON.stringify(webSetup(item)) },
    ...testsOf(built),
  };
  const code = item.reference.map((f) => ({ lang: WEB_FENCE[webFileKind(f.path)], src: f.content }));
  const editorial = item.editorial.includes("[[code-tabs]]") ? item.editorial : `${item.editorial.trimEnd()}\n\n[[code-tabs]]\n`;
  return {
    slug: item.slug,
    title: item.title,
    question,
    difficulty: item.difficulty,
    tags: problemTags(item),
    editorial: editorialText(editorial, code, [], format, NONE_DRAWN),
    hint: item.hints[0] ?? "",
    level: item.level,
    extras: extrasOf(item),
  };
}

const WEB_FENCE: Readonly<Record<ReturnType<typeof webFileKind>, string>> = { html: "html", css: "css", js: "javascript", jsx: "jsx", ts: "typescript", tsx: "tsx", json: "json", svg: "html", txt: "text" };

/**
 * The extras' text in one language, as its overlay keeps it (`ProblemTextOverlay.extras`): the same lists in the same
 * order, text only (never the predict's answer, a slug, a link or a company); undefined when there is none.
 */
function extrasText(extras: ProblemExtras | undefined): ProblemExtrasText | undefined {
  if (extras === undefined) return undefined;
  const out: { -readonly [K in keyof ProblemExtrasText]: ProblemExtrasText[K] } = {};
  if (extras.hints.length > 0) out.hints = [...extras.hints];
  if (extras.approaches.length > 0) out.approaches = extras.approaches.map((a) => ({ summary: a.summary }));
  if (extras.predict !== null) out.predict = { input: extras.predict.input, options: [...extras.predict.options], why: extras.predict.why };
  if (extras.doubts.length > 0) out.doubts = extras.doubts.map((d) => ({ q: d.q, a: d.a }));
  if (extras.followUps.length > 0) out.followUps = extras.followUps.map((f) => (f.a === null ? { q: f.q } : { q: f.q, a: f.a }));
  if (extras.facts.length > 0) out.facts = [...extras.facts];
  return Object.keys(out).length === 0 ? undefined : out;
}

/** A picture the worker phase put in the library for a key of the item (`built.media`, plan P18): its hash. */
function pictureOf(built: unknown, key: string): string | undefined {
  const media = typeof built === "object" && built !== null ? (built as { media?: unknown }).media : undefined;
  const found = isRecord(media) ? media[key] : undefined;
  return isRecord(found) && typeof found.sha256 === "string" ? found.sha256 : undefined;
}

function mcq(original: McqItem, built: Built, said: Said): ProblemProjection {
  const item = defaultSet(original);
  // Its pictures with the stem (`images[]`, F3 §3.5): the library's, by hash, each with its alt, in this language.
  const images = (item.images ?? []).flatMap((image, i) => {
    const media = pictureOf(built, `stem-${i + 1}`) ?? image.media;
    return media === undefined ? [] : [{ media, alt: image.alt }];
  });
  const values = built.values ?? {};
  const fill = (s: string) => s.replace(/\{\{([a-z][a-z0-9_]{0,30})\}\}/g, (m, n: string) => (n in values ? String(values[n]) : m));
  const stem = fill(item.stem) + (item.kind === "numeric" && item.unit !== undefined ? `\n\n${said.unit(item.unit)}` : "");
  const passage = item.passage === undefined ? {} : { passage: { id: item.passage.id, text: fill(item.passage.text), ...(item.passage.title === undefined ? {} : { title: item.passage.title }) } };
  const question: Question =
    item.kind === "numeric"
      ? { id: questionId(item.slug), kind: "numeric", stem, maxScore: 1, rubric: [], expected: item.answer ?? 0, tolerance: item.tolerance ?? 0, ...passage }
      : { id: questionId(item.slug), kind: "mcq", stem, maxScore: 1, rubric: [], options: (item.options ?? []).map(fill), correctIndex: item.correct ?? 0, ...passage };
  const pictured: Question = images.length === 0 ? question : { ...question, images };
  // From the default set, like every other text: a shortcut may name a variant parameter ({{up}}).
  const shortcut = (item as { shortcut?: string }).shortcut;
  return {
    slug: item.slug,
    title: item.title,
    question: pictured,
    difficulty: item.difficulty,
    // A choice or number question of FDE, LLD or HLD Problems is listed with the problems of its stage, by plain topics: its section and chapter are no topic.
    tags: ["fde", "lld", "hld"].includes(familyOf(item.slug)) ? problemTags(item) : tagsOf(item.tags, [item.section, item.topic]),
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

/**
 * The callout a lesson section of a kind is written in (STAGING-FINISH §3, rich format v1; plan 1A): a cheat sheet, the
 * mistakes people make, the interview angle, each a GitHub alert (`> [!SUMMARY]`). The rest stay as they were: `why`,
 * `concept` and `example` are the lesson's own text, and `note` (146 in S0-S5, "C++ and Java: what is different")
 * holds code and pictures a callout cannot.
 */
export const SECTION_CALLOUTS: Readonly<Partial<Record<LessonSection["kind"], string>>> = { summary: "SUMMARY", misconception: "WARNING", interview: "INTERVIEW" };

/**
 * A line that opens what a callout cannot hold (§3: paragraphs, lists, tables and inline code only): fenced code, a
 * heading, or a callout of the author's own (`> [!NOTE]`), which stays as it was written.
 */
const OUTSIDE_CALLOUT = /^[^\S\n\r\u2028\u2029]*(?:```|~~~|#{1,6}\s|>\s*\[!)/m;

/**
 * Text as a callout of `kind` (`> [!SUMMARY]` then the text, every line quoted), or null when it holds what a callout
 * cannot (`OUTSIDE_CALLOUT`). A quote in the text (`> **Note:** ...`, 6 of the 120 S0-S5 interview sections) becomes
 * the callout's own paragraph: §3 has no quote in a callout, and a quote's words read the same in it.
 */
function callout(kind: string, text: string): string | null {
  if (OUTSIDE_CALLOUT.test(text)) return null;
  const lines = text.split("\n").map((l) => l.replace(/^\s{0,3}>\s?/, "").trimEnd());
  return [`> [!${kind}]`, ...lines.map((l) => (l === "" ? ">" : `> ${l}`))].join("\n");
}

/**
 * A lesson's sections as Markdown: a heading each, its text, its code, its picture, its questions and answers. A
 * section of a kind with a callout (`SECTION_CALLOUTS`; since lane 1A) has its text and, when no code or picture
 * stands between them, its questions and answers in the callout, under its heading; a text a callout cannot hold
 * stays as it was. Its picture is its marker, `[[visual:<id>]]`, a paragraph of its own, when Learn draws it (`drawn`:
 * the ids `visualsOf` gives a row, in `now` only), else text (`visualText`). Each code block is followed by its
 * caption, then (in `now`, lane 3D) the input the lesson gives it, "Input:" and a text block, which brand Markdown
 * reads back for the block's Run (`CodeText.input`), then its expected output.
 */
export function lessonBody(item: LessonItem, format: TextFormat = "now", drawn: ReadonlySet<string> = NONE_DRAWN): string {
  const parts: string[] = [];
  for (const s of item.sections) {
    parts.push(`## ${s.heading}`);
    const qa = (s.qa ?? []).map((x) => `**Q:** ${x.q}\n\n**A:** ${x.a}`);
    const kind = since1A(format) ? SECTION_CALLOUTS[s.kind] : undefined;
    // The questions go in the callout only when nothing comes between them and the text, so the order stays.
    const together = (s.code ?? []).length === 0 && s.visual === undefined;
    const inside = [s.body.trim(), ...(together ? qa : [])].filter((t) => t !== "");
    const boxed = kind === undefined || inside.length === 0 ? null : callout(kind, inside.join("\n\n"));
    parts.push(boxed ?? s.body.trim());
    for (const c of s.code ?? []) {
      parts.push(fenced(c.lang, c.src));
      if (c.caption !== undefined) parts.push(emphasised(c.caption, format));
      if (format === "now" && c.stdin !== undefined && c.stdin.trim() !== "") parts.push(`Input:\n\n${fenced("text", c.stdin)}`);
      if (c.expected_output !== undefined) parts.push(`Output:\n\n${fenced("text", c.expected_output)}`);
    }
    if (s.visual !== undefined) parts.push(format === "now" && drawn.has(s.visual.id) ? `[[visual:${s.visual.id}]]` : visualText(s.visual, format));
    if (boxed === null || !together) parts.push(...qa);
  }
  return `${parts.join("\n\n")}\n`;
}

function lesson(original: LessonItem, format: TextFormat, said: Said, visuals: readonly VisualInput[], media: ItemMedia, drawn: ReadonlySet<string>): Extract<Projection, { kind: "lesson" }> {
  const item = defaultSet(original);
  const tags = tagsOf(item.tags, [item.course]);
  const quiz = item.quiz.map((q, i): ProblemProjection => {
    const slug = childSlug(item.slug, `q${i + 1}`);
    return {
      slug,
      title: said.quizTitle(item.title, i + 1),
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
    lesson: { slug: item.slug, title: item.title, body: lessonBody(item, format, drawn), estMinutes: Math.min(600, Math.max(1, item.est_minutes)), videoUrl: item.video_url ?? "" },
    quiz,
    handsOn,
    visuals,
    media,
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
  if (type === "dsa-problem" || type === "web-problem") {
    const item = defaultSet(original as DsaItem | WebItem);
    return `${item.title}\n${item.statement}`;
  }
  if (type === "sql-problem" || type === "mcq") {
    const item = defaultSet(original as SqlItem | McqItem);
    const unit = type === "mcq" && (item as McqItem).kind === "numeric" && (item as McqItem).unit !== undefined ? `\n\n${SAID.en.unit((item as McqItem).unit!)}` : "";
    return `${item.title}\n${item.stem}${unit}`;
  }
  if (type === "lesson") {
    const item = defaultSet(original as LessonItem);
    return `${item.title}\n${lessonBody(item, "now", drawnOf(visualsOf(type, original, {}).visuals))}`;
  }
  return "";
}

/**
 * What an item is published as; in a format before `now`, the text as an earlier server wrote it (`TextFormat`), with
 * no visual drawn. `built` is what the gates made (its tests, an MCQ's values) and, for a DSA problem, its traced dry
 * runs (`built.visuals`, content-visuals.ts). `live`: in `now`, the keys of the live row's dry runs that are drawn as
 * they are though their doc is not built for what the item holds now (re-projecting: `liveDrawn`); a publish has none.
 */
export function project(type: ContentType, item: unknown, built: Built, format: TextFormat = "now", live: ReadonlySet<string> = NONE_DRAWN): Projection {
  return projectSaying(type, item, built, format, SAID.en, drawnVisuals(type, item, built, format), mediaOf(type, item, built), liveIn(format, live));
}

/** The live row's dry runs drawn as they are (`project`'s `live`): in `now` only, as every marker is. */
const liveIn = (format: TextFormat, live: ReadonlySet<string>): ReadonlySet<string> => (format === "now" ? live : NONE_DRAWN);

/** The visuals a projection in `format` draws: `visualsOf`'s, in `now`; none in an earlier format. */
const drawnVisuals = (type: ContentType, item: unknown, built: Built, format: TextFormat): readonly VisualInput[] => (format === "now" ? visualsOf(type, item, built).visuals : []);

/** The ids of the visuals a text marks. */
const drawnOf = (visuals: readonly VisualInput[]): ReadonlySet<string> => new Set(visuals.map((v) => v.key));
const NONE_DRAWN: ReadonlySet<string> = new Set();

/**
 * `project()`, with publishing's own sentences in `said`'s language and `visuals` drawn (worked out from the item in
 * its own language: a translation's text marks the same ones, and each doc holds both languages), and `live` too: the
 * text marks them, and `visuals` (the rows to write) does not hold them.
 */
function projectSaying(type: ContentType, item: unknown, built: Built, format: TextFormat, said: Said, visuals: readonly VisualInput[], media: ItemMedia, live: ReadonlySet<string> = NONE_DRAWN): Projection {
  const drawn = live.size === 0 ? drawnOf(visuals) : new Set([...drawnOf(visuals), ...live]);
  if (type === "dsa-problem") return { kind: "problem", problem: dsa(item as DsaItem, built, format, drawn), visuals, media };
  if (type === "sql-problem") return { kind: "problem", problem: sql(item as SqlItem, built, format, said), visuals: [], media };
  if (type === "web-problem") return { kind: "problem", problem: web(item as WebItem, built, format), visuals: [], media };
  if (type === "mcq") return { kind: "problem", problem: mcq(item as McqItem, built, said), visuals: [], media };
  if (type === "lesson") return lesson(item as LessonItem, format, said, visuals, media, drawn);
  if (type === "project" && isProject2(item)) return { kind: "project", project: item as Project2Item, visuals: [], media: NO_MEDIA };
  if (type === "lab") return built.lab === undefined ? { kind: "none", reason: "Its gates have made nothing to check it by: upload it again." } : { kind: "lab", lab: item as LabItem, built: built.lab, visuals: [], media: NO_MEDIA };
  return { kind: "none", reason: NOT_ON_LEARN[type] ?? "Learn cannot show this yet." };
}

// --- the pictures its texts show (plan P20b) ---------------------------------------------------------------------

/** The pictures an item's texts show, as uses of its rows (`content_media_uses`). */
export interface ItemMedia {
  /** The problem's or the lesson's own. */
  readonly uses: readonly MediaUseInput[];
  /** A lesson's quiz and hands-on problems', by their slug (each opened with the lesson). */
  readonly children: Readonly<Record<string, readonly MediaUseInput[]>>;
}

const NO_MEDIA: ItemMedia = { uses: [], children: {} };

/** A picture's text in each language: the item's, and each translation's where it gives one (at most 300 characters, 0082). */
function mediaText(own: TextLanguage, base: string | undefined, translations: Readonly<Record<string, { readonly alt?: string; readonly caption?: string }>>, kind: "alt" | "caption"): MediaText {
  const out: Partial<Record<TextLanguage, string>> = {};
  const put = (lang: string, text: string | undefined) => {
    if (isTextLanguage(lang) && typeof text === "string" && text.trim() !== "" && text.length <= 300) out[lang] = text;
  };
  put(own, base);
  for (const [lang, t] of Object.entries(translations)) if (lang !== own) put(lang, t[kind]);
  return out;
}

/**
 * The pictures an item's texts show (plan P20b; F3 §3.5), as uses of the rows they show on: each picture the worker
 * phase put in the library (`built.media`, by key) that a marker shows, or an MCQ's `images[]` (`stem-<n>`), with
 * its alt and caption in each language. A problem's use opens with its statement or its editorial, the most open place
 * a marker shows it (`collectMedia`); a lesson's, and its quiz and hands-on problems', with the lesson. Its tier is
 * the item's. A picture no marker shows, or one without a hash in `built` (none before P18), is left out.
 */
export function mediaOf(type: ContentType, item: unknown, built: unknown): ItemMedia {
  if (!isRecord(item) || !(LEARN_PAGES as readonly string[]).includes(type)) return NO_MEDIA;
  const { entries, markers } = collectMedia(type, defaultSet(item));
  if (entries.length === 0) return NO_MEDIA;
  const own = itemLanguages(item).own;
  const tier = item.tier === "premium" ? ("premium" as const) : ("public" as const);
  const slug = typeof item.slug === "string" ? item.slug : "";
  const use = (e: (typeof entries)[number], lockedWith: MediaUseInput["lockedWith"]): MediaUseInput | null => {
    const sha256 = pictureOf(built, e.key) ?? e.media;
    const alt = mediaText(own, e.alt, e.translations, "alt");
    if (sha256 === undefined || Object.keys(alt).length === 0) return null;
    const caption = mediaText(own, e.caption, e.translations, "caption");
    return { key: e.key, sha256, lockedWith, tier, alt, ...(Object.keys(caption).length === 0 ? {} : { caption }) };
  };
  if (type !== "lesson") {
    const uses = entries.flatMap((e) => (e.place === null || e.place === "lesson" ? [] : [use(e, e.place)].filter((u): u is MediaUseInput => u !== null)));
    return { uses, children: {} };
  }
  // A lesson: each picture on the rows its markers are on (a quiz question's, a hands-on task's, or the lesson's own).
  const lesson = defaultSet(item as unknown as LessonItem);
  const rowOf = (at: string): string | null => {
    const quiz = /^quiz\[(\d+)\]/.exec(at);
    if (quiz !== null) return childSlug(slug, `q${Number(quiz[1]) + 1}`);
    const task = /^hands_on\[(\d+)\]/.exec(at);
    if (task !== null) {
      const h = (lesson.hands_on ?? [])[Number(task[1])];
      return h === undefined ? null : childSlug(slug, h.id);
    }
    return null;
  };
  const uses: MediaUseInput[] = [];
  const children: Record<string, MediaUseInput[]> = {};
  for (const e of entries) {
    const u = use(e, "lesson");
    if (u === null) continue;
    const rows = new Set(markers.filter((m) => m.key === e.key).map((m) => rowOf(m.at)));
    for (const row of rows) {
      if (row === null) uses.push(u);
      else (children[row] ??= []).push(u);
    }
  }
  return { uses, children };
}

/** The types with a page on Learn. */
const LEARN_PAGES: readonly ContentType[] = ["dsa-problem", "sql-problem", "web-problem", "mcq", "lesson"];

/**
 * The gates' tests with each literal test's explanation in the item's language (F1 §3.5): the gates built them from
 * the base item's text, and name them `<group>-<n>`, a group's literal tests first (content-gates.ts), so `samples-2`
 * is the second literal sample. A set in storage keeps its samples in the projection: theirs too (its hash still names
 * the base set: a localized projection's question is read for its text, `textOf`, never stored).
 *
 * A visible test's explanation with no visible test of its id in `built` is refused, in every language: a built
 * without the gates' tests (a re-projection's `{ values }`, content-reproject.ts) or with other ids would give a
 * language's text without the explanations, or with the base's, and nothing would say so (review of H1, 3 Dec 2026).
 */
function explained(item: DsaItem, built: Built): Built {
  const plan = defaultSet(item).test_plan;
  const id = (group: string, i: number) => `${group}-${i + 1}`;
  const shown = new Set([...(built.tests ?? []), ...(built.storedTests?.samples ?? [])].flatMap((t) => (t.hidden ? [] : [t.id])));
  const lost = plan.flatMap((g) => (g.hidden ? [] : (g.tests ?? []).flatMap((t, i) => (t.explanation === undefined || shown.has(id(g.group, i)) ? [] : [id(g.group, i)]))));
  if (lost.length > 0) {
    throw new Error(`${item.slug}: the explanations of ${lost.join(", ")} go on the gates' tests of those ids, and the built given has no such visible test (it needs the gates' tests or their stored samples)`);
  }
  const byId = new Map<string, string>(plan.flatMap((g) => (g.tests ?? []).flatMap((t, i) => (t.explanation === undefined ? [] : [[id(g.group, i), t.explanation] as const]))));
  const explain = <T extends { readonly id: string; readonly explanation?: string }>(t: T): T => (byId.has(t.id) ? { ...t, explanation: byId.get(t.id) } : t);
  return {
    ...built,
    ...(built.tests === undefined ? {} : { tests: built.tests.map(explain) }),
    ...(built.storedTests === undefined ? {} : { storedTests: { ...built.storedTests, samples: built.storedTests.samples.map(explain) } }),
  };
}

/**
 * What an item is published as in `lang` (F1 §3.5, plan P19): `project()` on the item as a learner reads it in that
 * language (`localizeItem`). So the code tabs, a dry run's numbered captions (plan 142p) and an MCQ's solver values
 * are made by the same code from the same item, in the translation's words; a DSA problem's sample explanations are
 * the translation's (`explained`), and publishing's own sentences are in that language (`SAID`). In the item's own
 * language it is `project()`'s projection, byte for byte. Null when the item has no text in `lang`. Throws for a DSA
 * problem whose `built` lacks the tests its sample explanations go on (`explained`).
 */
export function projectIn(type: ContentType, item: unknown, built: Built, lang: string, format: TextFormat = "now", live: ReadonlySet<string> = NONE_DRAWN): Projection | null {
  const localized = localizeItem(type, item, lang);
  if (localized === null) return null;
  // Checked in the item's own language too: its text there has the same explanations to lose.
  const builtIn = type === "dsa-problem" ? explained(localized as DsaItem, built) : built;
  if (localized === item) return project(type, item, built, format, live);
  return projectSaying(type, localized, builtIn, format, SAID[lang as TextLanguage], drawnVisuals(type, item, built, format), mediaOf(type, item, built), liveIn(format, live));
}

/** A projection's texts in one language (`textOf`): what that language's overlay holds, as the projection is shaped. */
export type ProjectionText =
  | { readonly kind: "problem"; readonly problem: ProblemTextOverlay }
  | { readonly kind: "lesson"; readonly lesson: LessonTextOverlay; readonly quiz: readonly ProblemTextOverlay[]; readonly handsOn: readonly ProblemTextOverlay[] };

/** A problem's texts: by an allow-list, so a key, a tolerance, a test's input or output never reaches an overlay. */
function problemText(p: ProblemProjection): ProblemTextOverlay {
  const q = p.question;
  const code = q.kind === "code" ? q : undefined;
  // A visible test's explanation is a worked example under it; a hidden test is never shown, nor anything of it.
  const tests = Object.fromEntries((code?.tests ?? code?.storedTests?.samples ?? []).flatMap((t) => (t.hidden || t.explanation === undefined ? [] : [[t.id, t.explanation]])));
  const extras = extrasText(p.extras);
  return {
    title: p.title,
    stem: q.stem,
    ...(code?.inputFormat === undefined ? {} : { inputFormat: code.inputFormat }),
    ...(code?.outputFormat === undefined ? {} : { outputFormat: code.outputFormat }),
    ...(code?.constraints === undefined ? {} : { constraints: code.constraints }),
    ...(q.kind === "mcq" ? { options: [...q.options] } : {}),
    ...(q.passage === undefined ? {} : { passage: { ...(q.passage.title === undefined ? {} : { title: q.passage.title }), text: q.passage.text } }),
    editorial: p.editorial,
    hint: p.hint,
    ...(Object.keys(tests).length === 0 ? {} : { tests }),
    ...(extras === undefined ? {} : { extras }),
  };
}

/**
 * The texts a learner reads in a projection (F1 §3.4, §3.5 step 3; plan P19): what one language's overlay holds, so
 * publishing can keep each language's next to the row, and the duplicate and language checks can read each. A lesson's
 * quiz and hands-on problems have their own. A hands-on problem's editorial is its solution, as the item's language
 * shows it after solving: the same code in every language. Null for an item Learn has no page for.
 */
export function textOf(projection: Projection): ProjectionText | null {
  if (projection.kind === "problem") return { kind: "problem", problem: problemText(projection.problem) };
  if (projection.kind === "lesson") {
    return { kind: "lesson", lesson: { title: projection.lesson.title, body: projection.lesson.body }, quiz: projection.quiz.map(problemText), handsOn: projection.handsOn.map(problemText) };
  }
  return null;
}

/**
 * A published item's texts in the languages other than its own, as its rows keep them (F1 §3.4, §3.5; plan H3): the
 * problem's or the lesson's `translations`, and each of a lesson's quiz and hands-on problems', by slug. Each language
 * is `textOf` its projection in that language (`projectIn`), so it is what publishing would write in it: the code, the
 * keys and the tests are the item's, and only the text is the language's. Null for an item Learn has no page for.
 * Throws as `projectIn` does, for a DSA problem whose `built` lacks the tests its sample explanations go on.
 */
export interface RowTexts {
  /** The item's own language: its rows' `text_language`. */
  readonly own: TextLanguage;
  /** The problem's, or the lesson's. */
  readonly main: Translations<ProblemTextOverlay> | Translations<LessonTextOverlay>;
  /** A lesson's quiz and hands-on problems', by slug; none for a problem. */
  readonly children: Readonly<Record<string, Translations<ProblemTextOverlay>>>;
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

/** The item's own language (`text_language`, English when it names none), and the other languages it has a translation in, in order. */
export function itemLanguages(item: unknown): { readonly own: TextLanguage; readonly others: readonly TextLanguage[] } {
  const own: TextLanguage = isRecord(item) && isTextLanguage(item.text_language) ? item.text_language : "en";
  const others = isRecord(item) && isRecord(item.translations) ? Object.keys(item.translations).filter((l): l is TextLanguage => isTextLanguage(l) && l !== own) : [];
  return { own, others: [...others].sort() };
}

export function overlaysOf(type: ContentType, item: unknown, built: Built, format: TextFormat = "now", live: ReadonlySet<string> = NONE_DRAWN): RowTexts | null {
  const { own, others } = itemLanguages(item);
  const main: Partial<Record<TextLanguage, ProblemTextOverlay | LessonTextOverlay>> = {};
  const children: Record<string, Partial<Record<TextLanguage, ProblemTextOverlay>>> = {};
  let shown = false;
  for (const lang of others) {
    const projected = projectIn(type, item, built, lang, format, live);
    const text = projected === null ? null : textOf(projected);
    if (projected === null || text === null) continue;
    shown = true;
    if (text.kind === "problem") {
      main[lang] = text.problem;
      continue;
    }
    if (projected.kind !== "lesson") continue;
    main[lang] = text.lesson;
    const kids = [...projected.quiz.map((p, i) => [p.slug, text.quiz[i]!] as const), ...projected.handsOn.map((p, i) => [p.slug, text.handsOn[i]!] as const)];
    for (const [slug, overlay] of kids) children[slug] = { ...children[slug], [lang]: overlay };
  }
  if (!shown && project(type, item, {}).kind === "none") return null;
  return { own, main: main as RowTexts["main"], children };
}

/**
 * What the site's strict overlays would refuse of an item's texts in other languages (`overlaysOf`): checked with the
 * gates, as `projectionProblems` is, so a passed item's every language can be published. Each overlay as the store
 * checks it (practice-store.ts ProblemTextOverlay, prep-store.ts LessonTextOverlay: a title over 160 characters, a body
 * over 200,000), and a problem's against its question (practice-store.ts checkFit): its options one for each, its
 * explanations on tests the learner is shown.
 */
export function overlayProblems(type: ContentType, item: unknown, built: Built): GateProblem[] {
  let texts: RowTexts | null;
  try {
    texts = overlaysOf(type, item, built);
  } catch (error) {
    return [{ gate: "store", message: `the texts in other languages: ${(error as Error).message}` }];
  }
  const base = project(type, item, built);
  if (texts === null || base.kind === "none") return [];
  const out: GateProblem[] = [];
  const check = (what: string, question: Question | null, translations: Translations<ProblemTextOverlay> | Translations<LessonTextOverlay>) => {
    for (const [lang, overlay] of Object.entries(translations)) {
      const parsed = (question === null ? lessonTextOverlay : problemTextOverlay).safeParse(overlay);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) out.push({ gate: "store", message: `${what} in ${lang}: ${issue.path.join(".") || "text"}: ${issue.message}` });
        continue;
      }
      if (question === null) continue;
      const o = overlay as ProblemTextOverlay;
      const shown = new Set(question.kind === "code" ? (question.tests ?? question.storedTests?.samples ?? []).filter((t) => !t.hidden).map((t) => t.id) : []);
      for (const id of Object.keys(o.tests ?? {})) if (!shown.has(id)) out.push({ gate: "store", message: `${what} in ${lang}: the explanation of ${id} is on a test the learner is not shown` });
      const options = question.kind === "mcq" ? question.options.length : 0;
      if (o.options !== undefined && o.options.length !== options) out.push({ gate: "store", message: `${what} in ${lang}: ${o.options.length} options, the question has ${options}` });
    }
  };
  if (base.kind === "problem") check("problem", base.problem.question, texts.main);
  else if (base.kind === "lesson") {
    check("lesson", null, texts.main);
    for (const p of [...base.quiz, ...base.handsOn]) check(p.slug, p.question, texts.children[p.slug] ?? {});
  }
  return out;
}

/** A track as a manifest's `tracks[]` declares it (CONTENT-FORMAT §10): its title, description and module titles, and theirs in other languages. */
export interface TrackSpec {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly modules: readonly string[];
  readonly translations?: Readonly<Record<string, { readonly title?: string; readonly description?: string; readonly modules?: readonly (string | null | undefined)[] }>>;
}

/** The tracks a manifest declares, as far as each has a slug, a title and modules; none for anything else. */
export function trackSpecs(manifest: unknown): TrackSpec[] {
  const tracks = isRecord(manifest) && Array.isArray(manifest.tracks) ? manifest.tracks : [];
  return tracks.flatMap((t): TrackSpec[] =>
    isRecord(t) && typeof t.slug === "string" && typeof t.title === "string" && Array.isArray(t.modules)
      ? [
          {
            slug: t.slug,
            title: t.title,
            description: typeof t.description === "string" ? t.description : "",
            modules: t.modules.filter((m): m is string => typeof m === "string"),
            ...(isRecord(t.translations) ? { translations: t.translations as NonNullable<TrackSpec["translations"]> } : {}),
          },
        ]
      : [],
  );
}

/** A track's texts in other languages than its own, and its modules', by the module's title (`trackTexts`). */
export interface TrackTexts {
  readonly translations: Translations<TrackTextOverlay>;
  readonly modules: ReadonlyMap<string, Translations<ModuleTextOverlay>>;
}

/**
 * A track's and its modules' texts in the languages other than the track's own, from the manifests that declare it
 * (`specs`, the one to prefer first; plan H3). A title or description in a language is a manifest's only where that
 * manifest's own one is the track's on the site (the S0-S5 manifests give dsa-cp three descriptions, 3 Dec 2026: the
 * site keeps the first a publish wrote). A language with one of the two gets the other from what the track has in that
 * language now (`translations`, as read), else the track's own (NEXT-UI, H2 note b: the overlay wants both): so a
 * later stage's manifest, which describes dsa-cp otherwise, never puts the English description in place of the
 * Hinglish one (review of lane 1A, 3 Dec 2026). A module's title in a language is the first manifest's that lists the
 * module by its title. Only what the store's strict overlays take (a title of 1 to 160 characters). The languages no
 * manifest gives a text in are not in it: the caller keeps the track's own.
 */
export function trackTexts(
  track: { readonly slug: string; readonly title: string; readonly description: string; readonly textLanguage: TextLanguage; readonly modules: readonly string[]; readonly translations?: unknown },
  specs: readonly TrackSpec[],
): TrackTexts {
  const titles = new Map<TextLanguage, string>();
  const descriptions = new Map<TextLanguage, string>();
  const modules = new Map<string, Partial<Record<TextLanguage, ModuleTextOverlay>>>();
  const said = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";
  for (const spec of specs) {
    if (spec.slug !== track.slug) continue;
    for (const [lang, text] of Object.entries(spec.translations ?? {})) {
      if (!isTextLanguage(lang) || lang === track.textLanguage || !isRecord(text)) continue;
      if (spec.title === track.title && said(text.title) && !titles.has(lang)) titles.set(lang, text.title);
      if (spec.description === track.description && said(text.description) && !descriptions.has(lang)) descriptions.set(lang, text.description);
      spec.modules.forEach((title, i) => {
        const own = Array.isArray(text.modules) ? text.modules[i] : undefined;
        const overlay = { title: own };
        if (!track.modules.includes(title) || !said(own) || modules.get(title)?.[lang] !== undefined || !moduleTextOverlay.safeParse(overlay).success) return;
        modules.set(title, { ...modules.get(title), [lang]: { title: own } });
      });
    }
  }
  const translations: Partial<Record<TextLanguage, TrackTextOverlay>> = {};
  for (const lang of new Set([...titles.keys(), ...descriptions.keys()])) {
    const now = isRecord(track.translations) && isRecord(track.translations[lang]) ? track.translations[lang] : {};
    const overlay = {
      title: titles.get(lang) ?? (said(now.title) ? now.title : track.title),
      description: descriptions.get(lang) ?? (said(now.description) ? now.description : track.description),
    };
    if (trackTextOverlay.safeParse(overlay).success) translations[lang] = overlay;
  }
  return { translations, modules };
}

/** The types whose page has search fields (CONTENT-FORMAT §2j): the four Learn shows. */
const SEO_TYPES: readonly ContentType[] = ["dsa-problem", "sql-problem", "web-problem", "mcq", "lesson"];

/**
 * An item's search fields as its page keeps them (`seo`, migration 0090; tracker 142w), English only: null for an item
 * that gives none, or a type Learn has no page for. Publishing writes them to the problem's or lesson's row
 * (content-uploads.ts SiteWriter), never to a lesson's quiz or hands-on problems. A `seo` the store would not take is
 * null here and refused by the gates (`seoProblems`), so a passed item never has one.
 */
export function pageSeo(type: ContentType, item: unknown): ContentSeo | null {
  if (!SEO_TYPES.includes(type) || !isRecord(item)) return null;
  return seoOf(item.seo);
}

/** What the store would refuse of an item's search fields (`contentSeo`: its schema's limits, a keyword once in any case): checked with the gates. */
export function seoProblems(type: ContentType, item: unknown): GateProblem[] {
  if (!SEO_TYPES.includes(type) || !isRecord(item) || item.seo === undefined) return [];
  const parsed = contentSeo.safeParse(item.seo);
  return parsed.success ? [] : parsed.error.issues.map((i) => ({ gate: "store", message: `seo${i.path.length === 0 ? "" : `.${i.path.join(".")}`}: ${i.message}` }));
}

/** What the site would refuse in a projection: checked with the gates, so a passed item can always be published. */
export function projectionProblems(projection: Projection): GateProblem[] {
  const out: GateProblem[] = [];
  const problem = (p: ProblemProjection, what: string) => {
    if (p.title.length > 160) out.push({ gate: "store", message: `${what}: the title is over 160 characters` });
    // `web` is a language of Learn's alone: an exam's question may not offer it, which is all its own rule would say here
    // (its files and checks were read by gate 2).
    const web = isWebQuestion(p.question);
    for (const x of validateQuestion(p.question, what)) if (!web || !/\.(?:language|starters\.web)$/.test(x.path)) out.push({ gate: "store", message: `${x.path}: ${x.message}` });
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
