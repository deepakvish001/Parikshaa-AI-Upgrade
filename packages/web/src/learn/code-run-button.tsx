import type { CodeAction, CodeText } from "@parikshaa/brand/markdown";
import { useLearn } from "./context.tsx";
import { icon } from "./icons.tsx";
import type { Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./code-run-bar.css";

/**
 * The "Run" beside a block of a lesson's code, and which blocks have one. Apart from the side tab it opens (CodeRun.tsx,
 * a chunk of its own), so the lesson's first paint has it already: a bar that came later moved all that stands below,
 * and a press on "Next part" in that moment was lost.
 */
export const RUN = {
  run: ["Run"],
  runThis: ["Run this {language} code"],
} as const satisfies Record<string, Tri>;

/** A fence's language as the API reads it (api/src/editorial-code.ts's aliases; prep.ts LESSON_RUN_LANGUAGES): null for one it does not run (`text`, `sql`, `bash`, none). */
const RUNS: Readonly<Record<string, string>> = { c: "c", cpp: "cpp", "c++": "cpp", cc: "cpp", java: "java", python: "python", py: "python", python3: "python", javascript: "javascript", js: "javascript", node: "javascript" };
export const runLanguage = (fence: string): string | null => {
  const key = fence.toLowerCase();
  // Own keys only: a fence written `constructor` names no language.
  return Object.hasOwn(RUNS, key) ? RUNS[key]! : null;
};

/**
 * Whether a block runs as it stands, in the API's name for its language: C and C++ with a `main`, Java with a
 * `class Main` and a `static void main` (the runner compiles Main.java as it is, wrapping nothing), Python and
 * JavaScript as they are. A fragment of code in a lesson's text (a loop, a line, a mistake to spot: launch content
 * has about 50) would only fail to compile, and spend one of the learner's runs saying so.
 */
export const runnable = (language: string, text: string): boolean => {
  switch (language) {
    case "c":
    case "cpp":
      return /\bmain\s*\(/.test(text);
    case "java":
      return /\bclass\s+Main\b/.test(text) && /\bstatic\s+void\s+main\s*\(/.test(text);
    default:
      return true;
  }
};

/** Each language's short name, on its "Run" and in the side tab's title. */
export const NAMES: Readonly<Record<string, string>> = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" };

/** The language a block runs in, in the API's name for it; null for a block with no Run. */
export function runs(code: CodeText): string | null {
  const language = runLanguage(code.language);
  return language !== null && runnable(language, code.text) ? language : null;
}

export const Play = icon("play", <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />);

/** `onRun` left out: the side tab is not here yet, and the button only keeps its place. */
export function RunButton({ language, onRun }: { readonly language: string; readonly onRun?: () => void }) {
  const { t } = useLearn();
  return (
    <button type="button" className="ln-btn ln-btn-sm cr-run" aria-label={fill(t(RUN.runThis), { language: NAMES[language] ?? language })} disabled={onRun === undefined} onClick={onRun}>
      <Play aria-hidden="true" />
      {t(RUN.run)}
    </button>
  );
}

/** The lesson's text until the side tab's chunk is here: each Run in its place, not to be pressed yet. */
export const runToCome: CodeAction = (code) => {
  const language = runs(code);
  return language === null ? null : <RunButton language={language} />;
};
