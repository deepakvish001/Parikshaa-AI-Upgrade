import type { LearnerPreferences } from "@parikshaa/core/browser";
import { FONT_SIZES, TAB_SIZES } from "./editor-sizes.ts";
import { CODE_KEY } from "./code-language.ts";
import { chooseTextLang, textChoice } from "./text-lang.ts";

/**
 * A learner's preferences on this device (TP5, lane E): what the pages read is what they read before there was an
 * account area (localStorage and the root's attributes), so a page needs nothing new from here. `applyPreferences`
 * puts the account's choices there; `deviceSettings` reads what this device holds, as the first thing to save.
 */
const EDITOR_KEY = "parikshaa.learn.editor";
/** When the preferences this device follows were saved: older ones never undo a later change made here. */
const appliedKey = (site: string) => `parikshaa.learn.prefs.${site}`;

const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string | null): void => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // A private window: for this page only.
  }
};

/** The tags hidden: attributes of the root, which learn-help.css follows on every page. */
export function hideTags(p: Pick<LearnerPreferences, "hideDifficulty" | "hideCompanies">): void {
  const root = document.documentElement;
  root.toggleAttribute("data-hide-difficulty", p.hideDifficulty);
  root.toggleAttribute("data-hide-companies", p.hideCompanies);
}

export function applyPreferences(site: string, p: LearnerPreferences, updatedAt: string, setTheme: (theme: "dark" | "light") => void): void {
  if (p.theme !== null) setTheme(p.theme);
  if (p.textLang !== null && p.textLang !== textChoice()) chooseTextLang(p.textLang);
  write(CODE_KEY, p.codeLang);
  write(EDITOR_KEY, JSON.stringify({ fontSize: p.editor.fontSize, ...(p.editor.tabSize === null ? {} : { tabSize: p.editor.tabSize }) }));
  hideTags(p);
  write(appliedKey(site), updatedAt);
}

/** Whether the account's preferences are newer than those this device follows. */
export const isNewer = (site: string, updatedAt: string | null): boolean => updatedAt !== null && updatedAt !== read(appliedKey(site));

/** What this device is set to now, over what the account holds: a size changed in the editor, a language on a lesson. */
export function deviceSettings(saved: LearnerPreferences, theme: "dark" | "light"): LearnerPreferences {
  let editor = saved.editor;
  try {
    const raw = JSON.parse(read(EDITOR_KEY) ?? "null") as { fontSize?: unknown; tabSize?: unknown } | null;
    if (raw !== null) {
      editor = {
        fontSize: (FONT_SIZES as readonly unknown[]).includes(raw.fontSize) ? (raw.fontSize as number) : saved.editor.fontSize,
        tabSize: (TAB_SIZES as readonly unknown[]).includes(raw.tabSize) ? (raw.tabSize as number) : null,
      };
    }
  } catch {
    // Not ours: keep the account's.
  }
  return { ...saved, theme, textLang: textChoice() ?? saved.textLang, editor };
}
