import type { LearnerPreferences } from "@parikshaa/core/browser";
import { editorSettings, readEditorSettings } from "./editor-sizes.ts";
import { chooseCodeLang } from "./code-language.ts";
import { hideTags } from "./hidden-tags.ts";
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

/**
 * Who the mark is of: a short check of the session, not the session. Another learner on this device, or a new sign-in,
 * starts from their account's own.
 */
function whoOf(token: string | null): string {
  let hash = 0;
  for (const c of token ?? "") hash = (Math.imul(hash, 31) + c.charCodeAt(0)) | 0;
  return (hash >>> 0).toString(36);
}

export function applyPreferences(site: string, token: string | null, p: LearnerPreferences, updatedAt: string, setTheme: (theme: "dark" | "light") => void): void {
  if (p.theme !== null) setTheme(p.theme);
  if (p.textLang !== null && p.textLang !== textChoice()) chooseTextLang(p.textLang);
  chooseCodeLang(p.codeLang);
  write(EDITOR_KEY, JSON.stringify(editorSettings(p.editor)));
  hideTags(p);
  write(appliedKey(site), `${whoOf(token)} ${updatedAt}`);
}

/** Whether the account's preferences are newer than those this device follows; an older answer still in the cache never undoes a save. */
export function isNewer(site: string, token: string | null, updatedAt: string): boolean {
  const [who, at] = (read(appliedKey(site)) ?? "").split(" ");
  return who !== whoOf(token) || at === undefined || !(Date.parse(updatedAt) <= Date.parse(at));
}

/** What this device is set to now, over what the account holds: a size changed in the editor, a language on a lesson. */
export function deviceSettings(saved: LearnerPreferences, theme: "dark" | "light"): LearnerPreferences {
  let editor = saved.editor;
  try {
    const raw = JSON.parse(read(EDITOR_KEY) ?? "null") as unknown;
    if (raw !== null) {
      const here = readEditorSettings(raw);
      editor = { fontSize: here.fontSize, tabSize: here.tabSize ?? null, font: here.font ?? "learn", colours: here.colours ?? "page" };
    }
  } catch {
    // Not ours: keep the account's.
  }
  return { ...saved, theme, textLang: textChoice() ?? saved.textLang, editor };
}
