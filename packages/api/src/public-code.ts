import { escapeHtml as e } from "./public-markdown.js";

/**
 * Code on the outside pages, coloured as Learn colours a lesson's (brand highlight.ts and `.md-kw` … in its base.css):
 * keywords, strings, comments and numbers of C++ and Java, on the server, since these pages run no script. The brand is
 * the clients' own source and not the server's to import, so public-html.test.ts holds the two to the same answer. Code
 * in another language is drawn plain rather than guessed at.
 */

type Tone = "kw" | "str" | "com" | "num";
type Family = "c" | "java";

const words = (list: string): ReadonlySet<string> => new Set(list.split(" "));
const KEYWORDS: Readonly<Record<Family, ReadonlySet<string>>> = {
  c: words(
    "auto bool break case char class const constexpr continue default delete do double else enum explicit extern false float for friend if inline int long namespace new nullptr operator private protected public return short signed sizeof static struct switch template this throw true try catch typedef typename union unsigned using virtual void volatile while size_t string vector map set pair queue stack deque priority_queue unordered_map unordered_set std cin cout endl",
  ),
  java: words(
    "abstract boolean break byte case catch char class continue default do double else enum extends false final finally float for if implements import instanceof int interface long new null package private protected public return short static super switch this throw throws true try var void while String List ArrayList Map HashMap Set HashSet Deque ArrayDeque Integer Long System",
  ),
};

/** Which of the two a program is, by what only one of them has; null for neither. */
export function familyOf(code: string): Family | null {
  if (/#include|\bcout\b|\bcin\b|\bstd::/.test(code)) return "c";
  if (/\bSystem\.|\bpublic static void\b|^import java/m.test(code)) return "java";
  return null;
}

/** One pass: at each place a comment, a string, a number or a word, each ending where its first end is. */
const PIECE = /\/\/[^\n]*|\/\*(?:[^*]|\*(?!\/))*(?:\*\/)?|"(?:\\[^\n]|[^"\\\n])*"?|'(?:\\[^\n]|[^'\\\n])*'?|\d[\w$]*(?:\.\d+)?|#?[A-Za-z_$][\w$]*/g;

const toneOf = (piece: string, keywords: ReadonlySet<string>): Tone | null =>
  piece.startsWith("//") || piece.startsWith("/*") ? "com" : /^["']/.test(piece) ? "str" : /^\d/.test(piece) ? "num" : piece.startsWith("#") || keywords.has(piece) ? "kw" : null;

/** Code cut into lines of HTML, each piece in its tone. */
export function codeLines(code: string): readonly string[] {
  const family = familyOf(code);
  if (family === null) return code.split("\n").map(e);
  let html = "";
  let at = 0;
  for (const m of code.matchAll(PIECE)) {
    const tone = toneOf(m[0], KEYWORDS[family]);
    if (tone === null) continue;
    html += e(code.slice(at, m.index));
    // A comment over several lines is cut at each line's end, so that every line stands alone.
    html += m[0].split("\n").map((part) => (part === "" ? "" : `<span class="${tone === "num" ? "num2" : tone}">${e(part)}</span>`)).join("\n");
    at = m.index + m[0].length;
  }
  return (html + e(code.slice(at))).split("\n");
}

/** Numbered lines: the numbers are the page's, not the text's. */
export const numbered = (code: string): string => codeLines(code).map((line) => `<span class="ln">${line}</span>`).join("\n");
export const languageOf = (code: string): string => ({ c: "C++", java: "Java", none: "" })[familyOf(code) ?? "none"];
