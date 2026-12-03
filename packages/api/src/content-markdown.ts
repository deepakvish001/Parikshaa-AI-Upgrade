/**
 * Learner Markdown as Learn draws it, for the gates that must see what the page
 * shows (L15's links; plan P03, F1-A3). Learn draws every learner text with
 * `@parikshaa/brand/markdown` (packages/brand/src/markdown.tsx), which the API
 * cannot import (it is React, and the brand package is not built). So its two
 * readers are here as well, and `content-markdown.test.ts` holds them to it:
 *
 * - `blocks()` is the renderer's (with its table readers, `cells()` and
 *   `tableAt()`, plan 142s), character for character, but for the lines
 *   marked "gate only" (the test compares the two). Those name a line that
 *   starts like a block but opens none (``` or ~~~ with more than a language
 *   name after it, an indented # heading): the renderer draws it as text
 *   (it once looped on it forever, so the page never drew), and the author
 *   almost always meant a code block or a heading.
 * - `RENDER_INLINE` is the renderer's inline pattern (the test compares the
 *   literals). `inlineLinks()` finds the links that pattern finds, read the way
 *   `inline()` reads them (code first, then bold, italic, links and powers, in
 *   one left-to-right pass; inside bold, italic and a link's label again), but
 *   in linear time: the pattern itself backtracks, so a long run of `[` or of
 *   characters without a space takes it seconds. A fuzz test checks the two
 *   give the same pieces.
 */

type Block =
  | { kind: "stray"; line: number } // gate only
  | { kind: "heading"; level: number; text: string }
  | { kind: "code"; language: string; text: string }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "quote"; text: string }
  | { kind: "rule" }
  | { kind: "table"; head: string[]; cls: string[]; rows: string[][] }
  | { kind: "paragraph"; text: string };

/**
 * A table row's cells. A pipe splits only outside a code span, so `a | b` stays
 * one cell (looser than GFM, which wants `a \| b`); `\|` is a pipe, in code too.
 * Where that gives a row other than `n` cells wide (a lone backtick) and
 * splitting at every pipe, as GFM does, gives `n`, every pipe splits.
 */
function cells(line: string, n = 0, plain = false): string[] {
  const s = line.trim();
  const out: string[] = [];
  let last = 0;
  for (const m of s.matchAll(plain ? /\\\||\|/g : /(`+)(?:.*?[^`])?\1(?!`)|\\\||\|/g)) {
    if (m[0] !== "|") continue;
    out.push(s.slice(last, m.index));
    last = m.index + 1;
  }
  if (last < s.length || out.length === 0) out.push(s.slice(last));
  if (s.startsWith("|")) out.shift();
  if (!plain && n && out.length !== n) {
    const all = cells(line, n, true);
    if (all.length === n) return all;
  }
  return out.map((c) => c.trim().replace(/\\\|/g, "|"));
}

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
  return aligns.length === head.length && aligns.every((a) => /^:?-+:?$/.test(a)) ? { head, aligns } : null;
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
    const fence = /^\s*(```|~~~)\s*([\w+-]*)\s*$/.exec(line);
    if (fence) {
      const body: string[] = [];
      i++;
      while (i < lines.length && !lines[i]!.trim().startsWith(fence[1]!)) body.push(lines[i++]!);
      i++;
      out.push({ kind: "code", language: fence[2] ?? "", text: body.join("\n") });
      continue;
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(line);
    if (heading) {
      out.push({ kind: "heading", level: heading[1]!.length, text: heading[2]!.trim() });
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
      const ordered = /^\s*\d/.test(line);
      const items: string[] = [];
      while (i < lines.length && bullet.test(lines[i]!)) {
        let item = lines[i]!.replace(bullet, "");
        i++;
        // Continuation lines, indented, belong to the item.
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]!) && !bullet.test(lines[i]!)) item += ` ${lines[i++]!.trim()}`;
        items.push(item);
      }
      out.push({ kind: "list", ordered, items });
      continue;
    }
    if (/^\s*>/.test(line)) {
      const quoted: string[] = [];
      while (i < lines.length && /^\s*>/.test(lines[i]!)) quoted.push(lines[i++]!.replace(/^\s*>\s?/, ""));
      out.push({ kind: "quote", text: quoted.join(" ") });
      continue;
    }
    const table = tableAt(lines, i);
    if (table) {
      const rows: string[][] = [];
      for (i += 2; i < lines.length && lines[i]!.includes("|") && !opens(lines[i]!); i++) {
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

/** The renderer's `SAFE_LINK`: only an http(s) target is drawn as a link; any other shows its label as text. */
export const SAFE_LINK = /^https?:\/\//i;

/**
 * The renderer's inline pattern (`inline()` in markdown.tsx), for the tests:
 * `inlinePieces()` finds the same matches without its backtracking.
 */
export const RENDER_INLINE = /(`+)([\s\S]*?[^`])\1(?!`)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|(?<![\w])_([^_\s][^_]*)_(?![\w])|\[([^\]]+)\]\(([^)\s]+)\)|(\S+?)\^(\(-?[\w.]+\)|-?\w+(?:\.\d+)?)/g;

/** One match of the inline pattern: where it is, which alternative, and what `inline()` reads again inside it. */
export type InlinePiece =
  | { readonly kind: "code" | "power"; readonly start: number; readonly end: number }
  | { readonly kind: "strong" | "em"; readonly start: number; readonly end: number; readonly inner: string }
  | { readonly kind: "link"; readonly start: number; readonly end: number; readonly label: string; readonly href: string };

const SPACE = /\s/;
const isSpace = (c: string | undefined) => c !== undefined && SPACE.test(c);
const isWord = (c: string | undefined) => c !== undefined && /[A-Za-z0-9_]/.test(c);
const isDigit = (c: string | undefined) => c !== undefined && c >= "0" && c <= "9";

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

/**
 * The matches `text.matchAll(RENDER_INLINE)` gives, in order, in linear time.
 * At each position the pattern's alternatives are tried in its order; the
 * first that matches is taken and the next search starts where it ends.
 */
export function inlinePieces(s: string): InlinePiece[] {
  const n = s.length;
  const nextStar = finder(s, (i) => s[i] === "*");
  const nextUnderscore = finder(s, (i) => s[i] === "_");
  const nextClose = finder(s, (i) => s[i] === "]");
  const nextHrefEnd = finder(s, (i) => s[i] === ")" || isSpace(s[i]));
  const nextSpace = finder(s, (i) => isSpace(s[i]));
  const nextCaret = finder(s, (i) => s[i] === "^" && powerEnd(s, i + 1) !== -1);
  // The runs of backticks, for code spans: by length, their starts in order.
  const runs = new Map<number, number[]>();
  for (let i = 0; i < n; ) {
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
  const lengths = [...runs.keys()].sort((a, b) => b - a);
  /** The first index of a sorted list whose value passes `test` (false, then true), else its length. */
  const search = (length: number, test: (i: number) => boolean) => {
    let lo = 0;
    let hi = length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (test(mid)) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  };
  /** A code span at `p`: the longest opening (greedy `+`) that has a closing run of the same length after its own run. */
  let noCodeUntil = -1;
  const code = (p: number): number => {
    if (p < noCodeUntil) return -1;
    let runEnd = p;
    while (s[runEnd] === "`") runEnd++;
    const k = runEnd - p;
    // The lengths up to k, longest first: at most k of them, so all the runs cost the text's length.
    for (let l = search(lengths.length, (i) => lengths[i]! <= k); l < lengths.length; l++) {
      const len = lengths[l]!;
      const starts = runs.get(len)!;
      const at = search(starts.length, (i) => starts[i]! >= runEnd + 1);
      if (at < starts.length) return starts[at]! + len;
    }
    // No shorter opening inside this run can close either.
    noCodeUntil = runEnd;
    return -1;
  };

  const out: InlinePiece[] = [];
  let p = 0;
  while (p < n) {
    const c = s[p]!;
    let piece: InlinePiece | null = null;
    if (c === "`") {
      const end = code(p);
      if (end !== -1) piece = { kind: "code", start: p, end };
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
      const close = nextClose(p + 1);
      if (close > p + 1 && close < n && s[close + 1] === "(") {
        const end = nextHrefEnd(close + 2);
        if (end > close + 2 && s[end] === ")") piece = { kind: "link", start: p, end: end + 1, label: s.slice(p + 1, close), href: s.slice(close + 2, end) };
      }
    }
    if (piece === null && !isSpace(c)) {
      // A power: the shortest base without a space, then ^ and the power.
      const caret = nextCaret(p + 1);
      if (caret < nextSpace(p)) piece = { kind: "power", start: p, end: powerEnd(s, caret + 1) };
    }
    if (piece === null) p++;
    else {
      out.push(piece);
      p = piece.end;
    }
  }
  return out;
}

/** A link as Learn draws it: `[label](href)`, with an http(s) href (the rest show their label as text). */
export interface RenderedLink {
  readonly label: string;
  readonly href: string;
  /** Whether the renderer makes it a link (`SAFE_LINK`); if not, the page shows the label alone. */
  readonly drawn: boolean;
}

/** The links in a piece of inline text, as `inline()` finds them: inside bold and italic too, and in a drawn link's label. */
export function inlineLinks(text: string, out: RenderedLink[] = [], depth = 0): RenderedLink[] {
  // Each level inside leaves out the characters that opened it, so a few levels are all there can be.
  if (depth > 8) return out;
  for (const piece of inlinePieces(text)) {
    if (piece.kind === "strong" || piece.kind === "em") inlineLinks(piece.inner, out, depth + 1);
    else if (piece.kind === "link") {
      const drawn = SAFE_LINK.test(piece.href);
      out.push({ label: piece.label, href: piece.href, drawn });
      // A link that is not drawn shows its label as it is.
      if (drawn) inlineLinks(piece.label, out, depth + 1);
    }
  }
  return out;
}

/** What Learn's renderer makes of a learner text: its links, and the lines that look like a block's start but show as text. */
export function renderedMarkdown(md: string): { readonly links: readonly RenderedLink[]; readonly stray: readonly number[] } {
  const links: RenderedLink[] = [];
  const stray: number[] = [];
  for (const block of blocks(md)) {
    if (block.kind === "heading" || block.kind === "quote" || block.kind === "paragraph") inlineLinks(block.text, links);
    else if (block.kind === "list") for (const item of block.items) inlineLinks(item, links);
    else if (block.kind === "table") for (const cell of [...block.head, ...block.rows.flat()]) inlineLinks(cell, links);
    else if (block.kind === "stray") stray.push(block.line);
  }
  return { links, stray };
}
