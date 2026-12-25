/**
 * The languages whose code Learn draws numbered and toned, in tabs: what
 * Markdown needs to know to group fenced blocks into tabs, small enough for
 * every page's entry. The highlighter and the tabs themselves are in their own
 * chunk (code-view.tsx), loaded only where such code is drawn.
 */

export type Family = "c" | "java" | "js" | "py" | "sql" | "sh";

const FAMILY: Readonly<Record<string, Family>> = {
  c: "c",
  cpp: "c",
  "c++": "c",
  cc: "c",
  h: "c",
  hpp: "c",
  java: "java",
  javascript: "js",
  js: "js",
  ts: "js",
  typescript: "js",
  python: "py",
  py: "py",
  python3: "py",
  sql: "sql",
  mysql: "sql",
  postgresql: "sql",
  sqlite: "sql",
  bash: "sh",
  sh: "sh",
};

/** The language's name to show on a code tab: `cpp` is C++. */
const NAMES: Readonly<Record<string, string>> = { c: "C", cpp: "C++", "c++": "C++", java: "Java", javascript: "JavaScript", js: "JavaScript", ts: "TypeScript", typescript: "TypeScript", python: "Python", py: "Python", sql: "SQL", bash: "Bash", sh: "Bash" };

/** The family a fenced block's language belongs to, or null where the highlighter does not know it. */
export function family(language: string): Family | null {
  return FAMILY[language.toLowerCase()] ?? null;
}

/** A language's name for people: `C++` for `cpp`; one it does not know, as written. */
export function languageName(language: string): string {
  return NAMES[language.toLowerCase()] ?? language;
}
