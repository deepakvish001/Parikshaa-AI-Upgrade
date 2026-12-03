/**
 * A small highlighter for the code in learner Markdown: keywords, strings,
 * comments and numbers, in the languages Learn's content uses (C and C++,
 * Java, Python, JavaScript, SQL). Not CodeMirror (the editor's chunk is
 * 240 KB): one pass over the text, no regular expression that can backtrack,
 * so a long or broken file costs its length. A language it does not know is
 * not highlighted at all (`family` gives null), rather than guessed at.
 */

/** What a piece of code is: a keyword, a string, a comment or a number. */
export type Tone = "kw" | "str" | "com" | "num";

/** A line of code: plain text, and the pieces with a tone. */
export type Line = (string | readonly [Tone, string])[];

type Family = "c" | "java" | "js" | "py" | "sql";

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
};

const words = (list: string) => new Set(list.split(" "));
// SQL's are matched in any case; the rest as written.
const KEYWORDS: Readonly<Record<Family, ReadonlySet<string>>> = {
  c: words(
    "auto bool break case char class const constexpr continue default delete do double else enum explicit extern false float for friend if inline int long namespace new nullptr operator private protected public return short signed sizeof static struct switch template this throw true try catch typedef typename union unsigned using virtual void volatile while size_t string vector map set pair queue stack deque priority_queue unordered_map unordered_set std cin cout endl",
  ),
  java: words(
    "abstract boolean break byte case catch char class continue default do double else enum extends false final finally float for if implements import instanceof int interface long new null package private protected public return short static super switch this throw throws true try var void while String List ArrayList Map HashMap Set HashSet Deque ArrayDeque Integer Long System",
  ),
  js: words(
    "async await break case catch class const continue default delete do else export extends false finally for function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield",
  ),
  py: words(
    "and as assert break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield int str float list dict set tuple len range print input",
  ),
  sql: words(
    "select from where and or not in is null as join inner left right outer full on group by order having limit offset distinct union all insert into values update set delete create table index primary key foreign references count sum avg min max case when then else end exists between like asc desc with over partition coalesce",
  ),
};

/** The language's name to show on a code tab: `cpp` is C++. */
const NAMES: Readonly<Record<string, string>> = { c: "C", cpp: "C++", "c++": "C++", java: "Java", javascript: "JavaScript", js: "JavaScript", ts: "TypeScript", typescript: "TypeScript", python: "Python", py: "Python", sql: "SQL" };

/** The family a fenced block's language belongs to, or null where this highlighter does not know it. */
export function family(language: string): Family | null {
  return FAMILY[language.toLowerCase()] ?? null;
}

/** A language's name for people: `C++` for `cpp`; one it does not know, as written. */
export function languageName(language: string): string {
  return NAMES[language.toLowerCase()] ?? language;
}

const isWordStart = (c: string | undefined) => c !== undefined && (c === "_" || c === "$" || (c >= "a" && c <= "z") || (c >= "A" && c <= "Z"));
const isWord = (c: string | undefined) => isWordStart(c) || (c !== undefined && c >= "0" && c <= "9");

/**
 * Code cut into lines and toned. The pieces of a line, put together, are
 * the line, so the text a learner copies is the code; a comment or string
 * that runs over lines is cut at each line's end.
 */
export function highlight(code: string, language: string): Line[] {
  const kind = family(language);
  const lines: Line[] = [[]];
  const put = (tone: Tone | null, text: string) => {
    text.split("\n").forEach((part, k) => {
      if (k > 0) lines.push([]);
      if (part !== "") lines[lines.length - 1]!.push(tone === null ? part : [tone, part]);
    });
  };
  if (kind === null) {
    put(null, code);
    return lines;
  }
  const keywords = KEYWORDS[kind];
  const n = code.length;
  let plain = 0;
  let i = 0;
  const take = (tone: Tone, end: number) => {
    if (plain < i) put(null, code.slice(plain, i));
    put(tone, code.slice(i, end));
    i = plain = end;
  };
  /** Just past the first `close` at or after `from`, or the end of the code: a block comment or string left open runs to it. */
  const past = (close: string, from: number) => {
    const at = code.indexOf(close, from);
    return at === -1 ? n : at + close.length;
  };
  /** The end of the line `from` is on (before its line break). */
  const lineEnd = (from: number) => {
    const at = code.indexOf("\n", from);
    return at === -1 ? n : at;
  };
  while (i < n) {
    const c = code[i]!;
    const next = code[i + 1];
    if (kind !== "py" && kind !== "sql" && c === "/" && next === "/") take("com", lineEnd(i));
    else if (kind !== "py" && c === "/" && next === "*") take("com", past("*/", i + 2));
    else if ((kind === "py" && c === "#") || (kind === "sql" && c === "-" && next === "-")) take("com", lineEnd(i));
    else if (kind === "py" && (c === '"' || c === "'") && next === c && code[i + 2] === c) take("str", past(c.repeat(3), i + 3));
    else if (c === '"' || c === "'" || (kind === "js" && c === "`")) {
      // To the closing quote, past a backslash's character; a quote left open ends at its line (a template string may cross lines).
      let j = i + 1;
      while (j < n && code[j] !== c && (code[j] !== "\n" || c === "`")) j += code[j] === "\\" && kind !== "sql" ? 2 : 1;
      take("str", Math.min(n, code[j] === c ? j + 1 : j));
    } else if (c >= "0" && c <= "9" && !isWord(code[i - 1])) {
      let j = i + 1;
      while (isWord(code[j]) || (code[j] === "." && code[j + 1] !== undefined && code[j + 1]! >= "0" && code[j + 1]! <= "9")) j++;
      take("num", j);
    } else if (isWordStart(c) || (kind === "c" && c === "#" && isWordStart(next))) {
      let j = i + 1;
      while (isWord(code[j])) j++;
      const word = code.slice(i, j);
      if (c === "#" || keywords.has(kind === "sql" ? word.toLowerCase() : word)) take("kw", j);
      else i = j;
    } else i++;
  }
  if (plain < n) put(null, code.slice(plain));
  return lines;
}
