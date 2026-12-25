import { useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { chosenCodeLang, forLanguage, onCodeLang, type CodeLang } from "./code-language.ts";

/**
 * The code language a lesson or an editorial is read in: its course's, else the learner's own (Preferences), which the
 * page starts in. A part without code in that language keeps the languages it has, the first of them in front
 * (code-language.ts `forLanguage`). Outside a course the learner can still see every language: `note` says which one
 * is shown and has the way to the others, and is null where nothing was left out.
 */
const NAME: Readonly<Record<CodeLang, string>> = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" };

export interface ReadText {
  readonly text: string;
  readonly lang: CodeLang | null;
  readonly note: ReactNode;
}

/** `course`: the course's one language, null for none; `inCourse`: opened in a course (known or still loading), whose own language alone counts. */
export function useOwnCodeLang(markdown: string, course: CodeLang | null, inCourse = false): ReadText {
  const chosen = useSyncExternalStore(onCodeLang, chosenCodeLang);
  const own = course !== null || inCourse ? null : chosen;
  const [every, setEvery] = useState(false);
  const cut = useMemo(() => forLanguage(markdown, course ?? own), [markdown, course, own]);
  if (own === null) return { text: cut, lang: course, note: null };
  // The same lines, whatever their endings: this text has no other language to show.
  const same = cut === markdown.replace(/\r\n?/g, "\n");
  const note = same ? null : (
    <p className="ln-notice ln-notice-info">
      <span className="ln-grow">{every ? "Code in every language." : `Code in ${NAME[own]}, your language.`}</span>
      <button type="button" className="ln-btn ln-btn-sm" aria-pressed={every} onClick={() => setEvery(!every)}>
        Show every language
      </button>
    </p>
  );
  return every && !same ? { text: markdown, lang: null, note } : { text: cut, lang: own, note };
}
