import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { cells, inlineLinks, inlinePieces, linkHref, renderedMarkdown, SAFE_LINK, type InlinePiece, type RenderedLink } from "./content-markdown.js";

/**
 * The gate's reading of learner Markdown is Learn's renderer's
 * (packages/brand/src/markdown.tsx; plan P03, F1-A3): the same blocks, the
 * same inline pieces (in linear time, as the pattern below finds them), and
 * so the same links, in callouts too.
 */

const RENDERER = readFileSync(fileURLToPath(new URL("../../brand/src/markdown.tsx", import.meta.url)), "utf8");
const MINE = readFileSync(fileURLToPath(new URL("./content-markdown.ts", import.meta.url)), "utf8");

/** A piece of source from `from` to the end of the function that follows it. */
function sourceOf(text: string, from: string, to: string): string {
  const start = text.indexOf(from);
  expect(start, from).toBeGreaterThanOrEqual(0);
  const end = text.indexOf(to, start);
  expect(end, to).toBeGreaterThan(start);
  return text.slice(start, end + to.length);
}

/**
 * The renderer's inline reading as one pattern (the one in `inlinePieces`'s
 * comment): an escape, code, bold, italic, a picture's marker, a link, a
 * power. It backtracks, so it is the reference here, not the reader.
 */
const INLINE = /\\([`*_[\]()<>#!|])|(`+)([\s\S]*?[^`])\2(?!`)|\*\*((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^*\\])+)\*\*|__((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^_\\])+)__|\*((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^*\s\\])(?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^*\\])*)\*|(?<![\w])_((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^_\s\\])(?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^_\\])*)_(?![\w])|\[\[img:([a-z0-9-]{1,40})\]\]|\[((?:\\(?:[`*_[\]()<>#!|]|(?![`*_[\]()<>#!|]))|[^\]\\])+)\]\(([^)\s]+)\)|(\S+?)\^(\(-?[\w.]+\)|-?\w+(?:\.\d+)?)/g;

/** A table row's cells as the renderer read them with patterns (plan 142s), until 0D measured a row of backticks taking minutes. */
function regexCells(line: string, n = 0, plain = false): string[] {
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
    const all = regexCells(line, n, true);
    if (all.length === n) return all;
  }
  return out.map((c) => c.trim().replace(/\\\|/g, "|"));
}

/** The pieces `matchAll` gives with the pattern: what `inlinePieces` must give. */
function regexPieces(s: string): InlinePiece[] {
  return [...s.matchAll(INLINE)].map((m): InlinePiece => {
    const start = m.index ?? 0;
    const end = start + m[0].length;
    const [, escaped, , code, strong1, strong2, em1, em2, key, label, href, base] = m;
    if (escaped !== undefined) return { kind: "escape", start, end };
    if (code !== undefined) return { kind: "code", start, end };
    if (strong1 !== undefined || strong2 !== undefined) return { kind: "strong", start, end, inner: (strong1 ?? strong2)! };
    if (em1 !== undefined || em2 !== undefined) return { kind: "em", start, end, inner: (em1 ?? em2)! };
    if (key !== undefined) return { kind: "img", start, end, key };
    if (label !== undefined && href !== undefined) return { kind: "link", start, end, label, href };
    return { kind: "power", start, end, caret: start + base!.length };
  });
}

/** The renderer's `inline()`, reduced to its links: bold and italic read again inside, a drawn link's label too. */
function regexLinks(s: string, out: RenderedLink[] = []): RenderedLink[] {
  for (const p of regexPieces(s)) {
    if (p.kind === "strong" || p.kind === "em") regexLinks(p.inner, out);
    else if (p.kind === "link") {
      const drawn = linkHref(p.href) !== null;
      out.push({ label: p.label, href: p.href, drawn });
      if (drawn) regexLinks(p.label, out);
    }
  }
  return out;
}

/** A small seeded generator, so a failure can be run again. */
function random(seed: number) {
  let x = seed >>> 0;
  return () => {
    x ^= x << 13;
    x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    return x / 2 ** 32;
  };
}

describe("the renderer's reading, kept in step", () => {
  it("reads as the renderer does, line for line, but for the gate's own lines", () => {
    const theirs = sourceOf(RENDERER, "type Block =", "// End of the reading.");
    const ours = sourceOf(MINE, "type Block =", "// End of the reading.")
      .split("\n")
      .filter((line) => !line.includes("// gate only"))
      .join("\n");
    expect(ours, "the reading in packages/brand/src/markdown.tsx changed: copy it into content-markdown.ts").toBe(theirs);
    // The pattern the reading follows is the one this test checks it against.
    expect(theirs).toContain(INLINE.toString().replace(/g$/, ""));
  });

  it("uses the renderer's rule for which links it draws, and its inline() reads the pieces as inlineLinks() does", () => {
    expect(RENDERER).toContain(`const SAFE_LINK = ${SAFE_LINK.toString()};`);
    expect(sourceOf(MINE, "export function linkHref(", "\n}\n"), "linkHref() in packages/brand/src/markdown.tsx changed: copy it into content-markdown.ts").toBe(
      sourceOf(RENDERER, "export function linkHref(", "\n}\n"),
    );
    // inline() itself: what it reads again inside a piece. If it changes, inlineLinks() must change with it.
    const inline = sourceOf(RENDERER, "export function inline(", "\n}\n");
    expect(createHash("sha256").update(inline).digest("hex"), "inline() in packages/brand/src/markdown.tsx changed: make inlineLinks() read the same, then update this hash").toBe("b49b7b720e758534a4faa26ea903fccad827c8aeb5f5a725fada981f94557b77");
  });

  it("finds the pieces the pattern finds, on random text made of the characters that matter", () => {
    const alphabet = ["`", "``", "*", "**", "_", "__", "[", "]", "(", ")", "^", "-", ".", " ", "a", "b", "1", "2", "x_y", "https://h.io/p", "\n", "\t", "(-1.5)", "[[img:", "]]", "pic-1", "[[img:a]]", "\u2028", "\\", "\\*", "\\_", "\\`", "\\[", "\\]", "\\(", "\\|"];
    const next = random(20261201);
    for (let n = 0; n < 30_000; n++) {
      const parts = Math.floor(next() * 24);
      let s = "";
      for (let i = 0; i < parts; i++) s += alphabet[Math.floor(next() * alphabet.length)];
      expect(inlinePieces(s), JSON.stringify(s)).toEqual(regexPieces(s));
      expect(inlineLinks(s), JSON.stringify(s)).toEqual(regexLinks(s));
    }
  });

  it("reads real learner text the same way", () => {
    for (const s of [
      "Read [the docs](https://en.cppreference.com/w/cpp/algorithm/sort) and keep `n <= 10^5`.",
      "**Note: [x](https://example.org/a)** and _see [y](https://docs.python.org/3/)_ and 2^31 - 1",
      "`a[i](j)` is code, [label `with` code](https://example.org/z), ``` `` ``` and a lambda `[](int x)(y)`.",
      "Padho [ye`dekho](https://example.org/x) aur `n` likho.",
      "x^(-1.5) and a[x](https://example.org/p)^2 and [[visual:walk]] and [[code-tabs]]",
      "A picture [[img:fork-table]] in text, [[img:Bad_Key]] that is none, and [[img:a]](https://example.org/q) then x[[img:b]]^2.",
      // Escapes (withMarkerAlt's alts, plan D8) open and close nothing; a backslash before anything else is itself.
      "\\[not a link\\](https://example.org/n) but [a \\] in a label](https://example.org/l), *a \\* b*, _x\\_y_, `code \\` and O\\(n^2\\)",
      'Escape sequences: \\n, \\t, \\" and \\\\ stay; **Shift + \\** is no bold now; C:\\\\[x\\] and \\\\`a`.',
    ]) {
      expect(inlinePieces(s), s).toEqual(regexPieces(s));
      expect(inlineLinks(s), s).toEqual(regexLinks(s));
    }
  });

  it("splits a table row's cells as the patterns did, on random rows made of the characters that matter", () => {
    const alphabet = ["`", "``", "```", "|", "\\|", "\\", " ", "a", "b", "\u2028", "\u2029", "x y"];
    const next = random(20261204);
    for (let k = 0; k < 30_000; k++) {
      let row = "";
      for (let i = Math.floor(next() * 20); i > 0; i--) row += alphabet[Math.floor(next() * alphabet.length)];
      const n = Math.floor(next() * 4);
      expect(cells(row, n), JSON.stringify([row, n])).toEqual(regexCells(row, n));
    }
  });

  it("takes linear time where the pattern backtracks", () => {
    // 0D measured 8,000 backticks before 8,000 letters at 73 s in the renderer's inline pattern: a run that closes nowhere.
    const ticks = "`".repeat(8000) + "a".repeat(8000);
    for (const s of [
      "[".repeat(200_000),
      "[a](".repeat(50_000),
      "a".repeat(200_000),
      "`".repeat(1000) + " a".repeat(50_000),
      "**a ".repeat(50_000),
      "_a ".repeat(60_000),
      "^(".repeat(60_000),
      `| a |\n${"-".repeat(100_000)}x`,
      ticks,
      "`a".repeat(100_000),
      "``a`".repeat(50_000),
      `| ${ticks} | b |\n|---|---|\n| ${ticks} | ${"`|".repeat(20_000)} |`,
      "[[img:".repeat(40_000),
      "\\".repeat(200_000),
      "\\*".repeat(100_000),
      `*${"a\\*".repeat(60_000)}`,
      `**${"\\*".repeat(60_000)}`,
      `_${"\\_ ".repeat(60_000)}`,
      `[${"\\]".repeat(60_000)}`,
      `${"> ".repeat(100_000)}[a](https://example.org/deep)`,
      "> a\n".repeat(100_000),
    ]) {
      const started = performance.now();
      renderedMarkdown(s);
      expect(performance.now() - started, s.slice(0, 8)).toBeLessThan(1000);
    }
  });
});

describe("what Learn shows", () => {
  const hrefs = (md: string) => renderedMarkdown(md).links.map((l) => l.href);

  it("reads a paragraph's lines as one, so a label may cross a line break", () => {
    expect(hrefs("Padho [ye\ndekho](https://example.org/sum).")).toEqual(["https://example.org/sum"]);
    expect(hrefs("- one [a\n  b](https://example.org/item)")).toEqual(["https://example.org/item"]);
  });

  it("takes a link before a code span when the link starts first", () => {
    expect(hrefs("Padho [ye`dekho](https://example.org/x) aur `n` likho.")).toEqual(["https://example.org/x"]);
    expect(hrefs("A `[x](https://example.org/x)` in code is not a link.")).toEqual([]);
  });

  it("opens a code block only on a line of its own", () => {
    expect(hrefs("Write ``` here, then:\n\n```\ncode\n```\n\n[read](https://example.org/after)")).toEqual(["https://example.org/after"]);
    expect(hrefs("```\n[in code](https://example.org/no)\n```")).toEqual([]);
  });

  // Plan 142s: the renderer draws GFM tables, each cell as inline Markdown, so a link in a cell is a link on the page.
  it("reads the links in a table's cells, a header's too", () => {
    expect(hrefs("| site | note |\n|---|---|\n| [docs](https://example.org/t) | `a | b` |")).toEqual(["https://example.org/t"]);
    expect(hrefs("Before:\n| [head](https://example.org/h) |\n|:-:|")).toEqual(["https://example.org/h"]);
    // A cell's unsafe link is read as the page shows it: its label, not a link.
    expect(renderedMarkdown("| a |\n|---|\n| [x](javascript:void) |").links).toEqual([{ label: "x", href: "javascript:void", drawn: false }]);
  });

  it("names the lines that look like a code block's or a heading's start but show as text", () => {
    expect(renderedMarkdown("ok\n```python3.11\nx = 1\n```").stray).toEqual([2]);
    expect(renderedMarkdown("text\n  ## an indented heading").stray).toEqual([2]);
    expect(renderedMarkdown("~~~~").stray).toEqual([1]);
    expect(renderedMarkdown("```js\nx\n```\n\n## Heading\n\n> quote").stray).toEqual([]);
  });
});

// Such a line once left the renderer's paragraph empty and its index where it was, so the page looped on it
// forever (the gate named it instead). The renderer reads it as text now; the gate reads it the same way.
describe("a line that only looks like a block's start", () => {
  const read = (md: string) => {
    const shown = renderedMarkdown(md);
    return { hrefs: shown.links.map((l) => l.href), stray: shown.stray };
  };

  it("is read as text, its links too, and the lines after it go on its paragraph", () => {
    expect(read("```a``` text")).toEqual({ hrefs: [], stray: [1] });
    expect(read("```a``` [x](https://example.org/a)\nand [y](https://example.org/b)")).toEqual({ hrefs: ["https://example.org/a", "https://example.org/b"], stray: [1] });
    expect(read("````")).toEqual({ hrefs: [], stray: [1] });
    expect(read("````\n[in](https://example.org/c)\n````")).toEqual({ hrefs: ["https://example.org/c"], stray: [1, 3] });
    // A heading with a line separator in it: `.` stops at U+2028, so it was no heading, and yet it opened one.
    expect(read("# a\u2028[b](https://example.org/d)")).toEqual({ hrefs: ["https://example.org/d"], stray: [1] });
  });

  it("is not a fence left open at the end, nor triple backticks inside a line", () => {
    expect(read("Text\n```")).toEqual({ hrefs: [], stray: [] });
    expect(read("```\n[in code](https://example.org/no)")).toEqual({ hrefs: [], stray: [] });
    expect(read("Use ```x``` here, [then](https://example.org/e)")).toEqual({ hrefs: ["https://example.org/e"], stray: [] });
  });

  it("never holds the reading up: random lines of the characters that start blocks all finish", () => {
    const tokens = ["`", "```", "~~~", "|", "|---|", ">", "> ", "[!NOTE]", "[!X]", "-", "*", "#", "## ", "1", ".", "[", "]", "!", "\n", "\n", "\r\n", "\r", " ", "  ", "\t", "\u2028", "a", "x y", "[a](https://example.org/f)"];
    const next = random(20261203);
    /** A line as the reading that found it saw it: inside its quotes (as deep as they are read), after a callout's marker. */
    const inner = (line: string) => {
      let text = line;
      for (let depth = 0; depth < 3 && /^\s*>/.test(text); depth++) text = text.replace(/^\s*>\s?/, "").replace(/^[ \t]*\*\*Note:\*\*[ \t]*|^[ \t]*\[!(note|tip|interview|warning|summary|steps)\][ \t]*/i, "");
      return text;
    };
    for (let n = 0; n < 20_000; n++) {
      let md = "";
      for (let k = Math.floor(next() * 30); k > 0; k--) md += tokens[Math.floor(next() * tokens.length)];
      // A hang never returns: this call is the test.
      const lines = md.replace(/\r\n?/g, "\n").split("\n");
      for (const line of renderedMarkdown(md).stray) {
        const text = inner(lines[line - 1]!);
        // Only a line that starts like a fence or a heading and is neither.
        expect(text, JSON.stringify(md)).toMatch(/^\s*(```|~~~|#{1,4}\s)/);
        expect(text, JSON.stringify(md)).not.toMatch(/^\s*(```|~~~)\s*([\w+-]*)\s*$|^(#{1,4})\s+(.*)$/);
      }
    }
  });
});

// STAGING-FINISH §3: a quote's lines are a text of their own (a callout's paragraphs, lists and tables), so the gate
// reads them as the page draws them.
describe("callouts and quotes", () => {
  it("reads the links in a callout's paragraphs, lists, tables and steps", () => {
    const md = [
      "> [!NOTE]",
      "> Read [the docs](https://example.org/a).",
      ">",
      "> - an [item](https://example.org/b)",
      ">",
      "> | site | why |",
      "> |---|---|",
      "> | [c](https://example.org/c) | x |",
      "",
      "> [!STEPS]",
      "> 1. **[Title](https://example.org/d)**: then [e](https://example.org/e)",
      "",
      "> **Note:** an old note with [f](https://example.org/f)",
    ].join("\n");
    expect(renderedMarkdown(md).links.map((l) => l.href)).toEqual(["a", "b", "c", "d", "e", "f"].map((x) => `https://example.org/${x}`));
  });

  it("names a line in a callout that shows as text by its line in the whole text", () => {
    expect(renderedMarkdown("Intro\n\n> [!TIP]\n> ok\n> ```a``` b\n> > nested\n> > ```python3.11").stray).toEqual([5, 7]);
    // The marker's own line: text after the marker is the callout's first line.
    expect(renderedMarkdown("> [!WARNING] ```a``` b").stray).toEqual([1]);
  });

  it("names a quote whose [!NAME] is no callout, which the page shows as a quote", () => {
    expect(renderedMarkdown("> [!CAUTION]\n> careful\n\ntext\n\n> [!note] ok\n\n> > [!Danger] inner").unknownCallouts).toEqual([
      { line: 1, name: "CAUTION" },
      { line: 8, name: "Danger" },
    ]);
    expect(renderedMarkdown("> [!NOTE]\n> [!X] not the first line\n\n> plain").unknownCallouts).toEqual([]);
  });

  it("reads quotes deeper than the page does as one line of text, its links too", () => {
    const deep = "> > > > [a](https://example.org/deep)\n> > > > ```x``` y";
    expect(renderedMarkdown(deep)).toEqual({ links: [{ label: "a", href: "https://example.org/deep", drawn: true }], stray: [], unknownCallouts: [] });
  });
});
