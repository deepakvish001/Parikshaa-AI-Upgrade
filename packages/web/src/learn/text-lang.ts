import { useMemo, useSyncExternalStore } from "react";
import type { LearnConfig } from "@parikshaa/core/browser";
import type { TextLanguage } from "../practice/client.ts";
import type { Tri } from "./screens.ts";

/**
 * The reading language (tracker row 142q, H5 + H6; docs/learn/launch/F1-bilingual.md §3.8, STAGING-FINISH 2D):
 * the language a learner reads content in (a lesson, a problem, an editorial, their titles), English or Hinglish
 * (`hi-Latn`, Hindi in Latin letters). It is not Learn's own language: the menus and buttons are English only
 * (owner, 3 Dec 2026, decision 5), so content starts in English and turns Hinglish only when the learner picks it,
 * with a switch on a content screen (TextLang.tsx) or onboarding's question.
 *
 * - The choice is kept in `localStorage["parikshaa.learn.text"]`, each read and write in try/catch; where storage is
 *   blocked it lasts for the page.
 * - One choice for the page: every switch and every content read (data.tsx) follows this one store, so a pick on a
 *   lesson turns the sheet's titles too; another tab follows through the `storage` event.
 * - The site may turn Hinglish off (learn-config `reading.hinglish`, admin; TP1 L3): then content is read in
 *   English whatever was chosen, and no switch shows (`setReadingOn`, set from the site's settings by
 *   `useReadingGate`, TextLang.tsx). The learner's choice is kept: it comes back when Hinglish does.
 *
 * Small and free of Learn's other modules: data.tsx reads it, so it rides in the shared data chunk.
 */

export type TextLang = TextLanguage;

/** Where the choice is kept. */
export const TEXT_KEY = "parikshaa.learn.text";

const isTextLang = (value: unknown): value is TextLang => value === "en" || value === "hi-Latn";

/** A choice storage would not take (blocked, full): kept for the page. */
let unsaved: TextLang | null = null;
/** The site turned Hinglish off (learn-config `reading.hinglish`). */
let hinglishOff = false;
const listeners = new Set<() => void>();

/** Whether the site's settings let content be read in Hinglish (learn-config `reading.hinglish`). */
export const readingOn = (config: Pick<LearnConfig, "reading">): boolean => config.reading.hinglish;

/** Set by `primeReadingOn` and not yet told to the readers already drawn. */
let untold = false;

/** Follow the site's settings: off, content is read in English and no switch shows; every reader on the page follows. */
export function setReadingOn(on: boolean): void {
  if (hinglishOff === !on && !untold) return;
  hinglishOff = !on;
  untold = false;
  for (const listener of listeners) listener();
}

/**
 * Take the site's settings in during a render, without telling anyone (React does not allow that mid-render): a
 * content read drawn after it in the same render (data.tsx) already asks in the right language, rather than asking
 * once in the stored Hinglish and again in English. `setReadingOn` in an effect then tells the readers drawn before.
 */
export function primeReadingOn(on: boolean): void {
  if (hinglishOff === !on) return;
  hinglishOff = !on;
  untold = true;
}

const isReadingOn = (): boolean => !hinglishOff;

function stored(): TextLang | null {
  try {
    const value = localStorage.getItem(TEXT_KEY);
    return isTextLang(value) ? value : null;
  } catch {
    return null;
  }
}

/** The learner's own choice, or null while they have made none (or while the site has Hinglish off). */
export function textChoice(): TextLang | null {
  return hinglishOff ? null : (unsaved ?? stored());
}

/** Pick a reading language: kept, and every reader on the page follows. */
export function chooseTextLang(next: TextLang): void {
  try {
    localStorage.setItem(TEXT_KEY, next);
    unsaved = null;
  } catch {
    unsaved = next;
  }
  for (const listener of listeners) listener();
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  // Another tab's pick (or its storage cleared).
  const onStorage = (event: StorageEvent) => {
    if (event.key === TEXT_KEY || event.key === null) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export interface TextLangState {
  /** What content is asked for in: the learner's choice, else English. */
  readonly textLang: TextLang;
  /** The learner picked it themselves (a switch, onboarding): only then does an English-only item say so (F1-A5). */
  readonly chosen: boolean;
  readonly setTextLang: (next: TextLang) => void;
}

/** Whether a reading-language choice is offered (the site has Hinglish on), following the site's settings. */
export function useReadingOn(): boolean {
  return useSyncExternalStore(subscribe, isReadingOn, () => true);
}

/** The reading language, following every change on the page. */
export function useTextLang(): TextLangState {
  const choice = useSyncExternalStore(subscribe, textChoice, () => null);
  return useMemo(() => ({ textLang: choice ?? "en", chosen: choice !== null, setTextLang: chooseTextLang }), [choice]);
}

/**
 * The `lang` of content read in a language (F1 §3.8, DESIGN-SYSTEM §8a): `en-IN` for Hinglish, so a screen reader
 * keeps one voice (Hinglish is Latin letters), `en` for English and for a server that did not say.
 */
export const langOf = (served: TextLang | null | undefined): "en" | "en-IN" => (served === "hi-Latn" ? "en-IN" : "en");

/**
 * The language a title in a list came in: the one asked for when the item has it (`textLanguages`, sent only when
 * asked), else its base, English.
 */
export const servedIn = (want: TextLang, languages: readonly TextLang[] | undefined): TextLang => (languages?.includes(want) === true ? want : "en");

/**
 * The language content on show was read in: the one asked for, or, while a switch waits for the other language (the
 * query's placeholder data, data.tsx), the one it came from. There are two reading languages, so that is the other.
 */
export const shownIn = (want: TextLang, placeholder: boolean): TextLang => (placeholder ? (want === "en" ? "hi-Latn" : "en") : want);

/** Said above the page when a switch's language did not load and the page went back to the one it had (data.tsx). */
export const TEXT_MISSED: Readonly<Record<TextLang, Tri>> = {
  "hi-Latn": ["Hinglish did not load, so this stays in English. Try again in a moment."],
  en: ["English did not load, so this stays in Hinglish. Try again in a moment."],
};
