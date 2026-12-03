import { isTextLanguage, TEXT_LANGUAGES, type TextLanguage } from "@parikshaa/core";
import { z } from "zod";

/**
 * A row's text in the languages other than its own (plan P09; docs/learn/launch/F1-bilingual.md §3.4, migration
 * 0079): `translations[lang]` is what a learner reads of a problem, a lesson, a track or a module in `lang`, in its
 * overlay's shape (practice-store.ts `ProblemTextOverlay`; prep-store.ts `LessonTextOverlay`, `TrackTextOverlay`,
 * `ModuleTextOverlay`). Never in the row's own language (`text_language`): its columns hold that.
 */
export type Translations<T> = Readonly<Partial<Record<TextLanguage, T>>>;

/** The strict schema of a row's translations: languages Learn has, each an overlay with the overlay's keys and no other. */
export const translationsOf = <T>(overlay: z.ZodType<T>): z.ZodType<Translations<T>> => z.partialRecord(z.enum(TEXT_LANGUAGES), overlay);

/**
 * Translations to write, as JSON, once their strict schema takes them: a key no overlay has (an answer key, a
 * test's output) throws before anything is written. Null for none given (the row keeps its own, or a new one none).
 */
export function storedTranslations<T>(schema: z.ZodType<Translations<T>>, translations: Translations<T> | undefined): string | null {
  return translations === undefined ? null : JSON.stringify(schema.parse(translations));
}

/**
 * Translations as read: each language whose text the strict overlay takes, and no other. A text it refuses (written
 * by hand, or by a later version with a key this one does not know) reads as missing, so the learner is shown the
 * row's own language: never a key that is not text, and never an error for the whole page.
 */
export function readTranslations<T>(overlay: z.ZodType<T>, value: unknown): Translations<T> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  const out: Partial<Record<TextLanguage, T>> = {};
  for (const [lang, text] of Object.entries(value)) {
    const parsed = overlay.safeParse(text);
    if (isTextLanguage(lang) && parsed.success) out[lang] = parsed.data;
  }
  return out;
}
