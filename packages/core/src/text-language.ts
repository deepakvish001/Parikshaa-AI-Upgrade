/**
 * The languages Learn content is written in (plan D12; docs/learn/launch/
 * F1-bilingual.md §3.2): `en`, simple English, and `hi-Latn`, Hinglish (Hindi
 * in Latin script). An item has one base language (`text_language`) and may
 * carry the other in `translations`. There is no `hi` (Devanagari) until the
 * owner wants it. The learner's choice in the web UI (`hg`) maps to `hi-Latn`
 * there, not here.
 *
 * Pure, so it is exported from `browser.ts` as well as `index.ts`: the API,
 * the web and the console read the same codes.
 */

export const TEXT_LANGUAGES = ["en", "hi-Latn"] as const;

export type TextLanguage = (typeof TEXT_LANGUAGES)[number];

/** A text in one or both languages: what a learner view picks from. */
export type Bi = Partial<Record<TextLanguage, string>>;

/** Whether a value is one of the content's language codes. */
export const isTextLanguage = (value: unknown): value is TextLanguage => typeof value === "string" && (TEXT_LANGUAGES as readonly string[]).includes(value);
