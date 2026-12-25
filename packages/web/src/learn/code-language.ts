/**
 * A course's code language in what Learn shows (courses.ts; owner, 1 Dec
 * 2026: "C++ course ... C++ code only"): a lesson's Markdown, a problem's
 * editorial and a lesson's quiz, read in a course in one language, keep that
 * language's code and leave out the other's. Kept apart from courses.ts so the
 * problem workspace can use it without the courses and the curriculum.
 */

export type CodeLang = "c" | "cpp" | "java" | "python" | "javascript";
export const isCodeLang = (lang: unknown): lang is CodeLang => lang === "c" || lang === "cpp" || lang === "java" || lang === "python" || lang === "javascript";

/** Where the learner's own code language is kept (Preferences, device-prefs.ts). */
export const CODE_KEY = "parikshaa.learn.code";
/** The language the learner chose in Preferences, for a problem opened outside a course; null while they chose none. */
export function chosenCodeLang(): "cpp" | "java" | null {
  try {
    const value = localStorage.getItem(CODE_KEY);
    return value === "cpp" || value === "java" ? value : null;
  } catch {
    return null;
  }
}

const listeners = new Set<() => void>();
/** Keep the account's code language on this device; a page being read follows it (`onCodeLang`). */
export function chooseCodeLang(lang: "cpp" | "java" | null): void {
  try {
    if (lang === null) localStorage.removeItem(CODE_KEY);
    else localStorage.setItem(CODE_KEY, lang);
  } catch {
    // A private window: nothing is kept.
  }
  listeners.forEach((told) => told());
}
export function onCodeLang(told: () => void): () => void {
  listeners.add(told);
  return () => listeners.delete(told);
}

/** The brand renderer's fence (packages/brand/src/markdown.tsx); it closes at the first line that starts with the same marker. */
const FENCE = /^\s*(```|~~~)\s*([\w+-]*)\s*$/;
/** Every name a fence gives a language the judge runs (content-publish.ts writes c, cpp, java, python and javascript). */
const CODE_FENCES: Readonly<Record<string, string>> = { c: "c", cpp: "cpp", "c++": "cpp", cc: "cpp", cxx: "cpp", java: "java", python: "python", py: "python", javascript: "javascript", js: "javascript" };
/** A fence's code language, or null for anything else (`text`, `bash`, `sql`, none). */
const codeOf = (tag: string): string | null => CODE_FENCES[tag.toLowerCase()] ?? null;
/** A heading or a lead-in names a language: C++ by its name, C alone (not C++), Java as a word (so "JavaScript" does not). */
const NAMES: Readonly<Record<CodeLang, RegExp>> = { c: /\bC\b(?!\+\+|#)/, cpp: /C\+\+/, java: /\bJava\b/, python: /\bPython\b/, javascript: /\bJavaScript\b/ };
/** The languages the lessons are written in, beside each other: what a course in `lang` leaves out. */
const othersOf = (lang: CodeLang): readonly CodeLang[] => (["cpp", "java"] as const).filter((l) => l !== lang);

interface Fence {
  readonly start: number;
  readonly end: number;
  readonly lang: string;
}

/**
 * Markdown for a course in one language (null: unchanged). The lessons hold
 * C++ and Java side by side (content-publish.ts `lessonBody` writes a `## `
 * section each, its code blocks each followed by its `*caption*` and, when it
 * has one, `Output:` with a `text` block); an editorial has its own blocks
 * in both, and the references in every language back to back (`[[code-tabs]]`).
 *
 * 1. a section with no code in this language, whose heading names the other
 *    language and not this one ("The shape of a Java program" in a C++
 *    course), is left out whole; one naming both, or neither, is for everyone;
 * 2. in any section with code in this language, each block in the other
 *    language goes, with its caption and its output after it, and the
 *    one-line lead-in before it that names only the other language
 *    ("**Java: the same, with `Math.abs`.**", "In Java it reads:");
 * 3. code blocks back to back in several languages, this one among them
 *    (an editorial's references): only this language's stays;
 * 4. a section whose only code is in the other language stays as it is: it
 *    is the only example of its idea. So does a lone block in another
 *    language (a Python sketch of a brute force).
 *
 * Other code (`text`, `bash`, `sql` …) is never touched.
 */
export function forLanguage(markdown: string, lang: CodeLang | null): string {
  if (lang === null) return markdown;
  const others = othersOf(lang);
  const isOther = (l: string | null): boolean => others.some((o) => o === l);
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const fences: Fence[] = [];
  const starts: number[] = [0];
  for (let i = 0; i < lines.length; i++) {
    const open = FENCE.exec(lines[i]!);
    if (open !== null) {
      let j = i + 1;
      while (j < lines.length && !lines[j]!.trim().startsWith(open[1]!)) j++;
      fences.push({ start: i, end: Math.min(j, lines.length - 1), lang: open[2] ?? "" });
      i = j;
    } else if (i > 0 && lines[i]!.startsWith("## ")) {
      starts.push(i);
    }
  }
  const drop = new Array<boolean>(lines.length).fill(false);
  const blank = (i: number) => lines[i]!.trim() === "";
  const names = (text: string, l: CodeLang) => NAMES[l].test(text);
  const namesOther = (text: string) => others.some((o) => names(text, o)) && !names(text, lang);
  starts.forEach((start, n) => {
    const end = starts[n + 1] ?? lines.length;
    const heading = lines[start]!.startsWith("## ") ? lines[start]!.slice(3) : "";
    const here = fences.filter((f) => f.start >= start && f.start < end);
    if (!here.some((f) => codeOf(f.lang) === lang)) {
      // Rule 1, or rule 4.
      if (namesOther(heading)) drop.fill(true, start, end);
      return;
    }
    const skipBlank = (i: number) => {
      while (i < end && blank(i)) i++;
      return i;
    };
    const backBlank = (i: number) => {
      while (i > start && blank(i)) i--;
      return i;
    };
    const fenceAt = (i: number) => here.find((g) => g.start === i);
    // Rule 3: a run of blocks back to back, each in a code language, this one among them. The other language's
    // blocks go by rule 2, with what belongs to them; here the rest (C, Python, JavaScript).
    const runOf = (f: Fence): readonly Fence[] => {
      const run = [f];
      for (let g = fenceAt(skipBlank(f.end + 1)); g !== undefined && codeOf(g.lang) !== null; g = fenceAt(skipBlank(g.end + 1))) run.push(g);
      return run;
    };
    const seen = new Set<Fence>();
    for (const f of here) {
      if (seen.has(f) || codeOf(f.lang) === null) continue;
      const run = runOf(f);
      run.forEach((g) => seen.add(g));
      if (run.length < 2 || !run.some((g) => codeOf(g.lang) === lang)) continue;
      for (const g of run) if (codeOf(g.lang) !== lang && !isOther(codeOf(g.lang))) drop.fill(true, g.start, skipBlank(g.end + 1));
    }
    // Rule 2: each block in the other language, with what belongs to it.
    for (const f of here) {
      if (!isOther(codeOf(f.lang))) continue;
      let k = skipBlank(f.end + 1);
      // Its caption: a one-line *paragraph*.
      if (k < end && /^\s*\*[^*].*\*\s*$/.test(lines[k]!) && (k + 1 >= end || blank(k + 1))) k = skipBlank(k + 1);
      // Its output: "Output:" and the text block after it.
      if (k < end && lines[k]!.trim() === "Output:") {
        const out = fenceAt(skipBlank(k + 1));
        if (out !== undefined && (out.lang === "" || out.lang.toLowerCase() === "text")) k = skipBlank(out.end + 1);
      }
      // Its lead-in: a one-line paragraph just before it, in bold or ending in a colon, that names only the other language.
      let from = f.start;
      const lead = backBlank(f.start - 1);
      const alone = lead > start && (blank(lead - 1) || (lead - 1 === start && heading !== ""));
      if (alone && !fences.some((g) => g.end === lead)) {
        const text = lines[lead]!.trim();
        if ((/^\*\*.+\*\*$/.test(text) || /:$/.test(text)) && namesOther(text)) from = lead;
      }
      drop.fill(true, from, k);
    }
  });
  return lines.filter((_, i) => !drop[i]).join("\n");
}

/** Code that is one language's alone, beyond its name: C++'s streams, headers and `vector`; Java's `System.out`, `Scanner`, collections and JVM. */
const CODE_MARKS: Readonly<Record<CodeLang, RegExp>> = {
  cpp: /C\+\+|\bcout\b|\bcin\b|\bcerr\b|#include|\bstd::|\bvector\b|\bg\+\+/,
  c: /\bC\b(?!\+\+|#)|\bprintf\b|\bscanf\b|\bmalloc\b/,
  javascript: /\bJavaScript\b|\bconsole\.log\b/,
  python: /\bPython\b|\bprint\(|\bdef \w/,
  java: /\bJava\b|\bSystem\.(?:out|err|in)\b|\bScanner\b|\bArrayList\b|\bHashMap\b|\bJVM\b/,
};

/**
 * Whether a course in `lang` asks a lesson's quiz question: not when its stem
 * and options speak only of the other language ("Java: `System.out.print(…)`
 * … What is the output?" in a C++ course). One speaking of both, or of
 * neither, is for everyone.
 */
export function inLanguageQuiz(question: { readonly stem: string; readonly options?: readonly string[] }, lang: CodeLang | null): boolean {
  if (lang === null) return true;
  const text = [question.stem, ...(question.options ?? [])].join("\n");
  return !(othersOf(lang).some((o) => CODE_MARKS[o].test(text)) && !CODE_MARKS[lang].test(text));
}
