import { Fragment, useEffect, useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { family, languageName } from "./code-languages.ts";
import type { KnownCode } from "./code-view.tsx";

/**
 * Markdown for problem statements, lessons and editorials, as React elements.
 *
 * A text is written by an author and read by every learner, so it never
 * becomes HTML: each piece is built as an element, and anything that is not
 * recognised stays text. What is recognised: paragraphs, headings, lists, code
 * (inline and fenced), bold, italic, links to http(s) addresses, powers —
 * `10^5` and `10^-9` — which every constraint has, GFM pipe tables, and the
 * rich blocks of the content format (STAGING-FINISH §3): callouts
 * (`> [!NOTE]`, `[!TIP]`, `[!INTERVIEW]`, `[!WARNING]`, `[!SUMMARY]`, and an
 * old `> **Note:**`), `> [!STEPS]` cards, adjacent fenced blocks in different
 * languages as code tabs (numbered and toned; a lone block too where the page
 * asks, `codeLines`; toned by the code view, a chunk of its own: `loadCodeView`),
 * and the `[[visual:id]]` and `[[img:key]]` markers, which the page draws
 * through `embeds` (without them, they stay text). Beside each fenced block a
 * page may put something of its own for that code (`codeAction`: a lesson's
 * Run), next to the copy button. Outside code, a backslash
 * before one of `` ` * _ [ ] ( ) < > # ! | `` makes it plain text (`ESCAPABLE`):
 * how an alt spliced in for a marker (`withMarkerAlt`, plan D8) stays text.
 *
 * Every reader here takes time in proportion to its text: no pattern that can
 * backtrack over a long line (a run of 8,000 backticks once took over a minute).
 */

// The reading: how a text is cut into blocks and inline pieces. packages/api/src/content-markdown.ts holds a copy for the
// content gates, character for character but for its lines marked "gate only"; content-markdown.test.ts compares the two.

type Block =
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

/** Text as it reads once each escape (`\*`, `\_`, `\(` …) is the character it escapes: what a power's base and a label shown as text hold. */
const unescaped = (text: string) => text.replace(/\\([`*_[\]()<>#!|])/g, "$1");

const SAFE_LINK = /^https?:\/\//i;

/**
 * Where a link written `[label](href)` goes, or null when it is drawn as its
 * label alone. Only an absolute http(s) address (`SAFE_LINK`), and the href
 * given to the page is the address as the browser's URL parser reads it back
 * (`URL.href`), its scheme checked on what was parsed: never the author's text
 * itself, so a text can not make a `javascript:`, `data:` or other link, nor
 * put a raw `"`, `<`, `>` or space in the attribute (the parser percent-encodes
 * them). An address the parser refuses (`https://`, `https://[x`) is no link.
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

/**
 * Inside code, only a number to a numeric power is read — `10^4`, `2^31`,
 * `10^-9` — because that is how every constraint is written, and nothing else
 * in a code span is touched.
 */
function powers(code: string, key: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const match of code.matchAll(/(\d)\^(-?\d+)/g)) {
    const at = (match.index ?? 0) + 1;
    parts.push(code.slice(last, at));
    parts.push(<sup key={`${key}-p${n++}`}>{match[2]}</sup>);
    last = at + 1 + match[2]!.length;
  }
  parts.push(code.slice(last));
  return parts;
}

/** Pictures and dry runs, drawn by the page that has them (Learn's visuals); without one, a marker stays text. */
export interface Embeds {
  /** `[[img:key]]`: alone in its paragraph (`inline` false) a figure, inside text a small picture. */
  readonly media?: (key: string, inline: boolean) => ReactNode;
  /** `[[visual:id]]`, alone in its paragraph: a dry run. */
  readonly visual?: (id: string) => ReactNode;
  /** A link of a text other learners wrote (`userText`): the page says where it goes. Without one, an author's link. */
  readonly link?: (href: string, label: ReactNode) => ReactNode;
}

/**
 * A link in what a learner wrote: its host after its words, so a label cannot pass for another address, and nothing
 * for a search engine to follow.
 */
const userLink = (href: string, label: ReactNode): ReactNode => (
  <a href={href} target="_blank" rel="nofollow ugc noopener noreferrer">
    {label} <span className="md-host">({new URL(href).host})</span>
  </a>
);

/** Inline Markdown: code first, so nothing inside a code span is read as anything else. */
export function inline(text: string, key = "i", embeds?: Embeds | undefined): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let n = 0;
  for (const piece of inlinePieces(text)) {
    if (piece.start > last) nodes.push(text.slice(last, piece.start));
    const k = `${key}-${n++}`;
    if (piece.kind === "escape") nodes.push(text[piece.start + 1]!);
    else if (piece.kind === "code") {
      // The closing run of backticks is as long as the opening one: the code is what lies between them.
      let close = piece.end;
      while (text[close - 1] === "`") close--;
      const code = text.slice(piece.start + (piece.end - close), close);
      nodes.push(<code key={k}>{powers(code.trim() === "" ? code : code.replace(/^ (.*) $/, "$1"), k)}</code>);
    } else if (piece.kind === "strong" || piece.kind === "em") {
      const Tag = piece.kind;
      nodes.push(<Tag key={k}>{inline(piece.inner, k, embeds)}</Tag>);
    } else if (piece.kind === "link") {
      const href = linkHref(piece.href);
      nodes.push(
        href === null ? (
          unescaped(piece.label)
        ) : embeds?.link !== undefined ? (
          <Fragment key={k}>{embeds.link(href, inline(piece.label, k, embeds))}</Fragment>
        ) : (
          <a key={k} href={href} target="_blank" rel="noopener noreferrer">
            {inline(piece.label, k, embeds)}
          </a>
        ),
      );
    } else if (piece.kind === "power") {
      nodes.push(
        <Fragment key={k}>
          {unescaped(text.slice(piece.start, piece.caret))}
          <sup>{text.slice(piece.caret + 1, piece.end).replace(/^\((.*)\)$/, "$1")}</sup>
        </Fragment>,
      );
    } else if (piece.kind === "img") nodes.push(embeds?.media === undefined ? text.slice(piece.start, piece.end) : <Fragment key={k}>{embeds.media(piece.key, true)}</Fragment>);
    last = piece.end;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

/** The words on a code block's copy button; without them, code blocks have none. */
export interface Copy {
  readonly label: string;
  readonly done: string;
}

/** The page's words in its rich blocks: each callout's title and the name of a set of code tabs. English unless given. */
export interface MarkdownWords {
  readonly note: string;
  readonly tip: string;
  readonly interview: string;
  readonly warning: string;
  readonly summary: string;
  readonly code: string;
}

const WORDS: MarkdownWords = { note: "Note", tip: "Tip", interview: "Interview angle", warning: "Where people slip", summary: "Cheat sheet", code: "Code" };

function CopyButton({ text, copy }: { readonly text: string; readonly copy: Copy }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="md-copy quiet"
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
      }}
    >
      {copied ? copy.done : copy.label}
    </button>
  );
}

type CodeView = typeof import("./code-view.tsx");
let codeView: CodeView | undefined;
let codeLoading: Promise<CodeView> | undefined;

/**
 * Loads the code view: numbered, toned code, with the highlighter, in a chunk
 * of their own, so a page whose texts have no such code (a statement, an exam,
 * the console's lists) does not carry it in its entry (PLAN D10, D13). Markdown
 * loads it where it first draws such code, and until it is here draws the same
 * lines and tabs without their colours; a page that will draw it (a lesson, an
 * editorial) can call this early. A load that fails is tried again on the next
 * call; meanwhile the code has no colours, every language of it readable.
 */
export function loadCodeView(): Promise<void> {
  codeLoading ??= import("./code-view.tsx").then(
    (view) => (codeView = view),
    (error: unknown) => {
      codeLoading = undefined;
      throw error;
    },
  );
  return codeLoading.then(() => undefined);
}

/** The code view where it is here; else undefined, and the component is drawn again when it comes. */
function useCodeView(): CodeView | undefined {
  const [, setHere] = useState(codeView !== undefined);
  useEffect(() => {
    if (codeView !== undefined) {
      setHere(true);
      return;
    }
    let live = true;
    loadCodeView().then(
      () => live && setHere(true),
      () => undefined,
    );
    return () => {
      live = false;
    };
  }, []);
  return codeView;
}

type Code = Extract<Block, { kind: "code" }>;

/**
 * A fenced block: its language as written (`cpp`, `c++`, `py`, `text`, or none), and its code; for `codeAction`, the
 * input its program reads too, where the text gives it just after the block (`inputAfter`, as a lesson does).
 */
export interface CodeText {
  readonly language: string;
  readonly text: string;
  readonly input?: string | undefined;
}

/**
 * What a page puts beside a fenced block for its code, next to the copy button
 * (STAGING-FINISH 3D: a lesson's Run); null (or nothing) where it puts nothing,
 * and the block is drawn as it is without one. In a set of code tabs it is
 * asked for the chosen tab's code.
 */
export type CodeAction = (code: CodeText) => ReactNode;

/** What the page puts beside this code (`codeAction`), or null where it puts nothing. */
function acted(codeAction: CodeAction | undefined, { language, text, input }: CodeText): ReactNode {
  const action = codeAction?.(input === undefined ? { language, text } : { language, text, input });
  return action === undefined || action === null || typeof action === "boolean" ? null : action;
}

const INPUT_LABEL = "Input:";

/**
 * The input a block's program reads, where the text gives it as a lesson does (content-publish.ts `lessonBody`, after
 * the code and its caption, before its output): from the block at `at` (just after the code), past at most one
 * paragraph (the caption), a paragraph that says "Input:" and then a block of text (`text`, or no language). A page's
 * `codeAction` starts a run from it (a lesson's Run); undefined where the text gives none.
 */
function inputAfter(list: readonly Block[], at: number): string | undefined {
  const label = (b: Block | undefined) => b?.kind === "paragraph" && b.text.trim() === INPUT_LABEL;
  const from = list[at]?.kind === "paragraph" && !label(list[at]) ? at + 1 : at;
  const given = list[from + 1];
  return label(list[from]) && given?.kind === "code" && /^(text)?$/i.test(given.language) ? given.text : undefined;
}

/** A block with the input the text gives for it (`inputAfter`), where it gives one and the page acts on code. */
const withInput = (code: CodeText, list: readonly Block[], after: number, r: Reading): CodeText => {
  const input = r.codeAction === undefined ? undefined : inputAfter(list, after);
  return input === undefined ? code : { language: code.language, text: code.text, input };
};

/** What the code view takes: a block whose language the highlighter knows, with that language's family and name; else null. */
function known({ language, text }: CodeText): KnownCode | null {
  const kind = family(language);
  return kind === null ? null : { language, family: kind, name: languageName(language), text };
}

/** Code as it is. */
function PlainCode({ text, language }: CodeText) {
  return (
    <pre className="md-code" data-language={language || undefined}>
      <code>{text}</code>
    </pre>
  );
}

/** Numbered and toned code (the code view's); until the code view is here, the same numbered lines without their tones, so nothing moves when it comes. */
function NumberedCode({ code }: { readonly code: KnownCode }) {
  const view = useCodeView();
  if (view !== undefined) return <view.NumberedCode code={code} />;
  return (
    <pre className="md-code md-lines" data-language={code.language} tabIndex={0}>
      <code>
        {code.text.split("\n").map((line, i) => (
          <Fragment key={i}>
            {i > 0 ? "\n" : null}
            <span className="md-ln">{line}</span>
          </Fragment>
        ))}
      </code>
    </pre>
  );
}

/** Code; with `lines`, in a language the highlighter knows, numbered and toned. */
function CodeBlock({ text, language, lines }: CodeText & { readonly lines: boolean }) {
  const code = lines ? known({ text, language }) : null;
  return code === null ? <PlainCode text={text} language={language} /> : <NumberedCode code={code} />;
}

/**
 * A code block with buttons beside it: one that copies it, for reading a
 * solution rather than sitting a test, in its corner; with the page's own for
 * this code (`action`, a lesson's Run), the two in a bar over it, as code tabs
 * have, after the code's language: on a phone the corner holds one button and
 * no more without hiding the code's first line.
 */
function CopyableCode({ text, language, lines, copy, action = null }: CodeText & { readonly lines: boolean; readonly copy?: Copy | undefined; readonly action?: ReactNode }) {
  if (action === null) {
    return (
      <div className="md-code-wrap">
        <CodeBlock text={text} language={language} lines={lines} />
        {copy === undefined ? null : <CopyButton text={text} copy={copy} />}
      </div>
    );
  }
  return (
    <div className="md-tabs md-code-box">
      <div className="md-tabs-bar">
        <span className="md-code-name">{languageName(language)}</span>
        {action}
        {copy === undefined ? null : <CopyButton text={text} copy={copy} />}
      </div>
      <CodeBlock text={text} language={language} lines={lines} />
    </div>
  );
}

/** A block alone: with its buttons where the page gives any (`copy`, `codeAction`), else as it is. */
function LoneCode({ code, lines, copy, codeAction }: { readonly code: CodeText; readonly lines: boolean; readonly copy?: Copy | undefined; readonly codeAction?: CodeAction | undefined }) {
  const action = acted(codeAction, code);
  return copy === undefined && action === null ? <CodeBlock text={code.text} language={code.language} lines={lines} /> : <CopyableCode text={code.text} language={code.language} lines={lines} copy={copy} action={action} />;
}

/**
 * The same code in several languages, one tab each: the arrow keys move
 * between the tabs (Home and End to the ends) and only the chosen one is in
 * the Tab order, as in the WAI-ARIA tabs pattern. The copy button, for the
 * chosen language's code, and what the page puts just before it for that code
 * (`codeAction`, a lesson's Run) sit in the bar beside the tab list, never in
 * it: a tab list holds tabs only. With an action, the two are a group
 * (`md-tabs-acts`), so that where the bar is too narrow for the tabs and both,
 * the page can put the two under the tabs together.
 *
 * What is kept is the chosen language, not its place: drawn again with other
 * code (another approach's), the tabs keep it where that code has it, and
 * start at the first tab where it does not.
 *
 * Here and not in the code view's chunk: tabs that came with it folded a stack
 * of blocks into one, and all that stands below jumped up the page.
 */
function CodeTabs({ code, copy, label, codeAction }: { readonly code: readonly KnownCode[]; readonly copy?: Copy | undefined; readonly label: string; readonly codeAction?: CodeAction | undefined }) {
  const id = useId();
  const [chosen, choose] = useState("");
  const on = Math.max(0, code.findIndex((c) => c.language.toLowerCase() === chosen));
  const shown = code[on]!;
  const action = acted(codeAction, shown);
  const copier = copy === undefined ? null : <CopyButton text={shown.text} copy={copy} />;
  const move = (event: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const to = { ArrowRight: (i + 1) % code.length, ArrowLeft: (i - 1 + code.length) % code.length, Home: 0, End: code.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    choose(code[to]!.language.toLowerCase());
    (event.currentTarget.parentElement?.children[to] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="md-tabs">
      <div className="md-tabs-bar">
        <div className="md-tablist" role="tablist" aria-label={label}>
          {code.map((c, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              id={`${id}t${i}`}
              aria-selected={i === on}
              aria-controls={`${id}p${i}`}
              tabIndex={i === on ? 0 : -1}
              className="md-tab quiet"
              onClick={() => choose(c.language.toLowerCase())}
              onKeyDown={(event) => move(event, i)}
            >
              {c.name}
            </button>
          ))}
        </div>
        {action === null ? (
          copier
        ) : (
          <span className="md-tabs-acts">
            {action}
            {copier}
          </span>
        )}
      </div>
      {code.map((c, i) => (
        <div key={i} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={i !== on}>
          <NumberedCode code={c} />
        </div>
      ))}
    </div>
  );
}

/**
 * How a run of fenced blocks one after another, each in a language the
 * highlighter knows, is drawn: in sets of code tabs, the languages of a set all
 * different (a set of one is a block alone). The run's largest such set is
 * kept whole (the first, where two are as large), and the blocks around it make
 * sets that grow away from it: so a writer's own block just before or after a
 * full set (an editorial's Java, then the reference code in five languages)
 * stands alone, rather than taking one of the set's tabs. Linear in the run.
 */
function codeSets<T extends CodeText>(run: readonly T[]): T[][] {
  const lang = (k: number) => run[k]!.language.toLowerCase();
  // The largest window of different languages, by two pointers; `last` holds each language's last place.
  let from = 0;
  let to = 1;
  const last = new Map<string, number>();
  for (let lo = 0, hi = 0; hi < run.length; hi++) {
    const seen = last.get(lang(hi));
    if (seen !== undefined && seen >= lo) lo = seen + 1;
    last.set(lang(hi), hi);
    if (hi + 1 - lo > to - from) [from, to] = [lo, hi + 1];
  }
  const before: T[][] = [];
  for (let end = from; end > 0; ) {
    let start = end - 1;
    const names = new Set([lang(start)]);
    while (start > 0 && !names.has(lang(start - 1))) names.add(lang(--start));
    before.push(run.slice(start, end));
    end = start;
  }
  const sets = [...before.reverse(), run.slice(from, to)];
  for (let start = to; start < run.length; ) {
    let end = start + 1;
    const names = new Set([lang(start)]);
    while (end < run.length && !names.has(lang(end))) names.add(lang(end++));
    sets.push(run.slice(start, end));
    start = end;
  }
  return sets;
}

/**
 * A table in a box of its own that scrolls sideways on a narrow screen, so the
 * page does not; a keyboard reaches the box to scroll it, and it is named by its
 * column headings, in the text's own words, after its number (`n`) where the text
 * has more than one, so two boxes do not share a name. An empty heading is no
 * heading (`td`); where the corner is empty, each row's first cell heads its row.
 */
function Table({ block, k, n, embeds }: { readonly block: Extract<Block, { kind: "table" }>; readonly k: string; readonly n: number; readonly embeds?: Embeds | undefined }) {
  const id = useId();
  const cell = (j: number) => block.cls[j] || undefined;
  const corner = block.head[0] === "";
  return (
    <div className="md-table" role="region" aria-labelledby={n ? `${id}n ${id}` : id} tabIndex={0}>
      {n ? (
        <span id={`${id}n`} hidden>
          {n}
        </span>
      ) : null}
      <table>
        <thead id={id}>
          <tr>
            {block.head.map((c, j) => {
              const Cell = c ? "th" : "td";
              return (
                <Cell key={j} scope={c ? "col" : undefined} className={cell(j)}>
                  {inline(c, `${k}-h${j}`, embeds)}
                </Cell>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, r) => (
            <tr key={r}>
              {row.map((c, j) => {
                const Cell = corner && !j ? "th" : "td";
                return (
                  <Cell key={j} scope={corner && !j ? "row" : undefined} className={cell(j)}>
                    {inline(c, `${k}-${r}-${j}`, embeds)}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A `> [!STEPS]` list item, `**Title**: text`, as a card: its number, its title, its text. */
function Step({ item, n, k, embeds }: { readonly item: string; readonly n: number; readonly k: string; readonly embeds?: Embeds | undefined }) {
  const title = /^\*\*([^*]+)\*\*[ \t]*:?[ \t]*/.exec(item);
  return (
    <li>
      <span className="md-step-n">{n}</span>
      <span className="md-step">
        {title === null ? null : <b>{inline(title[1]!.replace(/:\s*$/, ""), `${k}t`, embeds)}</b>}
        <span>{inline(title === null ? item : item.slice(title[0].length), k, embeds)}</span>
      </span>
    </li>
  );
}

interface Reading {
  readonly copy?: Copy | undefined;
  readonly codeAction?: CodeAction | undefined;
  readonly codeLines: boolean;
  readonly headingBase: number;
  readonly userText: boolean;
  readonly embeds?: Embeds | undefined;
  readonly words: MarkdownWords;
  /** How many tables the text has, quotes' too, and the number of the next one drawn. */
  readonly tables: number;
  next: number;
}

/** The tables in a text, in its quotes too (as deep as quotes are read). */
function countTables(list: readonly Block[], depth: number): number {
  return list.reduce((sum, b) => sum + (b.kind === "table" ? 1 : b.kind === "quote" && depth < QUOTE_DEPTH ? countTables(blocks(calloutOf(b.text).body), depth + 1) : 0), 0);
}

const MARKER = /^\[\[(?:img:([a-z0-9-]{1,40})|visual:([a-z0-9-]{1,80}))\]\]$/;

/** A text's blocks as elements; `steps` draws its numbered lists as cards. */
function draw(list: readonly Block[], r: Reading, depth: number, prefix: string, steps = false): ReactNode[] {
  const out: ReactNode[] = [];
  for (let i = 0; i < list.length; i++) {
    const block = list[i]!;
    const key = `${prefix}${i}`;
    switch (block.kind) {
      case "heading": {
        if (r.userText) {
          out.push(
            <p key={key}>
              <strong>{inline(block.text, key, r.embeds)}</strong>
            </p>,
          );
          break;
        }
        // `#` is the `headingBase` level and each `#` more one below it: inside a question, a statement's headings sit below the page's.
        const Tag = `h${Math.min(6, Math.max(1, r.headingBase + block.level - 1))}` as "h1";
        out.push(<Tag key={key}>{inline(block.text, key, r.embeds)}</Tag>);
        break;
      }
      case "code": {
        // Code that follows code with only blank lines between, each block in a language the highlighter knows: sets of tabs.
        const run: KnownCode[] = [];
        for (let k = i; list[k]?.kind === "code"; k++) {
          const code = known(list[k] as Code);
          if (code === null) break;
          run.push(code);
        }
        if (run.length < 2) {
          out.push(<LoneCode key={key} code={withInput(block, list, i + 1, r)} lines={r.codeLines} copy={r.copy} codeAction={r.codeAction} />);
          break;
        }
        // The block after the run: a block alone at the run's end is the one the text may give the input of.
        const after = i + run.length;
        let at = i;
        for (const set of codeSets(run)) {
          // A set's key is its first block's place, as a block's is.
          const k = `${prefix}${at}`;
          const first = set[0]!;
          if (set.length > 1) out.push(<CodeTabs key={k} code={set} copy={r.copy} label={r.words.code} codeAction={r.codeAction} />);
          else out.push(<LoneCode key={k} code={at + 1 === after ? withInput(first, list, after, r) : first} lines={r.codeLines} copy={r.copy} codeAction={r.codeAction} />);
          at += set.length;
        }
        i += run.length - 1;
        break;
      }
      case "list": {
        const items = block.items.map((item, j) => (steps && block.ordered ? <Step key={j} item={item} n={block.from + j} k={`${key}-${j}`} embeds={r.embeds} /> : <li key={j}>{inline(item, `${key}-${j}`, r.embeds)}</li>));
        const from = block.from === 1 ? {} : { start: block.from };
        out.push(
          !block.ordered ? <ul key={key}>{items}</ul>
          : steps ? <ol key={key} className="md-steps" role="list" {...from}>{items}</ol>
          : <ol key={key} {...from}>{items}</ol>,
        );
        break;
      }
      case "quote": {
        if (depth >= QUOTE_DEPTH) {
          out.push(<blockquote key={key}>{inline(block.text.replace(/\n/g, " "), key, r.embeds)}</blockquote>);
          break;
        }
        const callout = r.userText ? { kind: null, body: block.text } : calloutOf(block.text);
        const inner = draw(blocks(callout.body), r, depth + 1, `${key}-`, callout.kind === "steps");
        if (callout.kind === null) out.push(<blockquote key={key}>{inner}</blockquote>);
        else if (callout.kind === "steps") out.push(<Fragment key={key}>{inner}</Fragment>);
        else {
          out.push(
            <div key={key} className={`md-callout md-${callout.kind}`} role="note">
              <p className="md-callout-title">{r.words[callout.kind]}</p>
              {inner}
            </div>,
          );
        }
        break;
      }
      case "rule":
        out.push(<hr key={key} />);
        break;
      case "table":
        out.push(<Table key={key} block={block} k={key} n={r.tables > 1 ? ++r.next : 0} embeds={r.embeds} />);
        break;
      case "paragraph": {
        // A marker alone in its paragraph is the page's to draw, where the page draws it.
        const [, img, visual] = MARKER.exec(block.text) ?? [];
        if (img !== undefined && r.embeds?.media !== undefined) out.push(<Fragment key={key}>{r.embeds.media(img, false)}</Fragment>);
        else if (visual !== undefined && r.embeds?.visual !== undefined) out.push(<Fragment key={key}>{r.embeds.visual(visual)}</Fragment>);
        else out.push(<p key={key}>{inline(block.text, key, r.embeds)}</p>);
        break;
      }
    }
  }
  return out;
}

export interface MarkdownProps {
  readonly source: string;
  readonly className?: string;
  readonly copy?: Copy;
  /**
   * The HTML level of a `#` heading; `##` is one below it, and so on, to h6.
   * 3 by default: a statement's headings sit below its page's. A lesson's page
   * gives 1, so the lesson's `##` sections are h2.
   */
  readonly headingBase?: number;
  /**
   * Number and tone a lone code block too, where its language is one the
   * highlighter knows (a lesson's or an editorial's page). Code tabs always
   * are; without this, a lone block is drawn as it is (a statement, a chat).
   */
  readonly codeLines?: boolean;
  readonly embeds?: Embeds;
  /**
   * What the page puts beside each fenced block for its code, next to the copy
   * button (a lesson's Run), told the input the text gives for it where it gives
   * one (`CodeText.input`); a block it gives nothing for is drawn as without.
   */
  readonly codeAction?: CodeAction | undefined;
  readonly words?: Partial<MarkdownWords>;
  /**
   * A text other learners wrote (a discussion post), not the site's: a heading is a bold line and a callout a plain
   * quote, so it does not look like the page's own, and a link shows its host.
   */
  readonly userText?: boolean;
}

export function Markdown({ source, className, copy, headingBase = 3, codeLines = false, embeds, codeAction, words, userText = false }: MarkdownProps) {
  const all = blocks(source);
  const reading: Reading = { copy, codeAction, codeLines, headingBase, userText, embeds: userText ? { ...embeds, link: userLink } : embeds, words: { ...WORDS, ...words }, tables: countTables(all, 0), next: 0 };
  return <div className={className === undefined ? "markdown" : `markdown ${className}`}>{draw(all, reading, 0, "b")}</div>;
}
