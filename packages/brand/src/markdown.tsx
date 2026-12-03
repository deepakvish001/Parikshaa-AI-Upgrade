import { Fragment, useId, useState, type ReactNode } from "react";

/**
 * Markdown for problem statements, as React elements.
 *
 * A statement is written by an examiner and read by every candidate, so it
 * never becomes HTML: each piece is built as an element, and anything that is
 * not recognised stays text. What is recognised is what problem statements
 * use: paragraphs, headings, lists, code (inline and fenced), bold, italic,
 * links to http(s) addresses, powers — `10^5` and `10^-9` — which every
 * constraint has, and GFM pipe tables, which lessons and editorials have.
 */

type Block =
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

const SAFE_LINK = /^https?:\/\//i;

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

/** Inline Markdown: code first, so nothing inside a code span is read as anything else. */
export function inline(text: string, key = "i"): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(`+)([\s\S]*?[^`])\1(?!`)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|(?<![\w])_([^_\s][^_]*)_(?![\w])|\[([^\]]+)\]\(([^)\s]+)\)|(\S+?)\^(\(-?[\w.]+\)|-?\w+(?:\.\d+)?)/g;
  let last = 0;
  let n = 0;
  for (const match of text.matchAll(pattern)) {
    const at = match.index ?? 0;
    if (at > last) nodes.push(text.slice(last, at));
    const k = `${key}-${n++}`;
    const [, , code, strong1, strong2, em1, em2, label, href, base, power] = match;
    if (code !== undefined) nodes.push(<code key={k}>{powers(code.trim() === "" ? code : code.replace(/^ (.*) $/, "$1"), k)}</code>);
    else if (strong1 !== undefined || strong2 !== undefined) nodes.push(<strong key={k}>{inline(strong1 ?? strong2!, k)}</strong>);
    else if (em1 !== undefined || em2 !== undefined) nodes.push(<em key={k}>{inline(em1 ?? em2!, k)}</em>);
    else if (label !== undefined && href !== undefined) {
      nodes.push(
        SAFE_LINK.test(href) ? (
          <a key={k} href={href} target="_blank" rel="noopener noreferrer">
            {inline(label, k)}
          </a>
        ) : (
          label
        ),
      );
    } else if (base !== undefined && power !== undefined) {
      nodes.push(
        <Fragment key={k}>
          {base}
          <sup>{power.replace(/^\((.*)\)$/, "$1")}</sup>
        </Fragment>,
      );
    }
    last = at + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

/** A code block with a button that copies it, for reading a solution rather than sitting a test. */
function CopyableCode({ text, language, copy }: { readonly text: string; readonly language: string; readonly copy: Copy }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="md-code-wrap">
      <pre className="md-code" data-language={language || undefined}>
        <code>{text}</code>
      </pre>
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
    </div>
  );
}

/**
 * A table in a box of its own that scrolls sideways on a narrow screen, so the
 * page does not; a keyboard reaches the box to scroll it, and it is named by its
 * column headings, in the text's own words, after its number (`n`) where the text
 * has more than one, so two boxes do not share a name. An empty heading is no
 * heading (`td`); where the corner is empty, each row's first cell heads its row.
 */
function Table({ block, k, n }: { readonly block: Extract<Block, { kind: "table" }>; readonly k: string; readonly n: number }) {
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
                  {inline(c, `${k}-h${j}`)}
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
                    {inline(c, `${k}-${r}-${j}`)}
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

/** The words on a code block's copy button; without them, code blocks have none. */
export interface Copy {
  readonly label: string;
  readonly done: string;
}

export function Markdown({ source, className, copy }: { readonly source: string; readonly className?: string; readonly copy?: Copy }) {
  const all = blocks(source);
  const tables = all.filter((b) => b.kind === "table");
  return (
    <div className={className === undefined ? "markdown" : `markdown ${className}`}>
      {all.map((block, i) => {
        const key = `b${i}`;
        switch (block.kind) {
          case "heading": {
            // Inside a question, a statement's own headings sit below the page's.
            const Tag = (["h3", "h4", "h5", "h6"] as const)[block.level - 1]!;
            return <Tag key={key}>{inline(block.text, key)}</Tag>;
          }
          case "code":
            if (copy !== undefined) return <CopyableCode key={key} text={block.text} language={block.language} copy={copy} />;
            return (
              <pre key={key} className="md-code" data-language={block.language || undefined}>
                <code>{block.text}</code>
              </pre>
            );
          case "list": {
            const items = block.items.map((item, j) => <li key={`${key}-${j}`}>{inline(item, `${key}-${j}`)}</li>);
            return block.ordered ? <ol key={key}>{items}</ol> : <ul key={key}>{items}</ul>;
          }
          case "quote":
            return <blockquote key={key}>{inline(block.text, key)}</blockquote>;
          case "rule":
            return <hr key={key} />;
          case "table":
            return <Table key={key} block={block} k={key} n={tables.length > 1 ? tables.indexOf(block) + 1 : 0} />;
          case "paragraph":
            return <p key={key}>{inline(block.text, key)}</p>;
        }
      })}
    </div>
  );
}
