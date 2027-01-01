/**
 * Learner Markdown as Learn draws it, for the gates that must see what the page
 * shows (L15's links; plan P03, F1-A3). Learn draws every learner text with
 * `@parikshaa/brand/markdown` (packages/brand/src/markdown.tsx), which the API
 * cannot import (it is React, and the brand package is not built). So its
 * reading is here as well, and `content-markdown.test.ts` holds it to it: the
 * part from the `Block` type to "End of the reading" is the renderer's,
 * character for character, but for the lines marked "gate only" (the test
 * compares the two).
 *
 * - `blocks()` cuts a text into blocks, with its table readers (`cells()`,
 *   `tableAt()`, plan 142s). The gate's own lines name a line that starts like
 *   a block but opens none (``` or ~~~ with more than a language name after
 *   it, an indented # heading): the renderer draws it as text (it once looped
 *   on it forever, so the page never drew), and the author almost always meant
 *   a code block or a heading; and where a quote starts, so a line inside a
 *   callout is named by its line in the text.
 * - `inlinePieces()` finds the inline pieces (escapes, code, bold, italic, a
 *   picture's marker, links, powers) in linear time, as the pattern in its
 *   comment would (the test checks the two on random text); `inlineLinks()`
 *   reads the links out of them as the renderer's `inline()` draws them.
 * - A quote is a text of its own (a callout's lines, STAGING-FINISH §3), read
 *   the same way, as deep as `QUOTE_DEPTH`.
 */

type Block =
  | { kind: "stray"; line: number } // gate only
  | { kind: "from"; line: number } // gate only
  | { kind: "heading"; level: number; text: string }
  | { kind: "code"; language: string; text: string }
  /** `from`: the number an ordered list begins at, for one that goes on after a formula or a picture. */
  | { kind: "list"; ordered: boolean; from: number; items: string[] }
  | { kind: "quote"; text: string }
  | { kind: "rule" }
  | { kind: "table"; head: string[]; cls: string[]; rows: string[][] }
  | { kind: "paragraph"; text: string };

/**
 * A table row's cells. A pipe splits only outside a code span, so `a | b` stays
 * one cell (looser than GFM, which wants `a \| b`); `\|` is a pipe, in code too.
 * Where that gives a row other than `n` cells wide (a lone backtick) and
 * splitting at every pipe, as GFM does, gives `n`, every pipe splits. A code
 * span in a row may be empty (` `` `), and stops at a line separator.
 */
function cells(line: string, n = 0, plain = false): string[] {
  const s = line.trim();
  const out: string[] = [];
  const runs = plain ? null : backtickRuns(s);
  const separator = /[\u2028\u2029]/g;
  let stop = -1;
  let last = 0;
  for (let i = 0; i < s.length; ) {
    if (s[i] === "\\" && s[i + 1] === "|") i += 2;
    else if (s[i] === "|") {
      out.push(s.slice(last, i));
      last = ++i;
    } else if (s[i] === "`" && runs !== null) {
      if (stop < i) {
        separator.lastIndex = i;
        stop = separator.exec(s)?.index ?? s.length;
      }
      // A code span's text may end with a line separator, and hold none before it.
      const end = codeEnd(s, runs, i, stop + 1, true);
      if (end !== -1) i = end;
      else while (s[i] === "`") i++;
    } else i++;
  }
  if (last < s.length || out.length === 0) out.push(s.slice(last));
  if (s.startsWith("|")) out.shift();
  if (!plain && n && out.length !== n) {
    const all = cells(line, n, true);
    if (all.length === n) return all;
  }
  return out.map((c) => c.trim().replace(/\\\|/g, "|"));
}

/** The widest and longest table drawn: every row is given as many cells as the head, so a wide head over many short rows is far more than its text. */
const TABLE_COLUMNS = 40;
const TABLE_ROWS = 1000;

/**
 * A table starts at a line with a pipe followed by a delimiter row (`---`,
 * `:--`, `:-:`, `--:`) with as many cells; null where none does. Each column's
 * class: centred, or right for `--:` and for a column of only numbers.
 */
function tableAt(lines: string[], i: number): { head: string[]; aligns: string[] } | null {
  const line = lines[i]!;
  const delimiter = lines[i + 1];
  if (!line.includes("|") || delimiter === undefined || !/^[\s|:-]*$/.test(delimiter) || !delimiter.includes("-") || !delimiter.includes("|")) return null;
  const aligns = cells(delimiter);
  const head = cells(line, aligns.length);
  return aligns.length <= TABLE_COLUMNS && aligns.length === head.length && aligns.every((a) => /^:?-+:?$/.test(a)) ? { head, aligns } : null;
}

function blocks(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i]!;
    if (line.trim() === "") {
      i++;
      continue;
    }
    const fence = /^\s*(```|~~~)\s*([\w+-]*)$/.exec(line.trimEnd());
    if (fence) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i]!.trim().startsWith(fence[1]!)) body.push(lines[i++]!);
      i++;
      out.push({ kind: "code", language: fence[2] ?? "", text: body.join("\n") });
      continue;
    }
    const heading = /^(#{1,4})\s+(\S.*)?$/.exec(line);
    if (heading) {
      out.push({ kind: "heading", level: heading[1]!.length, text: (heading[2] ?? "").trim() });
      i++;
      continue;
    }
    if (/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(line)) {
      out.push({ kind: "rule" });
      i++;
      continue;
    }
    const bullet = /^\s*([-*+]|\d+[.)])\s+/;
    // A line that starts another block: it ends a paragraph or a table.
    const opens = (l: string) => bullet.test(l) || /^\s*(```|~~~|#{1,4}\s|>)/.test(l);
    if (bullet.test(line)) {
      const first = /^\s*(\d{1,9})/.exec(line);
      const ordered = first !== null;
      const items: string[] = [];
      while (i < lines.length && bullet.test(lines[i]!)) {
        let item = lines[i]!.replace(bullet, "");
        i++;
        // Continuation lines, indented, belong to the item.
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]!) && !bullet.test(lines[i]!)) item += ` ${lines[i++]!.trim()}`;
        items.push(item);
      }
      out.push({ kind: "list", ordered, from: first === null ? 1 : Number(first[1]), items });
      continue;
    }
    if (/^\s*>/.test(line)) {
      // A quote's lines, each without its first `>`, are a text of their own: a callout's paragraphs, lists and tables.
      out.push({ kind: "from", line: i + 1 }); // gate only
      const quoted: string[] = [];
      while (i < lines.length && /^\s*>/.test(lines[i]!)) quoted.push(lines[i++]!.replace(/^\s*>\s?/, ""));
      out.push({ kind: "quote", text: quoted.join("\n") });
      continue;
    }
    const table = tableAt(lines, i);
    if (table) {
      const rows: string[][] = [];
      for (i += 2; i < lines.length && rows.length < TABLE_ROWS && lines[i]!.includes("|") && !opens(lines[i]!); i++) {
        const row = cells(lines[i]!, table.head.length);
        rows.push(table.head.map((_, k) => row[k] ?? ""));
      }
      const cls = table.aligns.map((a, k) =>
        /^:-+:$/.test(a) ? "md-c" : /-:$/.test(a) || (a[0] !== ":" && rows.some((r) => /\d/.test(r[k]!)) && rows.every((r) => /^([-−]?\d[\d,.]*%?|[-–—]|)$/.test(r[k]!))) ? "num" : "",
      );
      out.push({ kind: "table", head: table.head, cls, rows });
      continue;
    }
    if (opens(line)) out.push({ kind: "stray", line: i + 1 }); // gate only
    // Text. Its first line is taken whatever it starts with: a line that looks like a block's start but opens
    // none (```a``` text, ````, an indented ## heading) is text too, so every turn of this loop moves on a line.
    const paragraph = [lines[i++]!.trim()];
    // A table may follow a paragraph's last line with no blank line between (GFM), as written answers do.
    while (i < lines.length && lines[i]!.trim() !== "" && !opens(lines[i]!) && !tableAt(lines, i)) {
      paragraph.push(lines[i++]!.trim());
    }
    out.push({ kind: "paragraph", text: paragraph.join(" ") });
  }
  return out;
}

/** How deep quotes are read as blocks: a quote nested deeper shows its text as one line, so no text can nest without end. */
const QUOTE_DEPTH = 3;

/** The callouts a quote can be (STAGING-FINISH §3), by the name in its `[!NAME]`. */
const CALLOUTS = ["note", "tip", "interview", "warning", "summary", "steps"] as const;
type Callout = (typeof CALLOUTS)[number];

/**
 * What a quote is: a callout, by its first line's `[!NAME]` (in any case; text
 * after it on that line is the callout's first line) or an old `**Note:**`;
 * else a plain quote (`kind` null), with `name` when it opens with a `[!NAME]`
 * that is no callout. `body` keeps the quote's lines, the marker's line
 * emptied, so a line of the body is the same line of the quote.
 */
function calloutOf(text: string): { readonly kind: Callout | null; readonly name: string; readonly body: string } {
  const note = /^[ \t]*\*\*Note:\*\*[ \t]*/.exec(text);
  if (note !== null) return { kind: "note", name: "", body: text.slice(note[0].length) };
  const marker = /^[ \t]*\[!([A-Za-z]+)\][ \t]*/.exec(text);
  if (marker === null) return { kind: null, name: "", body: text };
  const name = marker[1]!;
  const kind = CALLOUTS.find((c) => c === name.toLowerCase()) ?? null;
  return { kind, name, body: kind === null ? text : text.slice(marker[0].length) };
}

/** A piece of inline Markdown: where it is, what it is, and what is read again inside it. */
export type InlinePiece =
  | { readonly kind: "escape"; readonly start: number; readonly end: number }
  | { readonly kind: "code"; readonly start: number; readonly end: number }
  | { readonly kind: "power"; readonly start: number; readonly end: number; readonly caret: number }
  | { readonly kind: "strong" | "em"; readonly start: number; readonly end: number; readonly inner: string }
  | { readonly kind: "link"; readonly start: number; readonly end: number; readonly label: string; readonly href: string }
  | { readonly kind: "img"; readonly start: number; readonly end: number; readonly key: string };

const SPACE = /\s/;
const isSpace = (c: string | undefined) => c !== undefined && SPACE.test(c);
const isWord = (c: string | undefined) => c !== undefined && /[A-Za-z0-9_]/.test(c);
const isDigit = (c: string | undefined) => c !== undefined && c >= "0" && c <= "9";

/**
 * What a backslash before it makes plain text, outside code: the characters plan D8 escapes in an alt spliced into
 * Markdown, but the backslash itself. Not CommonMark's every ASCII punctuation: lessons about escape sequences write
 * `\\`, `\"` and `\n` outside code and mean them as written, so a backslash before anything else is itself.
 */
const ESCAPABLE = /[`*_[\]()<>#!|]/;
const isEscapable = (c: string | undefined) => c !== undefined && ESCAPABLE.test(c);
/** Whether `s[i]` is escaped. A backslash never is (it is not ESCAPABLE), so the one before is all there is to look at. */
const isEscaped = (s: string, i: number) => s[i - 1] === "\\" && isEscapable(s[i]);

/**
 * The first index at or after `from` where `test` holds, else the length: one
 * scan over the text for calls with `from` that never goes back.
 */
function finder(s: string, test: (i: number) => boolean): (from: number) => number {
  let lastFrom = -1;
  let lastAt = -1;
  return (from) => {
    if (from >= lastFrom && from <= lastAt) {
      lastFrom = from;
      return lastAt;
    }
    let i = Math.max(0, from);
    while (i < s.length && !test(i)) i++;
    lastFrom = from;
    lastAt = i;
    return i;
  };
}

/** Where a power (`2`, `-9`, `2.5`, `(n+1)`'s `(-x.y)` form) that starts at `i` ends, or -1: the pattern's `(\(-?[\w.]+\)|-?\w+(?:\.\d+)?)`. */
function powerEnd(s: string, i: number): number {
  if (s[i] === "(") {
    let j = i + 1;
    if (s[j] === "-") j++;
    let k = j;
    while (k < s.length && (isWord(s[k]) || s[k] === ".")) k++;
    if (k > j && s[k] === ")") return k + 1;
  }
  const start = s[i] === "-" ? i + 1 : i;
  if (!isWord(s[start])) return -1;
  let k = start;
  while (isWord(s[k])) k++;
  if (s[k] === "." && isDigit(s[k + 1])) {
    k += 2;
    while (isDigit(s[k])) k++;
  }
  return k;
}

/** The runs of backticks in a text: by length, their starts in order. */
function backtickRuns(s: string): Map<number, number[]> {
  const runs = new Map<number, number[]>();
  for (let i = 0; i < s.length; ) {
    if (s[i] !== "`") {
      i++;
      continue;
    }
    let j = i;
    while (s[j] === "`") j++;
    const list = runs.get(j - i);
    if (list === undefined) runs.set(j - i, [i]);
    else list.push(i);
    i = j;
  }
  return runs;
}

/**
 * Where a code span that opens at `p`, in a run of backticks, ends; -1 where
 * none does. As the pattern /(`+)([\s\S]*?[^`])\1(?!`)/ reads it: the longest
 * opening that a later run of exactly its length closes, at the first such
 * run, if it starts at `last` or before. In a table row (`cell`) the text may
 * be empty, as in /(`+)(?:.*?[^`])?\1(?!`)/, so a run of 2n backticks is
 * itself an empty span before any opening shorter than n is tried. One look
 * per length up to the run's, so all the runs of a text cost its length.
 */
function codeEnd(s: string, runs: Map<number, number[]>, p: number, last: number, cell: boolean): number {
  let open = p;
  while (s[open] === "`") open++;
  const run = open - p;
  for (let n = run; n >= 1; n--) {
    const starts = runs.get(n) ?? [];
    let lo = 0;
    let hi = starts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid]! > open) hi = mid;
      else lo = mid + 1;
    }
    if (lo < starts.length && starts[lo]! <= last) return starts[lo]! + n;
    if (cell && run === 2 * n) return open;
  }
  return -1;
}

const IMG = /\[\[img:([a-z0-9-]{1,40})\]\]/y;

/**
 * Inline Markdown's pieces, in order, in time linear in the text: what
 * `text.matchAll()` gives with /\\([`*_[\]()<>#!|])|(`+)([\s\S]*?[^`])\2(?!`)|\*\*((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^*\\])+)\*\*|__((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^_\\])+)__|\*((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^*\s\\])(?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^*\\])*)\*|(?<![\w])_((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^_\s\\])(?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^_\\])*)_(?![\w])|\[\[img:([a-z0-9-]{1,40})\]\]|\[((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^\]\\])+)\]\(([^)\s]+)\)|(\S+?)\^(\(-?[\w.]+\)|-?\w+(?:\.\d+)?)/g
 * (an escape first: a backslash and an ESCAPABLE character, which is then
 * text, and opens or closes nothing; then code, so nothing inside a code span
 * is read as anything else, its backslashes included; then bold, italic, a
 * picture's marker, links and powers), which backtracks. At each position the
 * alternatives are tried in that order; the first that matches is taken and
 * the next search starts where it ends. A link's address is read as written.
 */
export function inlinePieces(s: string): InlinePiece[] {
  const n = s.length;
  const nextStar = finder(s, (i) => s[i] === "*" && !isEscaped(s, i));
  const nextUnderscore = finder(s, (i) => s[i] === "_" && !isEscaped(s, i));
  const nextClose = finder(s, (i) => s[i] === "]" && !isEscaped(s, i));
  const nextHrefEnd = finder(s, (i) => s[i] === ")" || isSpace(s[i]));
  const nextSpace = finder(s, (i) => isSpace(s[i]));
  const nextCaret = finder(s, (i) => s[i] === "^" && powerEnd(s, i + 1) !== -1);
  const runs = backtickRuns(s);
  // Where a run of backticks opened no code span, no later backtick of the run can: none is tried again.
  let noCodeUntil = -1;
  const out: InlinePiece[] = [];
  let p = 0;
  while (p < n) {
    const c = s[p]!;
    let piece: InlinePiece | null = null;
    if (c === "\\") {
      if (isEscapable(s[p + 1])) piece = { kind: "escape", start: p, end: p + 2 };
    } else if (c === "`") {
      const end = p < noCodeUntil ? -1 : codeEnd(s, runs, p, n, false);
      if (end !== -1) piece = { kind: "code", start: p, end };
      else if (p >= noCodeUntil) for (noCodeUntil = p; s[noCodeUntil] === "`"; ) noCodeUntil++;
    } else if (c === "*") {
      if (s[p + 1] === "*") {
        const close = nextStar(p + 2);
        if (close > p + 2 && s[close + 1] === "*") piece = { kind: "strong", start: p, end: close + 2, inner: s.slice(p + 2, close) };
      } else if (p + 1 < n && !isSpace(s[p + 1])) {
        const close = nextStar(p + 2);
        if (close < n) piece = { kind: "em", start: p, end: close + 1, inner: s.slice(p + 1, close) };
      }
    } else if (c === "_") {
      if (s[p + 1] === "_") {
        const close = nextUnderscore(p + 2);
        if (close > p + 2 && s[close + 1] === "_") piece = { kind: "strong", start: p, end: close + 2, inner: s.slice(p + 2, close) };
      } else if (!isWord(s[p - 1]) && p + 1 < n && !isSpace(s[p + 1])) {
        const close = nextUnderscore(p + 2);
        if (close < n && !isWord(s[close + 1])) piece = { kind: "em", start: p, end: close + 1, inner: s.slice(p + 1, close) };
      }
    } else if (c === "[") {
      IMG.lastIndex = p;
      const img = IMG.exec(s);
      if (img !== null) piece = { kind: "img", start: p, end: p + img[0].length, key: img[1]! };
      else {
        const close = nextClose(p + 1);
        if (close > p + 1 && close < n && s[close + 1] === "(") {
          const end = nextHrefEnd(close + 2);
          if (end > close + 2 && s[end] === ")") piece = { kind: "link", start: p, end: end + 1, label: s.slice(p + 1, close), href: s.slice(close + 2, end) };
        }
      }
    }
    if (piece === null && !isSpace(c)) {
      // A power: the shortest base without a space, then ^ and the power.
      const caret = nextCaret(p + 1);
      if (caret < nextSpace(p)) piece = { kind: "power", start: p, end: powerEnd(s, caret + 1), caret };
    }
    if (piece === null) p++;
    else {
      out.push(piece);
      p = piece.end;
    }
  }
  return out;
}

// End of the reading.

/** The renderer's `SAFE_LINK`: only an http(s) target is drawn as a link; any other shows its label as text. */
export const SAFE_LINK = /^https?:\/\//i;

/**
 * The renderer's `linkHref()`, character for character (content-markdown.test.ts compares them): where a drawn link
 * goes, the address as the URL parser reads it back, or null when the page shows the label alone.
 */
export function linkHref(href: string): string | null {
  if (!SAFE_LINK.test(href)) return null;
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
}

/** For the tests: the cells of a table row, as the renderer reads them. For the public pages (public-markdown.ts): a text's blocks. */
export { blocks, calloutOf, cells };

/** A link as Learn draws it: `[label](href)`, with an http(s) href (the rest show their label as text). */
export interface RenderedLink {
  readonly label: string;
  readonly href: string;
  /** Whether the renderer makes it a link (`linkHref()`); if not, the page shows the label alone. */
  readonly drawn: boolean;
}

/** The links in a piece of inline text, as `inline()` finds them: inside bold and italic too, and in a drawn link's label. */
export function inlineLinks(text: string, out: RenderedLink[] = [], depth = 0): RenderedLink[] {
  // Each level inside leaves out the characters that opened it, so a few levels are all there can be.
  if (depth > 8) return out;
  for (const piece of inlinePieces(text)) {
    if (piece.kind === "strong" || piece.kind === "em") inlineLinks(piece.inner, out, depth + 1);
    else if (piece.kind === "link") {
      const drawn = linkHref(piece.href) !== null;
      out.push({ label: piece.label, href: piece.href, drawn });
      // A link that is not drawn shows its label as it is.
      if (drawn) inlineLinks(piece.label, out, depth + 1);
    }
  }
  return out;
}

/** A quote that opens with a `[!NAME]` no callout has: the page shows it as a quote, the marker as text. */
export interface UnknownCallout {
  readonly line: number;
  readonly name: string;
}

/**
 * What Learn's renderer makes of a learner text: its links, the lines that
 * look like a block's start but show as text, and the quotes whose `[!NAME]`
 * is no callout. Read as the renderer draws it (markdown.tsx `draw`): a
 * quote's lines, as deep as `QUOTE_DEPTH`, are a text of their own, and deeper
 * they are one line of text.
 */
export function renderedMarkdown(md: string): { readonly links: readonly RenderedLink[]; readonly stray: readonly number[]; readonly unknownCallouts: readonly UnknownCallout[] } {
  const links: RenderedLink[] = [];
  const stray: number[] = [];
  const unknownCallouts: UnknownCallout[] = [];
  /** `before`: how many lines of the whole text come before this one. */
  const read = (text: string, depth: number, before: number) => {
    let from = 0;
    for (const block of blocks(text)) {
      if (block.kind === "heading" || block.kind === "paragraph") inlineLinks(block.text, links);
      else if (block.kind === "list") for (const item of block.items) inlineLinks(item, links);
      else if (block.kind === "table") for (const cell of [...block.head, ...block.rows.flat()]) inlineLinks(cell, links);
      else if (block.kind === "stray") stray.push(before + block.line);
      else if (block.kind === "from") from = before + block.line;
      else if (block.kind === "quote" && depth >= QUOTE_DEPTH) inlineLinks(block.text.replace(/\n/g, " "), links);
      else if (block.kind === "quote") {
        const callout = calloutOf(block.text);
        if (callout.kind === null && callout.name !== "") unknownCallouts.push({ line: from, name: callout.name });
        read(callout.body, depth + 1, from - 1);
      }
    }
  };
  read(md, 0, 0);
  return { links, stray, unknownCallouts };
}
