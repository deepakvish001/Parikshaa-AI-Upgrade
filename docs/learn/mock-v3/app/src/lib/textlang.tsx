import { useCallback, useEffect, useState } from "react";
import { useLang, type Lang } from "./core";

/* Reading language (Learn launch F1 §3.8, P01). The UI language (en / hg / hi, the ⋯ menu) and the language the
   content is read in are two choices: content comes in simple English and Hinglish ("hi-Latn"), never Devanagari
   for now. The default follows the UI language (en → en, hg → hi-Latn, hi → hi-Latn); a choice the learner makes
   with the switch is remembered in localStorage["parikshaa.learn.text"] (try/catch; without storage it lasts for the
   page) and is cleared when the UI language changes, so content follows the new UI language until they pick again. */

export type TextLang = "en" | "hi-Latn";
export const TEXT_KEY = "parikshaa.learn.text";
const EVT = "pk-textlang";

function readChoice(): TextLang | null {
  try {
    const v = localStorage.getItem(TEXT_KEY);
    return v === "en" || v === "hi-Latn" ? v : null;
  } catch {
    return null;
  }
}

export const fromUi = (l: Lang): TextLang => (l === "en" ? "en" : "hi-Latn");

/** Called by the UI-language switch: the remembered reading language goes, content follows the UI again. */
export function clearTextChoice() {
  try {
    localStorage.removeItem(TEXT_KEY);
  } catch {
    /* storage blocked */
  }
  window.dispatchEvent(new Event(EVT));
}

/** [served reading language, set it, chosen explicitly by the learner?] */
export function useTextLang(): [TextLang, (v: TextLang) => void, boolean] {
  const { lang } = useLang();
  const [choice, setChoice] = useState<TextLang | null>(readChoice);
  useEffect(() => {
    const h = () => setChoice(readChoice());
    window.addEventListener(EVT, h);
    return () => window.removeEventListener(EVT, h);
  }, []);
  const set = useCallback((v: TextLang) => {
    try {
      localStorage.setItem(TEXT_KEY, v);
    } catch {
      /* storage blocked: the choice lasts for this page */
    }
    setChoice(v);
    window.dispatchEvent(new Event(EVT));
  }, []);
  return [choice ?? fromUi(lang), set, choice !== null];
}

/** Content text in the reading language: tc(english, hinglish). Chrome words keep using t(en, hg, hi). */
export function useTc() {
  const [tl] = useTextLang();
  // A third (Devanagari) string is accepted and ignored: content has no हिंदी yet, a Hindi UI reads Hinglish (F1 §9 Q3).
  return useCallback((en: string, hg?: string, _hi?: string) => (tl === "en" ? en : (hg ?? en)), [tl]);
}

/** The `lang` attribute for content in a reading language (en-IN for Hinglish, as the shell does for hg). */
export const langAttr = (tl: TextLang) => (tl === "en" ? "en" : "en-IN");
