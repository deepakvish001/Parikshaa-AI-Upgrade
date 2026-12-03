import { TEXT_LANGUAGES, type CodeTest, type OrgId, type Question, type TextLanguage } from "@parikshaa/core";
import type { Lesson, PracticeProblem, ProblemTextOverlay, TextTitles, Track, Translations } from "@parikshaa/store";
import { z } from "zod";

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
 * A problem in the language asked for: its title, statement, editorial, author's hint and examples' explanations in
 * it when it has them, else as it is. Read with `withTranslations`; a problem read without them is its own language
 * only. The answer key, the tests and the code are never touched.
 */
export function localizeProblem(problem: PracticeProblem, want: TextLanguage): Localized<PracticeProblem> {
  const base = problem.textLanguage ?? "en";
  const available = languagesOf(base, problem.translations);
  const text = overlayOf(base, problem.translations, want);
  if (text === null) return { value: problem, served: base, available };
  return {
    value: { ...problem, title: text.title, editorial: text.editorial, hint: text.hint, question: localizeQuestion(problem.question, text) },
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
