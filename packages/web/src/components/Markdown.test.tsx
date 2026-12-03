import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Markdown } from "@parikshaa/brand/markdown";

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
      '<code>n &lt;= 10<sup>5</sup></code>, <strong>k</strong>, <em>x</em>, 2<sup>31</sup>, <a href="https://example.com" target="_blank" rel="noopener noreferrer">doc</a>',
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

  it("draws what has no table exactly as before", () => {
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
      '<div class="markdown"><p>Given <code>nums</code>, return <strong>two</strong> indices.</p><h5>Constraints</h5><ul><li><code>2 &lt;= n &lt;= 10<sup>4</sup></code> and more</li></ul><ol><li>first</li></ol><blockquote>a | b quote</blockquote><hr><pre class="md-code"><code>a | b\n|---|</code></pre><p>x | y on one line</p></div>',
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
    expect(html("```js\nlet x = 1;")).toBe('<div class="markdown"><pre class="md-code" data-language="js"><code>let x = 1;</code></pre></div>');
  });

  it("reads four backticks or tildes, a fence with more after its language, or an indented heading as text", () => {
    expect(html("````")).toBe('<div class="markdown"><p>````</p></div>');
    expect(html("~~~~")).toBe('<div class="markdown"><p>~~~~</p></div>');
    expect(html("ok\n```python3.11\nx = 1\n```")).toBe('<div class="markdown"><p>ok</p><p>```python3.11 x = 1</p><pre class="md-code"><code></code></pre></div>');
    expect(html("text\n  ## an indented heading")).toBe('<div class="markdown"><p>text</p><p>## an indented heading</p></div>');
    // A heading with a line separator in it: `.` stops at U+2028, so it was no heading, and yet it opened one.
    expect(html("# a b")).toBe('<div class="markdown"><p># a b</p></div>');
  });

  it("reads triple backticks in the middle of a line as inline code, or as text when they do not close", () => {
    expect(html("Use ```x``` here")).toBe('<div class="markdown"><p>Use <code>x</code> here</p></div>');
    expect(html("Write ``` here, then:\n\n```\ncode\n```")).toBe('<div class="markdown"><p>Write ``` here, then:</p><pre class="md-code"><code>code</code></pre></div>');
  });

  it("finishes every text, however it is made: random lines of the characters that start blocks", () => {
    const tokens = ["`", "```", "~~~", "|", "|---|", ">", "-", "*", "#", "## ", "1", ".", "[", "]", "!", "\n", "\n", "\r\n", " ", "  ", "\t", " ", "a", "b", "x y"];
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
