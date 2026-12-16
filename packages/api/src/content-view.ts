import { overlayProblemExtras, splitMarkers, TEXT_LANGUAGES, withMarkerAlt, type CandidateQuestion, type CodeTest, type MarkerSources, type OrgId, type Question, type TextLanguage } from "@parikshaa/core";
import {
  ContentMediaStore,
  STORED_VISUAL_KINDS,
  type BlobStore,
  type Lesson,
  type MediaOwner,
  type MediaText,
  type MediaUse,
  type PageSeo,
  type PracticeProblem,
  type ProblemTextOverlay,
  type SqlExecutor,
  type StoredVisualKind,
  type TextTitles,
  type Track,
  type Translations,
  type VisualAlt,
  type VisualOwner,
  type VisualSize,
  type VisualSource,
  type VisualStore,
  type VisualSummary,
} from "@parikshaa/store";
import type { FastifyReply } from "fastify";
import { z } from "zod";
import { mediaKey, MediaSigner, openMediaUrl, readerOf } from "./media-url.js";

/**
 * What a learner reads, in the reading language they ask for (plan P21; docs/learn/launch/F1-bilingual.md §3.7,
 * F1-A8; NEXT-UI slice H4). The one seam between a row's texts in other languages (migration 0079's `translations`)
 * and the learner routes: a service puts a row through it *first*, then runs its own code on what comes back, so every
 * lock (the editorial until solved, a lesson that needs Plus, a hidden test, a running contest) is the same code in
 * every language, never a second copy.
 *
 * The merge copies text alone: the overlay's keys (strict, `ProblemTextOverlay`) and nothing else; a test's
 * explanation only onto a test the learner is shown; an MCQ's options only when there is one for each of the
 * question's, so its key, a position, means the same in every language. Code, tests, answers, limits and the order of
 * everything stay the row's own.
 */

/**
 * The reading language a learner route takes (`?textLang=`, or `textLang` in a body): a language Learn has, and
 * nothing else (400). Only the URL or the body decides, never Accept-Language, so a cache keys on it (F1 §3.7).
 */
export const textLang = z
  .enum(TEXT_LANGUAGES)
  .describe("The reading language: en (English) or hi-Latn (Hinglish). Left out: each text in its own language, and the response as without it.");

/** The response's reading-language fields, present only when `textLang` was asked for. */
export const servedText = {
  textLanguage: z.enum(TEXT_LANGUAGES).optional().describe("With `textLang` only: the language served, the one asked for or, when it has not got that one, its own."),
  textLanguages: z.array(z.enum(TEXT_LANGUAGES)).readonly().optional().describe("With `textLang` only: the languages it has."),
};

/** A row as a learner reads it in a language, with the language it came in and the languages it has. */
export interface Localized<T> {
  readonly value: T;
  /** The language served: the one asked for when the row has it, else the row's own. */
  readonly served: TextLanguage;
  /** The languages the row has, in `TEXT_LANGUAGES` order. */
  readonly available: readonly TextLanguage[];
}

/** The languages a row has: its own, and each it has a text in. */
export const languagesOf = (base: TextLanguage, translations: Translations<unknown> | undefined): readonly TextLanguage[] =>
  TEXT_LANGUAGES.filter((lang) => lang === base || translations?.[lang] !== undefined);

/** The overlay to read a row in, when the learner asks for a language other than the row's own and the row has it. */
function overlayOf<T>(base: TextLanguage, translations: Translations<T> | undefined, want: TextLanguage): T | null {
  return want === base ? null : (translations?.[want] ?? null);
}

/** A test with the overlay's explanation, when the learner is shown it and the overlay explains it. */
function explained(test: CodeTest, explanations: Readonly<Record<string, string>> | undefined): CodeTest {
  const explanation = explanations?.[test.id];
  return test.hidden || explanation === undefined ? test : { ...test, explanation };
}

/** A question with the overlay's text in place of its own: the stem, the passage's words, the sections, the options, the examples' explanations. */
export function localizeQuestion(question: Question, text: ProblemTextOverlay): Question {
  const passage =
    question.passage === undefined || text.passage === undefined
      ? question.passage
      : { ...question.passage, ...(text.passage.title === undefined ? {} : { title: text.passage.title }), text: text.passage.text };
  const shared = { stem: text.stem, ...(passage === undefined ? {} : { passage }) };
  switch (question.kind) {
    case "mcq":
      return { ...question, ...shared, ...(text.options !== undefined && text.options.length === question.options.length ? { options: text.options } : {}) };
    case "code":
      return {
        ...question,
        ...shared,
        ...(text.inputFormat === undefined ? {} : { inputFormat: text.inputFormat }),
        ...(text.outputFormat === undefined ? {} : { outputFormat: text.outputFormat }),
        ...(text.constraints === undefined ? {} : { constraints: text.constraints }),
        ...(question.tests === undefined ? {} : { tests: question.tests.map((t) => explained(t, text.tests)) }),
        ...(question.storedTests === undefined ? {} : { storedTests: { ...question.storedTests, samples: question.storedTests.samples.map((t) => explained(t, text.tests)) } }),
      };
    default:
      return { ...question, ...shared };
  }
}

/**
 * A problem in the language asked for: its title, statement, editorial, author's hint, examples' explanations and extras in
 * it when it has them, else as it is. Read with `withTranslations`; a problem read without them is its own language
 * only. The answer key, the tests and the code are never touched.
 */
export function localizeProblem(problem: PracticeProblem, want: TextLanguage): Localized<PracticeProblem> {
  const base = problem.textLanguage ?? "en";
  const available = languagesOf(base, problem.translations);
  const text = overlayOf(base, problem.translations, want);
  if (text === null) return { value: problem, served: base, available };
  return {
    value: {
      ...problem,
      title: text.title,
      editorial: text.editorial,
      hint: text.hint,
      question: localizeQuestion(problem.question, text),
      // Its extras (migration 0100) where read: each text from the overlay where it has one at the same place.
      ...(problem.extras === undefined ? {} : { extras: overlayProblemExtras(problem.extras, text.extras) }),
    },
    served: want,
    available,
  };
}

/** A lesson in the language asked for: its title and body. The Plus lock runs on what comes back. */
export function localizeLesson(lesson: Lesson, want: TextLanguage): Localized<Lesson> {
  const base = lesson.textLanguage ?? "en";
  const available = languagesOf(base, lesson.translations);
  const text = overlayOf(base, lesson.translations, want);
  return text === null ? { value: lesson, served: base, available } : { value: { ...lesson, title: text.title, body: text.body }, served: want, available };
}

/**
 * A track in the language asked for: its title and description when it has them, and each module's title where that
 * module has one (a module is in its track's language, F1 §3.4). `served` is the track's own text's.
 */
export function localizeTrack(track: Track, want: TextLanguage): Localized<Track> {
  const base = track.textLanguage ?? "en";
  const available = languagesOf(base, track.translations);
  const text = overlayOf(base, track.translations, want);
  const modules = track.modules.map((m) => {
    const title = overlayOf(base, m.translations, want)?.title;
    return title === undefined ? m : { ...m, title };
  });
  return {
    value: { ...track, ...(text === null ? {} : { title: text.title, description: text.description }), modules },
    served: text === null ? base : want,
    available,
  };
}

/** A row's title in the language asked for, when it has one; else its own. */
export const titleIn = (row: TextTitles | undefined, own: string, want: TextLanguage): string => row?.titles[want] ?? own;

/** The languages a row has, from its titles (a row with a text in a language has a title in it). */
export const titleLanguages = (row: TextTitles | undefined, fallback: TextLanguage = "en"): readonly TextLanguage[] =>
  row === undefined ? [fallback] : TEXT_LANGUAGES.filter((lang) => lang === row.textLanguage || row.titles[lang] !== undefined);

/** Organisations whose titles are kept at once: a practice site each. */
const KEPT_ORGS = 64;

/**
 * Every published row's titles in every language, by id, for the lists and tracks (a problem list names nearly the
 * whole catalogue). Reading a title out of `translations` reads the whole column (the Hinglish editorial with it:
 * tens of megabytes for the S0-S5 catalogue), so the titles are read once and kept while the rows are as they were:
 * each call reads only `stamp` (the published rows' count and their `updated_at`, not their texts), and the titles
 * again when it moves.
 */
export class TitleCache {
  readonly #stamp: (orgId: OrgId) => Promise<string>;
  readonly #read: (orgId: OrgId) => Promise<ReadonlyMap<string, TextTitles>>;
  readonly #kept = new Map<OrgId, { readonly stamp: string; readonly titles: Promise<ReadonlyMap<string, TextTitles>> }>();

  constructor(read: { readonly stamp: (orgId: OrgId) => Promise<string>; readonly titles: (orgId: OrgId) => Promise<ReadonlyMap<string, TextTitles>> }) {
    this.#stamp = read.stamp;
    this.#read = read.titles;
  }

  async of(orgId: OrgId): Promise<ReadonlyMap<string, TextTitles>> {
    const stamp = await this.#stamp(orgId);
    const kept = this.#kept.get(orgId);
    if (kept !== undefined && kept.stamp === stamp) return kept.titles;
    const titles = this.#read(orgId);
    this.#kept.delete(orgId);
    this.#kept.set(orgId, { stamp, titles });
    if (this.#kept.size > KEPT_ORGS) this.#kept.delete(this.#kept.keys().next().value!);
    // A failed read is not kept: the next call reads again.
    titles.catch(() => {
      if (this.#kept.get(orgId)?.titles === titles) this.#kept.delete(orgId);
    });
    return titles;
  }
}

// --- a page's search fields (lane 2C; tracker 142w) -------------------------------------------------------------------

/** A problem's or a lesson's search fields, as its page is served them: null for none. */
export const pageSeo = z
  .object({
    title: z.string().describe("The page title a search result shows."),
    description: z.string().describe("The snippet under it."),
    keywords: z.array(z.string()).readonly(),
  })
  .nullable()
  .describe("The page's search fields, in English; null when it has none.");

/** A row's search fields for its page: null when it has none, or was read without them. */
export const seoOf = (row: { readonly seo?: PageSeo | null }): PageSeo | null => row.seo ?? null;

// --- dry runs and other visuals (plan P22; F2 §3.6 with F2-A1 and F2-A5) ----------------------------------------------

/**
 * A visual as a page lists it: what it is, its alt text and the room to keep for it, without its doc. A page lists its
 * visuals only while their lock is open (a problem's editorial, a lesson the learner may read), so the doc route
 * answers each one listed, unless staff took it down since (`takenDown`: show the alt text, and do not ask for the doc).
 */
export interface VisualView {
  readonly key: string;
  readonly kind: StoredVisualKind;
  readonly source: VisualSource;
  readonly alt: VisualAlt;
  readonly size: VisualSize;
  readonly frames: number;
  /** The doc's hash: its ETag, and the client's cache key for it. */
  readonly hash: string;
  readonly takenDown: boolean;
}

/** A visual's doc, as its route serves it. */
export interface VisualDocView {
  readonly key: string;
  readonly kind: StoredVisualKind;
  readonly source: VisualSource;
  readonly hash: string;
  /** `parikshaa.visual/frames@1`, checked at the upload's gate: the player's guard checks it again. */
  readonly doc: unknown;
}

export const visualViewOf = (v: VisualSummary): VisualView => ({
  key: v.key,
  kind: v.kind,
  source: v.source,
  alt: v.alt,
  size: v.size,
  frames: v.frames,
  hash: v.hash,
  takenDown: v.hidden !== null,
});

const visualKind = z.enum(STORED_VISUAL_KINDS as [StoredVisualKind, ...StoredVisualKind[]]);
const visualSource = z.enum(["trace", "authored"]).describe("trace: from the reference solution's run. authored: written by hand.");

export const visualSummarySchema = z.object({
  key: z.string().describe("Its id in the Markdown: [[visual:<key>]]."),
  kind: visualKind,
  source: visualSource,
  alt: z.object({ en: z.string().optional(), "hi-Latn": z.string().optional() }).describe("The alt text in each language it has: shown in its place until the doc comes, and wherever it cannot be drawn."),
  size: z.object({ w: z.number(), h: z.number() }).describe("The stage's size, in its own units: the room to keep for it."),
  frames: z.number(),
  hash: z.string().describe("The doc's SHA-256: its ETag. A new hash is a new doc."),
  takenDown: z.boolean().describe("Staff took it down: show the alt text only; its doc route answers 404."),
});

export const visualListSchema = z
  .array(visualSummarySchema)
  .readonly()
  .describe("Its dry runs and other visuals, each behind the same lock as the text it is in: empty while that is locked.");

export const visualDocSchema = z.object({
  key: z.string(),
  kind: visualKind,
  source: visualSource,
  hash: z.string(),
  doc: z.unknown().describe("The player's doc: parikshaa.visual/frames@1."),
});

/** What a doc route answers. `locked`: a problem's editorial is shut to this learner (403 `editorial_locked`). */
export type VisualAnswer =
  | { readonly kind: "locked" }
  | { readonly kind: "unchanged"; readonly hash: string }
  | { readonly kind: "doc"; readonly visual: VisualDocView };

/** Each doc route's rate, per address (F2-A5): 120 a minute. A player asks for a doc once; the browser keeps it 5 minutes. */
export const VISUAL_DOC_LIMIT = { perSecond: 2, burst: 120 } as const;

/** A doc's ETag: its hash. */
export const etagOf = (hash: string): string => `"${hash}"`;

/** Whether an If-None-Match header names this hash (strong or weak), or any (`*`). */
export function etagMatches(header: string | undefined, hash: string): boolean {
  if (header === undefined) return false;
  return header.split(",").some((tag) => {
    const t = tag.trim();
    return t === "*" || (t.startsWith("W/") ? t.slice(2) : t) === etagOf(hash);
  });
}

/**
 * A doc route's reply: the doc, or 304 when the learner's copy is this one, each kept privately for 5 minutes under
 * its hash; or 403 `editorial_locked`. Never cached for anyone else: the lock is the learner's.
 */
export function sendVisual(reply: FastifyReply, answer: VisualAnswer): FastifyReply {
  if (answer.kind === "locked") {
    return reply.code(403).send({ error: "editorial_locked", message: "The dry run opens with the editorial: once you solve the problem, or after 3 tries (not while its contest runs)." });
  }
  const hash = answer.kind === "unchanged" ? answer.hash : answer.visual.hash;
  reply.header("etag", etagOf(hash)).header("cache-control", "private, max-age=300").header("vary", "Cookie, Authorization");
  return answer.kind === "unchanged" ? reply.code(304).send() : reply.send(answer.visual);
}

/** Docs kept at once, in bytes of their canonical JSON (a doc is at most 256 KB, 0081). */
const KEPT_DOC_BYTES = 16 * 1024 * 1024;

/**
 * The live visuals a learner may be shown, read after the caller has checked the lock: a page's list, and one doc,
 * with the docs kept by (organisation, owner, key, hash) so a doc many learners open is read from the database once
 * per version (F2-A5). A hidden visual is never served (404); a new version has a new hash, so it is read afresh.
 */
export class VisualDocs {
  readonly #store: VisualStore;
  readonly #maxBytes: number;
  readonly #kept = new Map<string, { readonly visual: VisualDocView; readonly bytes: number }>();
  #bytes = 0;

  constructor(store: VisualStore, options: { readonly maxBytes?: number } = {}) {
    this.#store = store;
    this.#maxBytes = options.maxBytes ?? KEPT_DOC_BYTES;
  }

  /** The owner's visuals as its page lists them, hidden ones too (marked), by key. */
  async list(orgId: OrgId, owner: VisualOwner): Promise<readonly VisualView[]> {
    return (await this.#store.listFor(orgId, owner)).map(visualViewOf);
  }

  /**
   * One visual's doc, or `unchanged` when `ifNoneMatch` names its hash; null when the owner has no such visual or
   * staff hid it.
   */
  async answer(orgId: OrgId, owner: VisualOwner, key: string, ifNoneMatch?: string): Promise<VisualAnswer | null> {
    const summary = (await this.#store.listFor(orgId, owner)).find((v) => v.key === key);
    if (summary === undefined || summary.hidden !== null) return null;
    if (etagMatches(ifNoneMatch, summary.hash)) return { kind: "unchanged", hash: summary.hash };
    const kept = this.#take(this.#keyOf(orgId, owner, key, summary.hash));
    if (kept !== undefined) return { kind: "doc", visual: kept };
    const read = await this.#store.one(orgId, owner, key);
    if (read === null) return null;
    const visual: VisualDocView = { key: read.key, kind: read.kind, source: read.source, hash: read.hash, doc: read.doc };
    this.#keep(this.#keyOf(orgId, owner, key, read.hash), visual, read.bytes);
    return { kind: "doc", visual };
  }

  #keyOf(orgId: OrgId, owner: VisualOwner, key: string, hash: string): string {
    return [orgId, owner.kind, owner.id, key, hash].join("\n");
  }

  #take(id: string): VisualDocView | undefined {
    const entry = this.#kept.get(id);
    if (entry === undefined) return undefined;
    // Most recently used last: the first in the map goes first.
    this.#kept.delete(id);
    this.#kept.set(id, entry);
    return entry.visual;
  }

  #keep(id: string, visual: VisualDocView, bytes: number): void {
    if (bytes > this.#maxBytes) return;
    const before = this.#kept.get(id);
    if (before !== undefined) {
      this.#kept.delete(id);
      this.#bytes -= before.bytes;
    }
    this.#kept.set(id, { visual, bytes });
    this.#bytes += bytes;
    for (const [oldest, entry] of this.#kept) {
      if (this.#bytes <= this.#maxBytes) break;
      this.#kept.delete(oldest);
      this.#bytes -= entry.bytes;
    }
  }

  /** Docs kept now, and their bytes: for tests. */
  get kept(): { readonly docs: number; readonly bytes: number } {
    return { docs: this.#kept.size, bytes: this.#bytes };
  }
}

// --- what a page serves in place of its markers (plan D8, D9's last step; F2-A13, VF17) ---------------------------

/** What a page lists beside its Markdown: the visuals and the pictures its markers may name. */
export interface PageEmbeds {
  readonly visuals: readonly VisualView[];
  readonly media: PageMedia;
}

/** A page with nothing for its markers: each becomes its alt text where one is known, else nothing. */
export const NO_EMBEDS: PageEmbeds = { visuals: [], media: { list: [], alts: [] } };

/**
 * Whether the marker at `[start, end)` is alone in its paragraph: its line holds nothing else, and the lines around it
 * (if any) are blank. The only place the brand Markdown draws a dry run (`Embeds.visual`); anywhere else (inside text,
 * a list, a table, a callout) it would show the marker as written.
 */
function aloneInParagraph(md: string, start: number, end: number): boolean {
  const lineStart = md.lastIndexOf("\n", start - 1) + 1;
  const next = md.indexOf("\n", end);
  const lineEnd = next === -1 ? md.length : next;
  if (md.slice(lineStart, start).trim() !== "" || md.slice(end, lineEnd).trim() !== "") return false;
  const before = lineStart === 0 ? "" : md.slice(md.lastIndexOf("\n", lineStart - 2) + 1, lineStart - 1);
  const afterEnd = next === -1 ? -1 : md.indexOf("\n", next + 1);
  const after = next === -1 ? "" : md.slice(next + 1, afterEnd === -1 ? md.length : afterEnd);
  return before.trim() === "" && after.trim() === "";
}

/**
 * A page's Markdown as it is served, after its locks (plan D9: "… → embeds → marker fallback, unless embeds=1").
 *
 * - Without `embeds` (every reader but Learn v2: the old practice pages, a cached Learn, a console preview), each
 *   `[[visual:…]]` and `[[img:…]]` outside code becomes its alt in `lang`, escaped (`withMarkerAlt`): no raw marker.
 * - With `embeds`, a marker stays for each visual and picture the page lists (a visual alone in its paragraph, where
 *   the brand Markdown draws it), and every other marker becomes its alt, or nothing when none is known: a picture
 *   staff hid, one whose lock is shut, a marker that names nothing. So a reader that draws markers is never handed one
 *   it cannot draw.
 */
export function servedMarkdown(md: string, page: PageEmbeds, lang: TextLanguage, embeds: boolean): string {
  if (!md.includes("[[")) return md;
  const sources: MarkerSources = { visuals: page.visuals, media: page.media.alts };
  if (!embeds) return withMarkerAlt(md, sources, lang);
  const visuals = new Set(page.visuals.map((v) => v.key));
  const media = new Set(page.media.list.map((m) => m.key));
  let at = 0;
  return splitMarkers(md)
    .map((part) => {
      const start = at;
      at += part.text.length;
      const keep = part.kind === "visual" ? visuals.has(part.id) && aloneInParagraph(md, start, at) : part.kind === "img" ? media.has(part.key) : true;
      return keep ? part.text : withMarkerAlt(part.text, sources, lang);
    })
    .join("");
}

/**
 * A candidate's question with each Markdown text put through `served`: its stem, passage, options, statement sections
 * and examples' explanations, and the stems and options of its exam translations. Nothing else (code, starters, limits,
 * a picture's own alt) holds markers.
 */
export function servedQuestion(question: CandidateQuestion, served: (md: string) => string): CandidateQuestion {
  const translations = Object.fromEntries(
    Object.entries(question.translations).map(([locale, t]) => [locale, { ...t, stem: served(t.stem), ...(t.options === undefined ? {} : { options: t.options.map(served) }) }]),
  );
  const base = { ...question, stem: served(question.stem), translations, passage: question.passage === null ? null : { ...question.passage, text: served(question.passage.text) } };
  switch (question.kind) {
    case "mcq":
      return { ...base, kind: "mcq", options: question.options.map(served) } as CandidateQuestion;
    case "code":
      return {
        ...base,
        kind: "code",
        inputFormat: question.inputFormat === null ? null : served(question.inputFormat),
        outputFormat: question.outputFormat === null ? null : served(question.outputFormat),
        constraints: question.constraints === null ? null : served(question.constraints),
        samples: question.samples.map((s) => (s.explanation === null ? s : { ...s, explanation: served(s.explanation) })),
      } as CandidateQuestion;
    default:
      return base as CandidateQuestion;
  }
}

/** A question's Markdown texts, as `servedQuestion` reads them: for `namesPicture`. */
export function questionTexts(question: CandidateQuestion): string[] {
  const texts = [question.stem, ...(question.passage === null ? [] : [question.passage.text])];
  for (const t of Object.values(question.translations)) texts.push(t.stem, ...(t.options ?? []));
  if (question.kind === "mcq") texts.push(...question.options);
  if (question.kind === "code") {
    for (const t of [question.inputFormat, question.outputFormat, question.constraints, ...question.samples.map((s) => s.explanation)]) if (t !== null) texts.push(t);
  }
  return texts;
}

// --- pictures (plan P23; docs/learn/launch/F3-media.md §3.5 with F3-A1 and F3-A2) ---------------------------------------

/**
 * A picture as a page lists it, behind the same lock as the text it is in: its address (open, or signed for this
 * reader), its size, and its alt and caption in the language served. `small` is the 800 px copy for `srcset`, when
 * the picture has one (F3-A15).
 */
export interface MediaView {
  readonly key: string;
  readonly url: string;
  readonly width: number;
  readonly height: number;
  readonly small: { readonly url: string; readonly width: number; readonly height: number } | null;
  readonly alt: string;
  readonly caption: string | null;
}

/**
 * An owner's pictures on a page: those it shows (`list`), and the alt of every use it has, shown or not (`alts`), so a
 * marker the page does not show becomes its alt text (`servedMarkdown`).
 */
export interface PageMedia {
  readonly list: readonly MediaView[];
  readonly alts: readonly { readonly key: string; readonly alt: MediaText }[];
}

/** How a use is shown to this reader: at its open address, at a signed one, or not at all. */
export type MediaAccess = "open" | "signed" | null;

/**
 * The lock table of a problem's pictures on its own page (F3 §3.5 as amended by F3-A1, A2; plan P23):
 *
 * | use | shown | address |
 * |---|---|---|
 * | statement, public, problem published | always | open |
 * | statement, public, contest-only (not published) | through its contest | signed (`content_media_open` serves only a published problem's) |
 * | editorial | only while the editorial is open in the same answer | signed |
 * | lesson (a lesson's quiz or hands-on problem) | on its lesson's page only | none here |
 * | premium, or hidden by staff | never: the marker is its alt | none |
 */
export const problemMediaAccess =
  (problem: { readonly published: boolean }, editorialOpen: boolean) =>
  (use: MediaUse): MediaAccess => {
    if (use.hidden !== null || use.tier !== "public") return null;
    if (use.lockedWith === "statement") return problem.published ? "open" : "signed";
    if (use.lockedWith === "editorial") return editorialOpen ? "signed" : null;
    return null;
  };

/**
 * The lock table of a lesson's pictures, and of its quiz's (F3-A1, A2): never open, since a lesson's Plus lock moves
 * with `freeModules` and the track's order; signed, and listed only while the lesson is open to this reader. A quiz
 * question's editorial (its explanation) comes back with the answers, as alt text.
 */
export const lessonMediaAccess =
  (lessonOpen: boolean) =>
  (use: MediaUse): MediaAccess =>
    !lessonOpen || use.hidden !== null || use.lockedWith === "editorial" || (use.lockedWith === "statement" && use.tier !== "public") ? null : "signed";

/** What the learner routes read pictures with: a picture's uses, its library row, and the two serving functions (store media-store.ts). */
export type MediaLibrary = Pick<ContentMediaStore, "usesFor" | "get" | "open" | "signed">;

/** Empties the CDN's copies of pictures that may no longer be open (media-routes.ts `VercelMediaPurge`). */
export interface MediaPurge {
  purge(sha256s: readonly string[]): Promise<void>;
}

/** Whether any of these Markdown texts names a picture outside code: only then are its uses read. */
export const namesPicture = (texts: readonly (string | null | undefined)[]): boolean =>
  texts.some((t) => typeof t === "string" && t.includes("[[img:") && splitMarkers(t).some((p) => p.kind === "img"));

/**
 * The pictures a question shows under its stem or passage (`images[]`, F3 §3.5: `{media: sha256, alt}`): an MCQ's are
 * its uses `stem-1`..`stem-4`, listed in `media` like any other though no marker names them, so a screen finds each
 * `question.images[i]` there (key `stem-<i+1>`, the same hash in its address).
 */
export const questionFigures = (question: CandidateQuestion): readonly string[] => [...question.images, ...(question.passage?.images ?? [])].map((image) => image.media);

/** A text in `lang`, else English, else the other; null when none has words. */
const textIn = (text: MediaText, lang: TextLanguage): string | null =>
  [text[lang], text.en, text["hi-Latn"]].find((t): t is string => typeof t === "string" && t.trim() !== "") ?? null;

/**
 * Learn's pictures for the learner routes: a page's list behind its lock (the tables above), and what the serving
 * routes need (media-routes.ts): the library's two functions, the signer, the bucket and the CDN purge.
 *
 * Without a signer, a picture that needs a signed address is not listed; its marker is its alt.
 */
export class LearnMedia {
  readonly store: MediaLibrary;
  readonly signer: MediaSigner | null;
  /** The `learn-media` bucket; null keeps bytes in the rows (development and CI, F3-A14). */
  readonly blobs: BlobStore | null;
  readonly #purge: MediaPurge | null;
  readonly #warn: (line: string) => void;

  /**
   * Whether the CDN may keep an open picture: only when a takedown can empty its copy (a purge set up, plan O34).
   * Without one the CDN keeps none (media-routes.ts `sendMedia`), so a picture taken down is gone there at once too.
   */
  get cdnPurged(): boolean {
    return this.#purge !== null;
  }

  constructor(options: { readonly store: MediaLibrary; readonly signer: MediaSigner | null; readonly blobs?: BlobStore | null; readonly purge?: MediaPurge | null; readonly warn?: (line: string) => void }) {
    this.store = options.store;
    this.signer = options.signer;
    this.blobs = options.blobs ?? null;
    this.#purge = options.purge ?? null;
    this.#warn = options.warn ?? (() => undefined);
  }

  /**
   * Learn's pictures on this database (migration 0082, `ContentMediaStore`), their addresses signed with a key made
   * from the server's own secret for this purpose (media-url.ts), so the owner keeps no new key.
   */
  static on(sql: SqlExecutor, options: { readonly serverSecret: string; readonly blobs?: BlobStore | null; readonly purge?: MediaPurge | null; readonly warn?: (line: string) => void }): LearnMedia {
    return new LearnMedia({
      store: new ContentMediaStore(sql),
      signer: new MediaSigner(mediaKey(options.serverSecret)),
      blobs: options.blobs ?? null,
      purge: options.purge ?? null,
      ...(options.warn === undefined ? {} : { warn: options.warn }),
    });
  }

  /**
   * An owner's pictures as a page shows them to `learnerId` (null: a visitor): each use `access` lets through whose
   * picture is not taken down, with its address, and the alt of every use. Read only when `texts` name a picture or
   * the question has `figures` (`questionFigures`: an MCQ's `images[]`, uses `stem-<n>` that no marker names), so a
   * page with neither costs no query.
   */
  async page(
    orgId: OrgId,
    owner: MediaOwner,
    texts: readonly (string | null | undefined)[],
    access: (use: MediaUse) => MediaAccess,
    learnerId: string | null,
    lang: TextLanguage,
    figures: readonly string[] = [],
  ): Promise<PageMedia> {
    if (figures.length === 0 && !namesPicture(texts)) return { list: [], alts: [] };
    const uses = await this.store.usesFor(orgId, owner);
    const shown = uses
      .map((use) => ({ use, how: access(use) }))
      .filter((u): u is { use: MediaUse; how: "open" | "signed" } => u.how === "open" || (u.how === "signed" && this.signer !== null));
    const records = new Map(await Promise.all([...new Set(shown.map((s) => s.use.sha256))].map(async (sha) => [sha, await this.store.get(orgId, sha)] as const)));
    const reader = readerOf(learnerId);
    const list = shown.flatMap(({ use, how }): MediaView[] => {
      const record = records.get(use.sha256);
      if (record === null || record === undefined || record.blocked !== null) return [];
      const url = (small: boolean) => (how === "open" ? openMediaUrl(use.sha256, small) : this.signer!.sign(use.sha256, reader, small));
      return [
        {
          key: use.key,
          url: url(false),
          width: record.width,
          height: record.height,
          small: record.small === null ? null : { url: url(true), width: record.small.width, height: record.small.height },
          alt: textIn(use.alt, lang) ?? "",
          caption: textIn(use.caption, lang),
        },
      ];
    });
    return { list, alts: uses.map((u) => ({ key: u.key, alt: u.alt })) };
  }

  /**
   * Pictures that may no longer be open (a use hidden or dropped, a problem unpublished, a picture blocked): their CDN
   * copies deleted by tag. Without a purge set up (plan O34) the CDN keeps none (`cdnPurged`), so there is nothing to
   * empty. When the purge fails, a warning: the CDN keeps an open copy at most a day (its `Vercel-CDN-Cache-Control`),
   * while the API itself answers 404 at once.
   */
  async takenDown(sha256s: readonly string[]): Promise<boolean> {
    if (sha256s.length === 0 || this.#purge === null) return true;
    try {
      await this.#purge.purge(sha256s);
      return true;
    } catch (error) {
      this.#warn(`learn-media: the CDN purge failed for ${sha256s.length} picture(s): ${error instanceof Error ? error.message : String(error)}`);
      return false;
    }
  }
}

const mediaViewSchema = z.object({
  key: z.string().describe("Its key in the Markdown: [[img:<key>]]."),
  url: z
    .string()
    .describe("The picture, at most 1600 px a side: /api/learn-media/<sha>.webp for one anyone may see, else a signed /api/learn-media/s/… address for this reader, good for 6 to 12 hours (read the page again for a new one)."),
  width: z.number(),
  height: z.number(),
  small: z.object({ url: z.string(), width: z.number(), height: z.number() }).nullable().describe("The 800 px copy, for srcset; null when the picture is 800 px or less."),
  alt: z.string().describe("In the language served."),
  caption: z.string().nullable(),
});

export const mediaListSchema = z
  .array(mediaViewSchema)
  .readonly()
  .describe(
    "Its pictures, each behind the same lock as the text it is in: a statement's with the problem, an editorial's with the editorial, a lesson's with the lesson. One staff hid, or behind a shut lock, is not listed: its marker is its alt text. An MCQ's figures under its stem (`question.images[i]`, no marker) are listed too, key `stem-<i+1>`.",
  );

/** The `embeds` query of a page's route (D9, F2-A13): `1` keeps the markers the page lists; left out, each is its alt. */
export const embedsQuery = z
  .enum(["0", "1"])
  .optional()
  .describe("1: the Markdown keeps a [[visual:<key>]] or [[img:<key>]] marker for each visual and picture listed, for a reader that draws them. Left out (or 0): every marker comes as its alt text.");

/** Whether a route's `embeds` query asks for the markers. */
export const wantsEmbeds = (value: "0" | "1" | undefined): boolean => value === "1";
