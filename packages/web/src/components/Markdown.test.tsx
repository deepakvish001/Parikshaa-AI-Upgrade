import { render } from "@testing-library/react";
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
    // What learners saw before: the table as one paragraph of pipes.
    expect(html("| Step | Note |\n| --- | --- |\n| call |  |")).toBe('<div class="markdown"><p>| Step | Note | | --- | --- | | call |  |</p></div>');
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
