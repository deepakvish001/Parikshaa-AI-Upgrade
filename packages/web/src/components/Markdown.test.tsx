import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { Markdown, linkHref, loadCodeView, type CodeAction, type CodeText, type Embeds } from "@parikshaa/brand/markdown";
import { family } from "../../../brand/src/code-languages.ts";
import { highlight } from "../../../brand/src/highlight.ts";

// The code view (the code's colours) is a chunk of its own; here it is loaded before any test draws, as a lesson page
// does. One test below draws without it.
beforeAll(() => loadCodeView());

const html = (source: string) => render(<Markdown source={source} />).container.innerHTML;

describe("statement Markdown", () => {
  it("renders what problem statements use", () => {
    const out = html(
      [
        "Given an array `nums`, return **two** indices.",
        "",
        "### Constraints",
        "- `2 <= nums.length <= 10^4`",
        "- `-10^9 <= nums[i] <= 10^9`",
        "",
        "```",
        "for i in range(n): pass",
        "```",
      ].join("\n"),
    );
    expect(out).toContain("<code>nums</code>");
    expect(out).toContain("<strong>two</strong>");
    expect(out).toContain("<h5>Constraints</h5>");
    // A power inside code is still a power: that is how constraints are written.
    expect(out).toContain("<li><code>2 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>");
    expect(out).toContain("<code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code>");
    expect(out).toContain('<pre class="md-code"><code>for i in range(n): pass</code></pre>');
  });

  it("writes powers outside code as superscripts", () => {
    expect(html("At most 10^5 items, each below 2^31.")).toContain("10<sup>5</sup> items, each below 2<sup>31</sup>");
    expect(html("Answers within 10^(-6).")).toContain("10<sup>-6</sup>");
  });

  it("never lets a statement carry HTML or script", () => {
    const out = html('<img src=x onerror="alert(1)"> and [click](javascript:alert(1)) and <script>alert(2)</script>');
    expect(out).not.toContain("<img");
    expect(out).not.toContain("<script");
    expect(out).not.toContain('href="javascript');
    expect(out).toContain("&lt;img");
  });

  // Plan 142p: a lesson's authored dry run as publishing writes it (content-publish.ts visualText, frames@1). It went
  // live as a Markdown table, which this renderer does not read: a line of pipes with an empty Note column.
  it("draws a lesson's dry run as its description and a numbered list of steps, with no pipes", () => {
    const out = html(
      [
        "## The idea",
        "",
        "A function that calls itself.",
        "",
        "*The call stack while fib(2) runs.*",
        "",
        "1. main calls fib(2). Its frame goes on the stack.",
        "2. fib(1) is a base case: it returns 1 at once.",
        "3. fib(2) has both answers and returns 1 + 0 = 1.",
        "",
        "**Q:** What is a base case?",
      ].join("\n"),
    );
    expect(out).toContain("<p><em>The call stack while fib(2) runs.</em></p>");
    expect(out).toContain(
      "<ol><li>main calls fib(2). Its frame goes on the stack.</li><li>fib(1) is a base case: it returns 1 at once.</li><li>fib(2) has both answers and returns 1 + 0 = 1.</li></ol>",
    );
    expect(out).not.toContain("|");
    // What learners saw before was the table as one paragraph of pipes; since plan 142s it is a table.
    expect(html("| Step | Note |\n| --- | --- |\n| call |  |")).toMatch(/^<div class="markdown"><div class="md-table" role="region" aria-labelledby="[^"]+" tabindex="0"><table><thead id="[^"]+"><tr><th scope="col">Step<\/th><th scope="col">Note<\/th><\/tr><\/thead><tbody><tr><td>call<\/td><td><\/td><\/tr><\/tbody><\/table><\/div><\/div>$/);
  });

  // Plan 142p review: a description holding a `*` is put in `_` (content-publish.ts emphasised). In `*` it went live
  // half italic with a stray `*` at its end: this renderer has no escapes, and `*` emphasis ends at the next `*`.
  it("draws a description holding a `*` in `_` as one italic line, every `*` kept", () => {
    const alt = "Dry run of the search for a * a + b * b = 13: for a = 1, b goes 1, 2, 3.";
    expect(html(`_${alt}_`)).toBe(`<div class="markdown"><p><em>${alt}</em></p></div>`);
    expect(html(`_C++ Node** against a Java dummy_`)).toBe(`<div class="markdown"><p><em>C++ Node** against a Java dummy</em></p></div>`);
    // What learners saw before.
    expect(html(`*${alt}*`)).toBe(`<div class="markdown"><p><em>Dry run of the search for a </em> a + b * b = 13: for a = 1, b goes 1, 2, 3.*</p></div>`);
  });

  it("links only to web addresses, in a new tab", () => {
    expect(html("See [the docs](https://example.com/a).")).toContain(
      '<a href="https://example.com/a" target="_blank" rel="noopener noreferrer">the docs</a>',
    );
  });

  // CodeQL js/xss-through-dom (PR #137): text an author or learner typed reaches a link's href. It never becomes HTML:
  // every piece is an element, the href is only ever the URL parser's reading of an http(s) address (linkHref), and
  // whatever else is written stays text. Rendered both ways a page draws (the DOM and the server's markup).
  it("keeps every attack an author or learner can type inert: no element, handler, script or non-web link", () => {
    const attacks = [
      '<img src=x onerror="alert(1)">',
      "<script>alert(2)</script>",
      '<svg onload=alert(3)></svg> <iframe src="javascript:alert(4)"></iframe>',
      "[a](javascript:alert(5))",
      "[b](JaVaScRiPt:alert(6))",
      "[c](data:text/html;base64,PHNjcmlwdD5hbGVydCg3KTwvc2NyaXB0Pg==)",
      "[d](vbscript:msgbox(8))",
      "[e](//evil.example/x)",
      "[f](https:evil.example)",
      "[g](https://)",
      "[h](https://[oops)",
      '[i](https://example.org/"onmouseover="alert(9))',
      "[j](https://example.org/'onfocus='alert(10)')",
      "[k](https://example.org/<script>alert(11)</script>)",
      '**[l](javascript:alert(12))** and _[m](https://example.org/a"b)_ and `<b onclick="x">`',
      '| x |\n|---|\n| [n](javascript:alert(13)) <img src=y onerror=alert(14)> "q" \'r\' |',
      "> [!NOTE]\n> [o](javascript:alert(15)) <script>alert(16)</script>",
    ];
    for (const source of attacks) {
      const { container, unmount } = render(<Markdown source={source} />);
      const markup = renderToStaticMarkup(<Markdown source={source} />);
      for (const out of [container.innerHTML, markup]) {
        // Inside a tag (text is escaped, so a raw `<` opens only the renderer's own elements).
        expect(out, source).not.toMatch(/<(?:script|img|svg|iframe|object|embed|style)\b/i);
        expect(out, source).not.toMatch(/<[^>]*\son[a-z]+=/i);
        expect(out, source).not.toMatch(/<[^>]*(?:javascript|vbscript|data):/i);
      }
      for (const element of container.querySelectorAll("*")) {
        for (const { name } of element.attributes) expect(name, source).not.toMatch(/^on/i);
        const href = element.getAttribute("href");
        if (href !== null) {
          expect(element.tagName, source).toBe("A");
          expect(new URL(href).protocol, source).toMatch(/^https?:$/);
          expect(href, source).not.toMatch(/["<>\s]/);
        }
      }
      unmount();
    }
    // A quote in an address is the parser's %22, inside the one attribute; the address stays one link.
    expect(html('[q](https://example.org/a"b)')).toContain('<a href="https://example.org/a%22b" target="_blank" rel="noopener noreferrer">q</a>');
    // What is not a web address shows its label as text, not a link.
    expect(html("[a](javascript:void) [e](//evil.example/x) [f](https:evil.example) [g](https://) [h](https://[oops)")).toBe('<div class="markdown"><p>a e f g h</p></div>');
    // The page's address is the parser's reading of the author's: host in lower case, the path's slash.
    expect(linkHref("HTTPS://Example.ORG")).toBe("https://example.org/");
    expect(linkHref("https://example.org/a b")).toBe("https://example.org/a%20b");
    expect(linkHref("ftp://example.org/")).toBeNull();
  });
});

// Plan 142s: GFM pipe tables. Before, 133 of 156 live lessons, 659 editorials and 5 statements showed theirs as lines of pipes.
describe("statement Markdown tables", () => {
  const dom = (source: string) => render(<Markdown source={source} />).container;
  const texts = (els: NodeListOf<Element>) => [...els].map((e) => e.innerHTML);

  it("draws a header, rows and each column's alignment, in a named box a keyboard can scroll", () => {
    const box = dom("| Step | Name | Mid | Count |\n|---|:---|:---:|---:|\n| 1 | **Asha** | x | 12 |\n| 2 | Ravi | y | 3 |").querySelector(".md-table")!;
    expect(box.getAttribute("role")).toBe("region");
    expect(box.getAttribute("tabindex")).toBe("0");
    const thead = box.querySelector("thead")!;
    // Named by its column headings, in the text's own words: no words of ours, in any language.
    expect(box.getAttribute("aria-labelledby")).toBe(thead.id);
    expect(thead.id).not.toBe("");
    expect(texts(box.querySelectorAll("th"))).toEqual(["Step", "Name", "Mid", "Count"]);
    expect([...box.querySelectorAll("th")].map((th) => [th.getAttribute("scope"), th.className])).toEqual([
      ["col", "num"],
      ["col", ""],
      ["col", "md-c"],
      ["col", "num"],
    ]);
    expect(box.querySelector("tbody")!.innerHTML).toBe(
      '<tr><td class="num">1</td><td><strong>Asha</strong></td><td class="md-c">x</td><td class="num">12</td></tr>' +
        '<tr><td class="num">2</td><td>Ravi</td><td class="md-c">y</td><td class="num">3</td></tr>',
    );
    // No inline style: alignment is a class, so the page's CSS (and its dark theme) decides.
    expect(box.outerHTML).not.toContain("style=");
  });

  it("splits cells at pipes, but not at an escaped pipe or one inside code", () => {
    const tds = (source: string) => texts(dom(`| a | b |\n|---|---|\n${source}`).querySelectorAll("tbody td"));
    expect(tds("| `x \\| (1 << i)` | OR \\| AND |")).toEqual(["<code>x | (1 &lt;&lt; i)</code>", "OR | AND"]);
    // content/launch S4 distinct-mirror-words writes a gap as `a|b`: one cell, as the author meant.
    expect(tds("| gap `a|b` | `x || y` |")).toEqual(["gap <code>a|b</code>", "<code>x || y</code>"]);
    // A lone backtick is text, and the pipe after it still splits.
    expect(tds("| it`s | b |")).toEqual(["it`s", "b"]);
  });

  it("reads cells as inline Markdown: code, bold, italic, links and powers", () => {
    const td = dom("| what |\n|---|\n| `n <= 10^5`, **k**, _x_, 2^31, [doc](https://example.com) |").querySelector("tbody td")!;
    expect(td.innerHTML).toBe(
      '<code>n &lt;= 10<sup>5</sup></code>, <strong>k</strong>, <em>x</em>, 2<sup>31</sup>, <a href="https://example.com/" target="_blank" rel="noopener noreferrer">doc</a>',
    );
  });

  it("pads a short row and cuts a long one to the header's width; empty cells stay cells", () => {
    const box = dom("| | west | east |\n|---|---|---|\n| north | 2 |\n| south | 3 | 4 | 5 |").querySelector(".md-table")!;
    expect([...box.querySelectorAll("tbody tr")].map((tr) => texts(tr.querySelectorAll("th, td")))).toEqual([
      ["north", "2", ""],
      ["south", "3", "4"],
    ]);
  });

  it("makes an empty heading no heading, and lets each row's first cell head its row where the corner is empty", () => {
    // 102 tables in content/launch leave the corner empty, as in S1 point-quadrant: `| | west | east |`.
    const box = dom("| | west | east |\n|---|---|---|\n| north | 1 | 2 |").querySelector(".md-table")!;
    expect(box.querySelector("thead")!.innerHTML).toBe('<tr><td></td><th scope="col" class="num">west</th><th scope="col" class="num">east</th></tr>');
    expect(box.querySelector("tbody")!.innerHTML).toBe('<tr><th scope="row">north</th><td class="num">1</td><td class="num">2</td></tr>');
    // With a corner, the rows are plain rows, and an empty heading elsewhere is still no heading.
    const plain = dom("| a | | c |\n|---|---|---|\n| x | y | z |").querySelector(".md-table")!;
    expect(plain.querySelector("thead")!.innerHTML).toBe('<tr><th scope="col">a</th><td></td><th scope="col">c</th></tr>');
    expect(plain.querySelector("tbody th")).toBeNull();
  });

  it("numbers each box's name where a text has more than one table, so no two share a name", () => {
    // S1 digit-problems has two tables with the same headings in one lesson: two landmarks with one name, before.
    const table = "| Round | n before |\n|---|---|\n| 1 | 42 |";
    const out = dom(`${table}\n\n${table}`);
    // Named by a hidden number, then the headings: "1 Round n before", "2 Round n before".
    expect(
      [...out.querySelectorAll(".md-table")].map((box) => {
        const n = box.querySelector(":scope > span[hidden]")!;
        expect(box.getAttribute("aria-labelledby")).toBe(`${n.id} ${box.querySelector("thead")!.id}`);
        return n.textContent;
      }),
    ).toEqual(["1", "2"]);
    // One table: its headings alone, and no number.
    const one = dom(table).querySelector(".md-table")!;
    expect(one.getAttribute("aria-labelledby")).toBe(one.querySelector("thead")!.id);
    expect(one.querySelector("span")).toBeNull();
  });

  it("splits at every pipe, as GFM does, where a lone backtick would merge cells", () => {
    const tds = (source: string) => texts(dom(`| Char | Name | Example |\n|---|---|---|\n${source}`).querySelectorAll("tbody td"));
    expect(tds("| ` | backtick | `echo hi` |")).toEqual(["`", "backtick", "<code>echo hi</code>"]);
    expect(tds("| `x | y | `z |")).toEqual(["`x", "y", "`z"]);
    // A header with a lone backtick still meets its delimiter row.
    expect(texts(dom("| ` | b |\n|---|---|\n| 1 | 2 |").querySelectorAll("th"))).toEqual(["`", "b"]);
    // Where code holds a pipe and the row is right that way, code still wins (S4 distinct-mirror-words).
    expect(tds("| gap `a|b` | x | y |")).toEqual(["gap <code>a|b</code>", "x", "y"]);
  });

  it("ends a table at a line that starts a list, heading, quote or fence, as GFM does", () => {
    for (const [after, tag] of [
      ["- note: x | y", "UL"],
      ["1. first | second", "OL"],
      ["## H | x", "H4"],
      ["> q | x", "BLOCKQUOTE"],
      ["```\na | b\n```", "PRE"],
    ] as const) {
      const out = dom(`| a | b |\n|---|---|\n| 1 | 2 |\n${after}`);
      expect(out.querySelectorAll("tbody tr"), after).toHaveLength(1);
      expect([...out.firstElementChild!.children].map((e) => e.tagName), after).toEqual(["DIV", tag]);
    }
  });

  it("right-aligns a column of numbers written with a Unicode minus or a dash for 'none'", () => {
    // content/samples sql-library-late-fines: days 5, 0, −5; S0 errors-are-friends: seats –, 96.
    const box = dom("| loan | days | seats | name |\n|---|---|---|---|\n| 1 | 5 | – | a |\n| 2 | −5 | 96 | — |\n| 3 | -7 | 96 | b |").querySelector(".md-table")!;
    expect([...box.querySelectorAll("th")].map((th) => th.className)).toEqual(["num", "num", "num", ""]);
  });


  it("finds a table on the line after a paragraph's, and ends it at a blank line or a line with no pipe", () => {
    const out = dom("Look at this:\n| a | b |\n|---|---|\n| 1 | 2 |\nAfter it.\n\nMore.");
    expect(texts(out.querySelectorAll(".markdown > p"))).toEqual(["Look at this:", "After it.", "More."]);
    expect(out.querySelectorAll("tbody tr")).toHaveLength(1);
    expect([...out.firstElementChild!.children].map((e) => e.tagName)).toEqual(["P", "DIV", "P", "P"]);
  });

  it("leaves pipes that make no table as the text they were", () => {
    // A lone line of pipes, a delimiter row of another width, a bad delimiter, and a delimiter with no header.
    for (const source of ["| a | b |", "| a | b |\n|---|\n| 1 | 2 |", "| a | b |\n|---|-x-|", "| a | b |\n--- ---", "|x| is the absolute value"]) {
      const out = dom(source);
      expect(out.querySelector("table"), source).toBeNull();
      expect(out.querySelector("p")!.textContent, source).toBe(source.split("\n").join(" "));
    }
  });

  it("draws what has no table as before, but a quote's lines, which are blocks now (a callout's paragraphs)", () => {
    const source = [
      "Given `nums`, return **two** indices.",
      "",
      "### Constraints",
      "- `2 <= n <= 10^4`",
      "  and more",
      "",
      "1. first",
      "",
      "> a | b quote",
      "",
      "---",
      "",
      "```",
      "a | b",
      "|---|",
      "```",
      "x | y on one line",
    ].join("\n");
    expect(html(source)).toBe(
      '<div class="markdown"><p>Given <code>nums</code>, return <strong>two</strong> indices.</p><h5>Constraints</h5><ul><li><code>2 &lt;= n &lt;= 10<sup>4</sup></code> and more</li></ul><ol><li>first</li></ol><blockquote><p>a | b quote</p></blockquote><hr><pre class="md-code"><code>a | b\n|---|</code></pre><p>x | y on one line</p></div>',
    );
  });

  it("draws a real lesson's table (content/launch S3 ladder-800, \"Order and time plan\")", () => {
    const out = dom(
      [
        "Treat the 20 problems of this ladder as 4 rounds of 5, with a 75-minute timer each. Skim all 5 first, then solve in the order that suits you.",
        "",
        "| Step | When | What you do |",
        "|---|---|---|",
        "| 1 | minutes 0 to 20 | Alone: read, write the limits, solve 2 small cases by hand, code. |",
        "| 2 | stuck at minute 20 | Write 1 line on where you are; move on. |",
        "| 3 | after the round | Hint 1 only, then 10 more minutes. |",
        "| 4 | still stuck | The next hint, then the editorial. Close it and code it yourself. |",
        "| 5 | within 24 hours | Upsolve and write 1 diary row. |",
        "",
        "Target per round: 3 of 5 in the first week, 4 of 5 by the end.",
      ].join("\n"),
    );
    expect(out.textContent).not.toContain("|");
    expect(texts(out.querySelectorAll("th"))).toEqual(["Step", "When", "What you do"]);
    expect(out.querySelectorAll("tbody tr")).toHaveLength(5);
    expect(texts(out.querySelectorAll("tbody tr:nth-child(4) td"))).toEqual(["4", "still stuck", "The next hint, then the editorial. Close it and code it yourself."]);
    // The step numbers are a column of numbers: right, in tabular figures (base.css td.num).
    expect(out.querySelector("tbody td")!.className).toBe("num");
    expect(out.querySelectorAll("p")).toHaveLength(2);
  });
});

// A line that starts like a block but opens none ("```a``` text", "````", an indented "## x") once left the
// paragraph empty and the index where it was, so the page looped on it forever. Such a line is text now.
describe("statement Markdown that only looks like a block", () => {
  it("reads a line that starts with ``` but is no fence as text: inline code, not a hang", () => {
    expect(html("```a``` text")).toBe('<div class="markdown"><p><code>a</code> text</p></div>');
    // The lines after it go on its paragraph, as they would after any other line of text.
    expect(html("```a``` text\nand more\n\nNext.")).toBe('<div class="markdown"><p><code>a</code> text and more</p><p>Next.</p></div>');
    expect(html("Before\n```a``` b")).toBe('<div class="markdown"><p>Before</p><p><code>a</code> b</p></div>');
  });

  it("closes a fence left open at the end of the text, a lone ``` too", () => {
    expect(html("Text\n```")).toBe('<div class="markdown"><p>Text</p><pre class="md-code"><code></code></pre></div>');
    expect(html("```")).toBe('<div class="markdown"><pre class="md-code"><code></code></pre></div>');
    expect(html("```sh\nls -l")).toBe('<div class="markdown"><pre class="md-code" data-language="sh"><code>ls -l</code></pre></div>');
  });

  it("reads four backticks or tildes, a fence with more after its language, or an indented heading as text", () => {
    expect(html("````")).toBe('<div class="markdown"><p>````</p></div>');
    expect(html("~~~~")).toBe('<div class="markdown"><p>~~~~</p></div>');
    expect(html("ok\n```python3.11\nx = 1\n```")).toBe('<div class="markdown"><p>ok</p><p>```python3.11 x = 1</p><pre class="md-code"><code></code></pre></div>');
    expect(html("text\n  ## an indented heading")).toBe('<div class="markdown"><p>text</p><p>## an indented heading</p></div>');
    // A heading with a line separator in it: `.` stops at U+2028, so it was no heading, and yet it opened one.
    expect(html("# a\u2028b")).toBe('<div class="markdown"><p># a\u2028b</p></div>');
  });

  it("reads triple backticks in the middle of a line as inline code, or as text when they do not close", () => {
    expect(html("Use ```x``` here")).toBe('<div class="markdown"><p>Use <code>x</code> here</p></div>');
    expect(html("Write ``` here, then:\n\n```\ncode\n```")).toBe('<div class="markdown"><p>Write ``` here, then:</p><pre class="md-code"><code>code</code></pre></div>');
  });

  it("finishes every text, however it is made: random lines of the characters that start blocks", () => {
    const tokens = ["`", "```", "~~~", "|", "|---|", ">", "-", "*", "#", "## ", "1", ".", "[", "]", "!", "\n", "\n", "\r\n", " ", "  ", "\t", "\u2028", "a", "b", "x y"];
    let seed = 20261203;
    const next = () => {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      return (seed >>> 0) / 2 ** 32;
    };
    const template = document.createElement("template");
    for (let n = 0; n < 3000; n++) {
      let source = "";
      for (let k = Math.floor(next() * 30); k > 0; k--) source += tokens[Math.floor(next() * tokens.length)];
      // A hang never returns: this call is the test.
      template.innerHTML = renderToStaticMarkup(<Markdown source={source} />);
      const root = template.content.firstElementChild!;
      expect(root.className, JSON.stringify(source)).toBe("markdown");
      // Every line with something on it is read into a block, and no block is made of nothing.
      const filled = source.replace(/\r\n?/g, "\n").split("\n").filter((l) => l.trim() !== "").length;
      expect(root.childElementCount > 0, JSON.stringify(source)).toBe(filled > 0);
      expect(root.childElementCount, JSON.stringify(source)).toBeLessThanOrEqual(filled);
    }
  });
});

const dom = (source: string, props: Omit<Parameters<typeof Markdown>[0], "source"> = {}) => render(<Markdown source={source} {...props} />).container;

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa", "best-practice"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false }, region: { enabled: false }, "page-has-heading-one": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

// STAGING-FINISH §3 (format v1): GitHub alerts as callouts, `[!STEPS]` as cards, the old `> **Note:**` as a note.
describe("callouts", () => {
  const note = (source: string) => dom(source).querySelector(".markdown > [role=note]");

  it("draws each callout as a named note with its title, the text under the marker as blocks", () => {
    for (const [marker, cls, title] of [
      ["NOTE", "md-note", "Note"],
      ["TIP", "md-tip", "Tip"],
      ["INTERVIEW", "md-interview", "Interview angle"],
      ["WARNING", "md-warning", "Where people slip"],
      ["SUMMARY", "md-summary", "Cheat sheet"],
    ] as const) {
      const box = note(`> [!${marker}]\n> First **line**.\n>\n> - one\n> - two`)!;
      expect(box.className, marker).toBe(`md-callout ${cls}`);
      expect(box.innerHTML, marker).toBe(`<p class="md-callout-title">${title}</p><p>First <strong>line</strong>.</p><ul><li>one</li><li>two</li></ul>`);
    }
  });

  it("reads the marker in any case, and text after it on its line as the first line", () => {
    expect(note("> [!tip] Sort first.\n> Then scan.")!.innerHTML).toBe('<p class="md-callout-title">Tip</p><p>Sort first. Then scan.</p>');
  });

  it("draws an old `> **Note:**` as a note, its label the note's title", () => {
    // 9,593 of them in content/launch, every editorial in both languages.
    expect(note("> **Note:** C++ me `stoi(\"\")` error phenkta hai.")!.innerHTML).toBe('<p class="md-callout-title">Note</p><p>C++ me <code>stoi("")</code> error phenkta hai.</p>');
    // Bold that is not the label stays bold in a plain quote.
    expect(dom("> **Tip:** x").innerHTML).toBe('<div class="markdown"><blockquote><p><strong>Tip:</strong> x</p></blockquote></div>');
  });

  it("holds a table, inline code and links in a callout", () => {
    const box = note("> [!SUMMARY]\n> | idea | cost |\n> |---|---|\n> | `two pointers` | [O(n)](https://example.org/o) |")!;
    expect(box.querySelector(".md-table th")!.textContent).toBe("idea");
    expect(box.querySelector("tbody td")!.innerHTML).toBe("<code>two pointers</code>");
    expect(box.querySelector("a")!.getAttribute("href")).toBe("https://example.org/o");
  });

  it("draws a quote with a marker it does not know, or one not on its first line, as a plain quote with the marker as text", () => {
    expect(dom("> [!CAUTION]\n> careful").innerHTML).toBe('<div class="markdown"><blockquote><p>[!CAUTION] careful</p></blockquote></div>');
    expect(dom("> Said once:\n> [!NOTE] not a note").innerHTML).toBe('<div class="markdown"><blockquote><p>Said once: [!NOTE] not a note</p></blockquote></div>');
    // Outside a quote a marker is text.
    expect(dom("[!NOTE] text\n\n- [!TIP] item").innerHTML).toBe('<div class="markdown"><p>[!NOTE] text</p><ul><li>[!TIP] item</li></ul></div>');
  });

  it("draws what a writer nests wrongly as well as it can: a callout in a callout, code in a callout, a quote too deep", () => {
    const nested = dom("> [!NOTE]\n> outer\n> > [!WARNING]\n> > inner");
    expect([...nested.querySelectorAll("[role=note]")].map((n) => n.className)).toEqual(["md-callout md-note", "md-callout md-warning"]);
    // Fenced code is not in the format for a callout, but it is drawn as code rather than lost.
    expect(note("> [!TIP]\n> ```\n> x = 1\n> ```")!.querySelector("pre")!.textContent).toBe("x = 1");
    // Quotes are read as blocks three deep; deeper, a quote is a line of text, so no text nests without end.
    expect(dom("> > > > > deep **x**\n> > > > > more").querySelector("blockquote blockquote blockquote blockquote")!.innerHTML).toBe("&gt; deep <strong>x</strong> &gt; more");
  });

  it("draws `[!STEPS]` as numbered cards: each item's bold title, then its text", () => {
    const out = dom(
      ["## All four must hold at once", "", "> [!STEPS]", "> 1. **Mutual exclusion**: one process at a time.", "> 2. **Hold and wait:** holds one, waits for another.", "> 3. No title here."].join("\n"),
    );
    const list = out.querySelector("ol.md-steps")!;
    expect(list.getAttribute("role")).toBe("list");
    expect(list.innerHTML).toBe(
      '<li><span class="md-step-n">1</span><span class="md-step"><b>Mutual exclusion</b><span>one process at a time.</span></span></li>' +
        '<li><span class="md-step-n">2</span><span class="md-step"><b>Hold and wait</b><span>holds one, waits for another.</span></span></li>' +
        '<li><span class="md-step-n">3</span><span class="md-step"><span>No title here.</span></span></li>',
    );
    // The cards are the block: no note box, no title of ours.
    expect(out.querySelector("[role=note]")).toBeNull();
  });

  it("draws a `[!STEPS]` with no numbered list as its blocks", () => {
    expect(dom("> [!STEPS]\n> Intro.\n>\n> - a\n> - b").innerHTML).toBe('<div class="markdown"><p>Intro.</p><ul><li>a</li><li>b</li></ul></div>');
  });

  it("takes its titles from `words`, for a page in another language", () => {
    expect(dom("> [!NOTE]\n> x", { words: { note: "ध्यान दें" } }).querySelector(".md-callout-title")!.textContent).toBe("ध्यान दें");
  });

  it("draws a real lesson's callouts as publishing writes them (content/launch S4 upsolving-and-practice-log)", () => {
    // The API's content-lesson-callouts.test.ts holds this file to lessonBody's text for the lesson, byte for byte.
    const source = readFileSync(join(__dirname, "../../../api/src/testing/fixtures/lesson-callouts.en.md"), "utf8");
    const out = dom(source, { headingBase: 1 });
    const notes = [...out.querySelectorAll(".markdown > [role=note]")];
    expect(notes.map((n) => [n.className, n.querySelector(".md-callout-title")!.textContent])).toEqual([
      ["md-callout md-warning", "Where people slip"],
      ["md-callout md-interview", "Interview angle"],
      ["md-callout md-summary", "Cheat sheet"],
    ]);
    // No marker is left as text, and no line of the quoted table as a paragraph of pipes.
    expect(out.textContent).not.toMatch(/\[!\w+\]/);
    expect([...out.querySelectorAll("p, li")].filter((e) => /^\s*\|/.test(e.textContent ?? ""))).toEqual([]);
    // The misconception's table, quoted line by line, is a table in its callout: an empty corner, so each of its 4
    // rows is headed by its first cell.
    const [warning, interview, summary] = notes as [Element, Element, Element];
    const table = warning.querySelector("table")!;
    expect([...table.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["learner A", "learner B"]);
    expect([...table.querySelectorAll("tbody th[scope=row]")].map((th) => th.textContent)).toEqual(["what", "per problem", "after a mistake", "new ideas met"]);
    expect(warning.querySelectorAll(":scope > ul > li")).toHaveLength(3);
    // The interview's questions and answers are paragraphs in its callout.
    expect([...interview.querySelectorAll(":scope > p > strong:first-child")].map((s) => s.textContent)).toEqual(["Q:", "A:", "Q:", "A:", "Q:", "A:"]);
    expect(summary.querySelectorAll(":scope > ul > li")).toHaveLength(10);
    expect(summary.lastElementChild!.tagName).toBe("P");
    // The sections' own headings stand outside the callouts, as the lesson's h2s.
    expect([...out.querySelectorAll(".markdown > h2")].map((h) => h.textContent)).toEqual(['Misconception: "500 easy problems = a big rating"', "Questions and answers", "Summary and revision card"]);
  });
});

// Format v1: fenced blocks one after another, each in another language, are one set of tabs (an editorial's
// `[[code-tabs]]` publishes as its references' code, C++, Java and Python, one after another).
describe("code tabs", () => {
  const CPP = "int main() {\n  return 0; // done\n}";
  const JAVA = 'String s = "hi";';
  const PY = "# sum\nprint(1 + 2)";
  const three = `\`\`\`cpp\n${CPP}\n\`\`\`\n\n\`\`\`java\n${JAVA}\n\`\`\`\n\`\`\`python\n${PY}\n\`\`\``;

  it("draws one tab per language, named for people, the first chosen, the others' panels hidden", () => {
    const out = dom(three);
    const list = within(out).getByRole("tablist", { name: "Code" });
    const tabs = within(list).getAllByRole("tab");
    expect(tabs.map((t) => [t.textContent, t.getAttribute("aria-selected"), t.tabIndex])).toEqual([
      ["C++", "true", 0],
      ["Java", "false", -1],
      ["Python", "false", -1],
    ]);
    const panels = [...out.querySelectorAll("[role=tabpanel]")];
    expect(panels.map((p) => [p.getAttribute("aria-labelledby") === tabs[panels.indexOf(p)]!.id, tabs[panels.indexOf(p)]!.getAttribute("aria-controls") === p.id, p.hasAttribute("hidden")])).toEqual([
      [true, true, false],
      [true, true, true],
      [true, true, true],
    ]);
    // Each panel's text is its code, exactly: the line numbers are the page's (CSS), not the text's.
    expect(panels.map((p) => p.querySelector("code")!.textContent)).toEqual([CPP, JAVA, PY]);
    expect(out.querySelectorAll("pre")).toHaveLength(3);
  });

  it("moves between tabs with the arrow keys, Home and End, and on a click", async () => {
    const user = userEvent.setup();
    dom(three);
    const [cpp, java, py] = screen.getAllByRole("tab");
    await user.click(java!);
    expect(java).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent(JAVA);
    await user.keyboard("{ArrowRight}");
    expect(py).toHaveFocus();
    expect(py).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{ArrowRight}");
    expect(cpp).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(py).toHaveFocus();
    await user.keyboard("{Home}");
    expect(cpp).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{End}");
    expect(py).toHaveAttribute("aria-selected", "true");
    // Tab leaves the tab list for the chosen panel's code, which a keyboard can scroll.
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("tabpanel").querySelector("pre"));
  });

  it("copies the chosen language's code", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    dom(three, { copy: { label: "Copy", done: "Copied" } });
    await user.click(screen.getByRole("tab", { name: "Python" }));
    await user.click(screen.getByRole("button", { name: "Copy" }));
    expect(writeText).toHaveBeenCalledWith(PY);
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
    // The copy button is beside the tab list, not in it: a tab list holds tabs only.
    expect(within(screen.getByRole("tablist")).queryByRole("button", { name: "Copy" })).toBeNull();
  });

  it("makes no tabs of code with text between, the same language twice, or a language it does not know", () => {
    for (const source of ["```cpp\na\n```\nThen:\n```java\nb\n```", "```cpp\na\n```\n```cpp\nb\n```", "```cpp\na\n```\n```text\nb\n```", "```\na\n```\n```java\nb\n```"]) {
      expect(dom(source).querySelector("[role=tablist]"), source).toBeNull();
      expect(dom(source).querySelectorAll("pre"), source).toHaveLength(2);
    }
    // Three in a row where the middle one repeats: the first alone, then a pair.
    const out = dom("```cpp\na\n```\n```cpp\nb\n```\n```java\nc\n```");
    expect([...out.querySelector(".markdown")!.children].map((e) => e.className)).toEqual(["md-code", "md-tabs"]);
  });

  it("keeps a full set of languages whole where a writer's own block sits just before or after it (8 S4 editorials)", () => {
    // S4 best-bid-under-budget and 7 more: the editorial's own Java, then `[[code-tabs]]` published as C, C++, Java, Python
    // and JavaScript. Read greedily, that was two sets, "Java C C++" and "Java Python JavaScript".
    const fences = (...languages: string[]) => languages.map((l) => `\`\`\`${l}\n// ${l}\n\`\`\``).join("\n\n");
    const drawn = (source: string) =>
      [...dom(source).querySelector(".markdown")!.children].map((e) => (e.matches(".md-tabs") ? within(e as HTMLElement).getAllByRole("tab").map((t) => t.textContent).join(" ") : e.querySelector("code")!.textContent));
    const five = ["c", "cpp", "java", "python", "javascript"];
    expect(drawn(fences("java", ...five))).toEqual(["// java", "C C++ Java Python JavaScript"]);
    expect(drawn(fences(...five, "java"))).toEqual(["C C++ Java Python JavaScript", "// java"]);
    expect(drawn(fences("python", "java", ...five, "cpp"))).toEqual(["Python Java", "C C++ Java Python JavaScript", "// cpp"]);
    // Where two sets are as large, the first is kept whole, and the rest follow it.
    expect(drawn(fences("cpp", "java", "cpp", "java", "cpp"))).toEqual(["C++ Java", "C++ Java", "// cpp"]);
    expect(dom(fences(...Array.from({ length: 40 }, (_, k) => ["cpp", "java"][k % 2]!))).querySelectorAll("[role=tablist]")).toHaveLength(20);
  });

  it("keeps the chosen language when the same page draws other code, and the first tab where that code lacks it", async () => {
    // Switching an editorial's approach draws another text in the same place: one approach may have Python, the next not.
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    const copy = { label: "Copy", done: "Copied" };
    const view = render(<Markdown source={`### Code\n\n${three}`} copy={copy} />);
    await user.click(screen.getByRole("tab", { name: "Python" }));
    const two = `### Code\n\n\`\`\`cpp\n${CPP}\n\`\`\`\n\`\`\`java\n${JAVA}\n\`\`\``;
    view.rerender(<Markdown source={two} copy={copy} />);
    const state = () => screen.getAllByRole("tab").map((t) => [t.textContent, t.getAttribute("aria-selected"), t.tabIndex]);
    expect(state()).toEqual([
      ["C++", "true", 0],
      ["Java", "false", -1],
    ]);
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
    expect(screen.getByRole("tabpanel")).toHaveTextContent(CPP.replace(/\s+/g, " "));
    await user.click(screen.getByRole("button", { name: "Copy" }));
    expect(writeText).toHaveBeenLastCalledWith(CPP);
    // Java chosen, then a text with Java in another place: Java stays chosen.
    await user.click(screen.getByRole("tab", { name: "Java" }));
    view.rerender(<Markdown source={`### Code\n\n\`\`\`python\n${PY}\n\`\`\`\n\`\`\`java\n${JAVA}\n\`\`\``} copy={copy} />);
    expect(state()).toEqual([
      ["Python", "false", -1],
      ["Java", "true", 0],
    ]);
    expect(screen.getByRole("tabpanel")).toHaveTextContent(JAVA);
  });

  it("has its tabs and its numbered lines from the first, their colours alone to come with the code view's chunk", async () => {
    // A fresh copy of the module, whose code view is not loaded yet: what a page shows for the moment the chunk takes.
    vi.resetModules();
    const user = userEvent.setup();
    const fresh = await import("@parikshaa/brand/markdown");
    const source = `${three}\n\n\`\`\`cpp\nint lone;\n\`\`\``;
    const out = render(<fresh.Markdown source={source} codeLines copy={{ label: "Copy", done: "Copied" }} />).container;
    const pres = () => [...out.querySelectorAll("pre")].map((p) => [p.className, p.textContent]);
    /** All of the page but the colours, which are the spans inside a line. */
    const shape = () => {
      const page = out.cloneNode(true) as HTMLElement;
      for (const line of page.querySelectorAll(".md-ln")) line.textContent = String(line.textContent);
      return page.innerHTML;
    };
    expect(out.querySelector(".md-kw")).toBeNull();
    expect(within(out).getAllByRole("tab").map((t) => t.textContent)).toEqual(["C++", "Java", "Python"]);
    expect(pres()).toEqual([
      ["md-code md-lines", CPP],
      ["md-code md-lines", JAVA],
      ["md-code md-lines", PY],
      ["md-code md-lines", "int lone;"],
    ]);
    // The set's one copy button and the lone block's.
    expect(screen.getAllByRole("button", { name: "Copy" })).toHaveLength(2);
    // A tab can be chosen before the chunk is here (or where it never comes), and stays chosen when it does.
    await user.click(within(out).getByRole("tab", { name: "Java" }));
    expect(within(out).getByRole("tabpanel")).toHaveTextContent(JAVA);
    const before = shape();
    await act(() => fresh.loadCodeView());
    expect(out.querySelector(".md-kw")).not.toBeNull();
    expect(shape()).toBe(before);
    expect(within(out).getByRole("tab", { name: "Java" })).toHaveAttribute("aria-selected", "true");
  });

  it("numbers and tones a lone block too, where the page asks (a lesson, an editorial), in a box a keyboard can reach", () => {
    const source = "```cpp\n#include <vector>\nint x = 42; // the answer\nauto s = \"a\\\"b\";\n```";
    // Without codeLines (a statement, a chat answer) a lone block is drawn as it was.
    expect(dom(source).querySelector("pre")!.outerHTML).toBe('<pre class="md-code" data-language="cpp"><code>#include &lt;vector&gt;\nint x = 42; // the answer\nauto s = "a\\"b";</code></pre>');
    const pre = dom(source, { codeLines: true }).querySelector("pre")!;
    expect(pre.className).toBe("md-code md-lines");
    expect(pre.tabIndex).toBe(0);
    expect(pre.querySelectorAll(".md-ln")).toHaveLength(3);
    expect([...pre.querySelectorAll("[class^=md-]:not(.md-ln)")].map((e) => `${e.className}:${e.textContent}`)).toEqual([
      "md-kw:#include",
      "md-kw:vector",
      "md-kw:int",
      "md-num:42",
      "md-com:// the answer",
      "md-kw:auto",
      'md-str:"a\\"b"',
    ]);
    expect(pre.textContent).toBe('#include <vector>\nint x = 42; // the answer\nauto s = "a\\"b";');
  });

  it("tones each language its own way: Python's #, SQL's -- and any-case keywords, a comment over lines", () => {
    const tones = (source: string) => [...dom(source, { codeLines: true }).querySelectorAll("pre [class^=md-]:not(.md-ln)")].map((e) => `${e.className}:${e.textContent}`);
    expect(tones('```python\ndef f(): # x\n    return """a\nb"""\n```')).toEqual(["md-kw:def", "md-com:# x", "md-kw:return", 'md-str:"""a', 'md-str:b"""']);
    expect(tones("```sql\nSELECT name -- who\nFROM t WHERE id = 'x'\n```")).toEqual(["md-kw:SELECT", "md-com:-- who", "md-kw:FROM", "md-kw:WHERE", "md-str:'x'"]);
    expect(tones("```java\n/* a\n b */ int i;\n```")).toEqual(["md-com:/* a", "md-com: b */", "md-kw:int"]);
  });

  it("keeps code in a language it does not know as it was", () => {
    expect(dom("```text\n1 2 3\n```", { codeLines: true }).innerHTML).toBe('<div class="markdown"><pre class="md-code" data-language="text"><code>1 2 3</code></pre></div>');
  });

  it("lets a phone scroll code sideways inside its box, the tab list too, never the page (320 px), whatever the page's own rules", () => {
    // jsdom has no layout: the rules that keep a 320 px page from scrolling are in the brand's base.css, checked here.
    const css = readFileSync(join(__dirname, "../../../brand/src/base.css"), "utf8").replace(/\s+/g, " ");
    const rule = (selector: string) => new RegExp(`(?:^|[}/]) ?${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{[^}]*\\}`).exec(css)?.[0] ?? "";
    expect(rule(".markdown .md-tabs")).toMatch(/min-width: 0;/);
    expect(rule(".markdown .md-tabs")).toMatch(/max-width: 100%;/);
    expect(rule(".markdown .md-tablist")).toMatch(/overflow-x: auto;/);
    expect(rule(".markdown .md-tablist")).toMatch(/min-width: 0;/);
    // Numbered code never wraps, Learn's `.ln-md pre { white-space: pre-wrap }` (0,1,1) notwithstanding: this rule is
    // (0,3,1). Wrapped, a long line's rest would sit under the numbers, with none of its own.
    const lines = rule(".markdown pre.md-code.md-lines");
    expect(lines).toMatch(/overflow-x: auto;/);
    expect(lines).toMatch(/white-space: pre;/);
    expect(lines).toMatch(/overflow-wrap: normal;/);
    // A tab keeps its own room and colour where the web app's `button.quiet` (0,1,1; its hover 0,3,1) takes a quiet
    // button's sides away and makes it a link: these are (0,2,1) and (0,4,1). Its name never breaks: the list scrolls.
    const tab = rule(".markdown button.md-tab");
    expect(tab).toMatch(/padding: 0 var\(--space-3\);/);
    expect(tab).toMatch(/min-width: 2.75rem;/);
    expect(tab).toMatch(/flex: none;/);
    expect(tab).toMatch(/white-space: nowrap;/);
    expect(tab).toMatch(/color: var\(--text-muted\);/);
    expect(rule(".markdown button.md-tab:hover:not(:disabled)")).toMatch(/text-decoration: none;/);
    // The tab list scrolls, so it clips what is drawn outside a tab: the focus ring is drawn inside.
    expect(rule(".markdown button.md-tab:focus-visible")).toMatch(/outline-offset: -2px;/);
  });
});

// STAGING-FINISH 3D: a page may put its own button beside each fenced block, for that code (a lesson's Run), next to the
// copy button; a block the page gives nothing for is drawn as it was.
describe("a page's own button beside code (codeAction)", () => {
  const CPP = "int main() {\n  return 0;\n}";
  const JAVA = "class Main {}";
  const PY = "print(1 + 2)";
  const copy = { label: "Copy", done: "Copied" };
  const tabs = `\`\`\`cpp\n${CPP}\n\`\`\`\n\`\`\`java\n${JAVA}\n\`\`\`\n\`\`\`python\n${PY}\n\`\`\``;
  /** A Run for every block in a language the judge runs, saying whose code it got; nothing for any other. */
  const asked: CodeText[] = [];
  const run: CodeAction = (code) => {
    asked.push(code);
    return /^(c|cpp|c\+\+|java|python|py)$/.test(code.language) ? (
      <button type="button" className="run" data-code={code.text}>
        Run
      </button>
    ) : null;
  };
  /** What a bar holds, in order: Run and Copy in their group (`md-tabs-acts`) in a set of tabs given a button, as "[Run, Copy]". */
  const bar = (box: Element): string[] =>
    [...box.querySelector(".md-tabs-bar")!.children].map((e) => (e.getAttribute("role") === "tablist" ? "[tabs]" : e.classList.contains("md-tabs-acts") ? `[${[...e.children].map((b) => b.textContent).join(", ")}]` : e.textContent!));
  // The ids useId gives differ from one render to the next: what is compared is the rest.
  const same = (html: string) => html.replace(/ (id|aria-controls|aria-labelledby)="[^"]*"/g, "");

  it("puts it in a bar over a lone block, after the code's language and before the copy button, with the code as it is", () => {
    asked.length = 0;
    const out = dom(`Then:\n\n\`\`\`c++\n${CPP}\n\`\`\``, { codeLines: true, copy, codeAction: run });
    const box = out.querySelector(".markdown > .md-code-box")!;
    expect(box.className).toBe("md-tabs md-code-box");
    expect(bar(box)).toEqual(["C++", "Run", "Copy"]);
    // The code is drawn as it is without the button: numbered and toned, its text exactly the block's.
    const pre = box.querySelector(":scope > pre")!;
    expect(pre.className).toBe("md-code md-lines");
    expect(pre.textContent).toBe(CPP);
    expect(box.querySelector(".run")).toHaveAttribute("data-code", CPP);
    // The page is asked with the block's language as written, and its code.
    expect(new Set(asked.map((c) => JSON.stringify(c)))).toEqual(new Set([JSON.stringify({ language: "c++", text: CPP })]));
    // No corner copy button: in the bar, it does not cover the code's first line on a phone.
    expect(out.querySelector(".md-code-wrap")).toBeNull();
  });

  it("gives a statement's lone block (no numbers, no copy) the bar too, with only the page's button", () => {
    const box = dom(`\`\`\`python\n${PY}\n\`\`\``, { codeAction: run }).querySelector(".md-code-box")!;
    expect(bar(box)).toEqual(["Python", "Run"]);
    expect(box.querySelector("pre")!.outerHTML).toBe(`<pre class="md-code" data-language="python"><code>${PY}</code></pre>`);
  });

  it("draws a block as it was where the page gives nothing for its code", () => {
    for (const source of ["```text\n1 2 3\n```", "```\nplain\n```", "```sql\nSELECT 1;\n```", "Output:\n\n```text\n3\n```"]) {
      for (const props of [{}, { codeLines: true }, { codeLines: true, copy }]) {
        expect(dom(source, { ...props, codeAction: run }).innerHTML, source).toBe(dom(source, props).innerHTML);
      }
    }
    // A set of tabs whose languages the page gives nothing for: the tabs as they were.
    const none: CodeAction = () => null;
    expect(same(dom(tabs, { copy, codeAction: none }).innerHTML)).toBe(same(dom(tabs, { copy }).innerHTML));
  });

  it("asks a set of tabs for the chosen tab's code, and puts its button in the bar beside the copy button, outside the tab list", async () => {
    const user = userEvent.setup();
    const out = dom(tabs, { copy, codeAction: run });
    const set = out.querySelector(".markdown > .md-tabs")!;
    expect(set.classList.contains("md-code-box")).toBe(false);
    // Run and Copy a group, so a narrow page can put the two under the tabs together (code-run.css).
    expect(bar(set)).toEqual(["[tabs]", "[Run, Copy]"]);
    expect(within(screen.getByRole("tablist")).queryByRole("button", { name: "Run" })).toBeNull();
    expect(screen.getByRole("button", { name: "Run" })).toHaveAttribute("data-code", CPP);
    await user.click(screen.getByRole("tab", { name: "Python" }));
    expect(screen.getByRole("button", { name: "Run" })).toHaveAttribute("data-code", PY);
    await user.click(screen.getByRole("tab", { name: "Java" }));
    expect(screen.getAllByRole("button", { name: "Run" })).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Run" })).toHaveAttribute("data-code", JAVA);
    // A tab whose language the page gives nothing for has only the copy button.
    const sql = dom("```cpp\na\n```\n```sql\nb\n```", { copy, codeAction: run });
    await user.click(within(sql).getByRole("tab", { name: "SQL" }));
    expect(bar(sql.querySelector(".md-tabs")!)).toEqual(["[tabs]", "Copy"]);
  });

  it("gives a set one button and a lone block its own, before the code view's chunk is here as after", async () => {
    vi.resetModules();
    const fresh = await import("@parikshaa/brand/markdown");
    const out = render(<fresh.Markdown source={`${tabs}\n\n\`\`\`cpp\nint lone;\n\`\`\``} codeLines copy={copy} codeAction={run} />).container;
    const drawn = () => [within(out).getAllByRole("button", { name: "Run" }).map((b) => b.getAttribute("data-code")), [...out.querySelectorAll(".md-code-box")].map((box) => box.querySelector(".md-code-name")!.textContent), [...out.querySelectorAll(".md-tabs")].map(bar)];
    const before = drawn();
    expect(before.slice(0, 2)).toEqual([[CPP, "int lone;"], ["C++"]]);
    expect(out.querySelector(".md-kw")).toBeNull();
    await act(() => fresh.loadCodeView());
    expect(out.querySelector(".md-kw")).not.toBeNull();
    expect(drawn()).toEqual(before);
  });

  it("tells the page the input the text gives just after a block (as a lesson does: past its caption, before its output)", () => {
    /** The input the page is told for each C++ block, in order. */
    const given = (source: string) => {
      asked.length = 0;
      dom(source, { codeLines: true, copy, codeAction: run });
      return asked.filter((c) => c.language === "cpp").map((c) => c.input);
    };
    const code = `\`\`\`cpp\n${CPP}\n\`\`\``;
    const input = "Input:\n\n```text\n7\n3 4\n```";
    const output = "Output:\n\n```text\n49\n```";
    // As publishing writes it (content-publish.ts lessonBody): the code, its caption, its input, its output.
    expect(given(`${code}\n\n*Example 1, C++.*\n\n${input}\n\n${output}`)).toEqual(["7\n3 4"]);
    // With no caption; in a block of no language; for the second of two blocks one after the other, the one it follows.
    expect(given(`${code}\n\n${input}`)).toEqual(["7\n3 4"]);
    expect(given(`${code}\n\nInput:\n\n\`\`\`\n5\n\`\`\``)).toEqual(["5"]);
    expect(given(`\`\`\`cpp\nint a;\n\`\`\`\n\`\`\`cpp\n${CPP}\n\`\`\`\n\n${input}`)).toEqual([undefined, "7\n3 4"]);
    // None where the text gives none, or gives it otherwise: an output only, two paragraphs before it, a block in a
    // language, the word in bold on a line with the input.
    expect(given(`${code}\n\n*Caption.*\n\n${output}`)).toEqual([undefined]);
    expect(given(`${code}\n\n*Caption.*\n\nMore words.\n\n${input}`)).toEqual([undefined]);
    expect(given(`${code}\n\nInput:\n\n\`\`\`cpp\n7\n\`\`\``)).toEqual([undefined, undefined]);
    expect(given(`${code}\n\n**Input:** 7`)).toEqual([undefined]);
    // Not for a set of tabs: the input after it is one program's, and the set holds several.
    expect(given(`${tabs}\n\n${input}`)).toEqual([undefined]);
    // The page is told only what is there: a block with no input is asked about with its language and code alone.
    expect(Object.keys(asked[0]!)).toEqual(["language", "text"]);
  });

  it("finds nothing for axe with the buttons in a lesson's code", async () => {
    const source = `## Code\n\n\`\`\`cpp\n${CPP}\n\`\`\`\n\n*Example 1, C++.*\n\nOutput:\n\n\`\`\`text\n0\n\`\`\`\n\n${tabs}`;
    const out = dom(source, { headingBase: 1, codeLines: true, copy, codeAction: run });
    expect(out.querySelectorAll(".run")).toHaveLength(2);
    expect(await violations(out)).toEqual([]);
  });
});

describe("headings", () => {
  const tags = (source: string, headingBase?: number) => [...dom(source, headingBase === undefined ? {} : { headingBase }).querySelectorAll("h1, h2, h3, h4, h5, h6")].map((h) => h.tagName);

  it("sits a statement's headings below its page's: # is h3 by default", () => {
    expect(tags("# a\n## b\n### c\n#### d")).toEqual(["H3", "H4", "H5", "H6"]);
  });

  it("makes a lesson's ## sections h2 when the page gives headingBase 1, and stops at h6", () => {
    expect(tags("## Section\n### Part", 1)).toEqual(["H2", "H3"]);
    expect(tags("#### deep", 4)).toEqual(["H6"]);
  });
});

// Plan D10: markers are the page's to draw (Learn's visuals.tsx); without `embeds` they stay text.
describe("pictures and dry runs", () => {
  it("leaves every marker as text without embeds", () => {
    expect(dom("[[img:fork-table]]\n\n[[visual:walk]]\n\nA [[img:dot]] inline.").innerHTML).toBe(
      '<div class="markdown"><p>[[img:fork-table]]</p><p>[[visual:walk]]</p><p>A [[img:dot]] inline.</p></div>',
    );
  });

  it("draws a marker alone in its paragraph as a block, and a picture inside text or a cell as an inline one", () => {
    const media = vi.fn((key: string, inline: boolean) => <span data-key={key} data-inline={String(inline)} />);
    const visual = vi.fn((id: string) => <figure data-visual={id} />);
    const embeds: Embeds = { media, visual };
    const out = dom("[[img:fork-table]]\n\n[[visual:walk]]\n\nSee [[img:dot]] here.\n\n| a |\n|---|\n| [[img:cell]] |", { embeds });
    expect([...out.querySelector(".markdown")!.children].map((e) => e.tagName)).toEqual(["SPAN", "FIGURE", "P", "DIV"]);
    expect(media.mock.calls).toEqual([
      ["fork-table", false],
      ["dot", true],
      ["cell", true],
    ]);
    expect(visual.mock.calls).toEqual([["walk"]]);
  });

  it("leaves markers as text inside code, with a key it cannot be, and a dry run inside text", () => {
    const media = vi.fn(() => <img alt="" />);
    const visual = vi.fn(() => <figure />);
    const out = dom("`[[img:a]]` and [[img:Bad_Key]] and [[visual:walk]] in text\n\n```\n[[img:a]]\n```", { embeds: { media, visual } });
    expect(media).not.toHaveBeenCalled();
    expect(visual).not.toHaveBeenCalled();
    expect(out.querySelector("p")!.textContent).toBe("[[img:a]] and [[img:Bad_Key]] and [[visual:walk]] in text");
  });

  it("draws a dry run's marker as text where the page draws only pictures", () => {
    expect(dom("[[visual:walk]]", { embeds: { media: () => <img alt="" /> } }).innerHTML).toBe('<div class="markdown"><p>[[visual:walk]]</p></div>');
  });
});

// Plan D8: withMarkerAlt splices an alt in for a marker with a backslash before each of ` * _ [ ] ( ) < > # ! |. The
// page draws that character, no backslash, and it opens and closes nothing (marker-alt.test.tsx draws real alts).
describe("escapes", () => {
  const p = (source: string, props: Omit<Parameters<typeof Markdown>[0], "source"> = {}) => dom(source, props).querySelector("p")!.innerHTML;

  it("draws each escaped character as itself, with no backslash, and lets it open nothing", () => {
    const media = vi.fn(() => <img alt="" />);
    expect(p("\\*not em\\* \\_nor this\\_ \\[no link\\](https://example.org/x) \\`no code\\` \\[\\[img:k\\]\\] \\# \\! \\< \\> \\( \\) \\|", { embeds: { media } })).toBe(
      "*not em* _nor this_ [no link](https://example.org/x) `no code` [[img:k]] # ! &lt; &gt; ( ) |",
    );
    expect(media).not.toHaveBeenCalled();
  });

  it("keeps an escaped character from closing: bold, italics and a link's label run on past it", () => {
    expect(p("**a \\* b** and *c \\* d* and _e\\_f_ and [g \\] h](https://example.org/l)")).toBe(
      '<strong>a * b</strong> and <em>c * d</em> and <em>e_f</em> and <a href="https://example.org/l" target="_blank" rel="noopener noreferrer">g ] h</a>',
    );
  });

  it("reads code as written: a backslash in code is a backslash, and an escaped backtick opens no span", () => {
    expect(p("`a\\*b` and \\`x` y")).toBe("<code>a\\*b</code> and `x` y");
  });

  it("leaves a backslash before anything else as it is: a lesson's escape sequences, a backslash before a backslash", () => {
    const text = 'Escape sequences: \\n, \\t, \\" and \\\\ print a newline, a tab, a quote and a backslash (C:\\\\Temp).';
    expect(dom(text).querySelector("p")!.textContent).toBe(text);
  });

  it("draws a power's base and a label shown as text without their escapes", () => {
    expect(p("O\\(n^2\\) and [a\\_b](javascript:x)")).toBe("O(n<sup>2</sup>) and a_b");
  });

  it("draws an escaped # or > at a line's start as text, not a heading or a quote", () => {
    expect(dom("\\# not a heading\n\n\\> not a quote").innerHTML).toBe('<div class="markdown"><p># not a heading</p><p>&gt; not a quote</p></div>');
  });

  it("draws the S0 keyboard lesson's backslash key in bold, as code (it wrote `**Shift + \\**`, which escapes a star now)", () => {
    for (const file of ["s06-keyboard.md", "s06-keyboard.hg.md"]) {
      const source = readFileSync(join(__dirname, "../../../../content/launch/S0/hello-world-in-studio/lesson", file), "utf8");
      const out = dom(source);
      expect(out.innerHTML, file).toContain("<strong>Shift + <code>\\</code></strong>");
      expect(out.textContent, file).not.toContain("*");
    }
  });
});

describe("rich Markdown, as a whole", () => {
  const LESSON = [
    "## Deadlocks",
    "",
    "A deadlock is when every process waits. See [the notes](https://example.org/os).",
    "",
    "> [!STEPS]",
    "> 1. **Mutual exclusion**: one at a time.",
    "> 2. **Circular wait**: a loop.",
    "",
    "| Condition | Break it by |",
    "|---|---|",
    "| Circular wait | one lock order |",
    "",
    "> [!WARNING]",
    "> Locking `A` then `B` in one place and `B` then `A` in another.",
    "",
    "```cpp",
    "lock(a); lock(b);",
    "```",
    "```java",
    "synchronized (a) { synchronized (b) {} }",
    "```",
    "",
    "> [!SUMMARY]",
    "> Break any one condition.",
    "",
    "> **Note:** the old way.",
  ].join("\n");

  it("finds nothing for axe in a lesson with every block", async () => {
    const out = dom(LESSON, { headingBase: 1, codeLines: true, copy: { label: "Copy", done: "Copied" } });
    expect(await violations(out)).toEqual([]);
  });

  it("reads a long line of backticks in time linear in its length (0D: 8,000 backticks and 8,000 letters took 73 s)", () => {
    const ticks = "`".repeat(8000) + "a".repeat(8000);
    for (const source of [ticks, `| ${ticks} | b |\n|---|---|\n| ${ticks} | ${"`|".repeat(8000)} |`, "`a".repeat(50_000), `${"> ".repeat(20_000)}x`]) {
      const started = performance.now();
      act(() => {
        render(<Markdown source={source} />);
      });
      expect(performance.now() - started, source.slice(0, 12)).toBeLessThan(3000);
    }
  });
});

// The small highlighter (brand/src/highlight.ts): one pass, no pattern that backtracks; what it cannot tell, it leaves plain.
describe("the highlighter", () => {
  const tones = (language: string, code: string) => [...dom(`\`\`\`${language}\n${code}\n\`\`\``, { codeLines: true }).querySelectorAll("pre [class^=md-]:not(.md-ln)")].map((e) => `${e.className}:${e.textContent}`);

  it("ends a string left open at its line, and a block comment left open at the code's end", () => {
    expect(tones("cpp", 'cout << "oops;\nint x;')).toEqual(["md-kw:cout", 'md-str:"oops;', "md-kw:int"]);
    expect(tones("java", "int a; /* never closed\nint b;")).toEqual(["md-kw:int", "md-com:/* never closed", "md-com:int b;"]);
  });

  it("reads numbers only where a number starts, keywords only as whole words", () => {
    expect(tones("python", "x1 = 10_000 + 2.5e3\nprint_all = intx")).toEqual(["md-num:10_000", "md-num:2.5e3"]);
    expect(tones("cpp", "long long v = 1e18; // 10^18")).toEqual(["md-kw:long", "md-kw:long", "md-num:1e18", "md-com:// 10^18"]);
  });

  it("knows JavaScript's template strings over lines, and SQL's doubled quote", () => {
    expect(tones("js", "const s = `a\nb`;")).toEqual(["md-kw:const", "md-str:`a", "md-str:b`"]);
    expect(tones("sql", "select 'it''s'")).toEqual(["md-kw:select", "md-str:'it'", "md-str:'s'"]);
  });

  it("reads Bash: a comment only where a word starts, quotes over lines, no escape inside single quotes", () => {
    expect(tones("bash", "n=$# # how many\nif [ $n -gt 2 ]; then echo '\\' \"a\nb\"; fi")).toEqual(["md-com:# how many", "md-kw:if", "md-num:2", "md-kw:then", "md-kw:echo", "md-str:'\\'", 'md-str:"a', 'md-str:b"', "md-kw:fi"]);
  });

  it("takes time linear in the code, however it is broken", () => {
    // The highlighter alone: drawing 50,000 spans is jsdom's time, not the reading's.
    for (const code of ['"'.repeat(200_000), "/*".repeat(100_000), "'\\".repeat(100_000), `${"a".repeat(200_000)} 1${".1".repeat(100_000)}`, '"""'.repeat(60_000), "#".repeat(200_000), "-".repeat(200_000)]) {
      for (const language of ["cpp", "python", "sql", "js", "bash"]) {
        const started = performance.now();
        const lines = highlight(code, family(language));
        expect(performance.now() - started, `${language} ${code.slice(0, 6)}`).toBeLessThan(1000);
        expect(lines.flat().map((p) => (typeof p === "string" ? p : p[1])).join(""), language).toBe(code);
      }
    }
  });

  it("an ordered list goes on from the number it is written with, after a formula or a picture between its parts", () => {
    const { container } = render(<Markdown source={"1. Measure\n2. Add up\n\nThen\n\n3. Divide\n4. Print\n\n- a dot"} />);
    const lists = [...container.querySelectorAll("ol")];
    expect(lists.map((l) => [l.getAttribute("start"), l.children.length])).toEqual([[null, 2], ["3", 2]]);
    expect(container.querySelector("ul")).not.toHaveAttribute("start");
  });
});
