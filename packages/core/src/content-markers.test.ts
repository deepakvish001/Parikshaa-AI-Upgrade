import { describe, expect, it } from "vitest";
import * as browser from "./browser.js";
import {
  CODE_TABS_MARKER,
  IMG_MARKER,
  markdownEscaped,
  splitMarkers,
  VISUAL_MARKER,
  withMarkerAlt,
  type MarkerPart,
  type MarkerSources,
} from "./content-markers.js";
import * as server from "./index.js";

/**
 * The content markers (plan D8): found outside code only, and turned into escaped alt text for every reader that does
 * not draw them (D9, VF17, VS17), so no raw `[[visual:…]]` or `[[img:…]]` ever reaches one.
 */

const RAW = /\[\[(visual|img):/;

const SOURCES: MarkerSources = {
  visuals: [
    { key: "two-pointers", alt: { en: "Two pointers walk in from both ends.", "hi-Latn": "Do pointers dono sire se andar aate hain." } },
    { key: "english-only", alt: { en: "Only in English." } },
  ],
  media: [{ key: "fig-a", alt: { en: "A square", "hi-Latn": "Ek square" } }],
};

const joined = (parts: readonly MarkerPart[]) => parts.map((p) => p.text).join("");

describe("the marker patterns", () => {
  it("match a well-named marker and capture its name, and nothing that breaks the rules", () => {
    const md = "[[visual:two-pointers]] [[img:fig-a]] [[code-tabs]] [[visual:Bad_Id]] [[img:]] [[visual:x]";
    expect([...md.matchAll(VISUAL_MARKER)].map((m) => m[1])).toEqual(["two-pointers"]);
    expect([...md.matchAll(IMG_MARKER)].map((m) => m[1])).toEqual(["fig-a"]);
    expect(md.match(CODE_TABS_MARKER)).toEqual(["[[code-tabs]]"]);
    expect("[[img:a-very-long-key-that-goes-past-forty-characters-x]]".match(IMG_MARKER)).toBeNull();
  });
});

describe("splitMarkers", () => {
  it("gives text and markers in order, and the pieces joined give the Markdown back", () => {
    const md = "## Approach\n\n[[visual:two-pointers]]\n\nSee [[img:fig-a]] here.\n\n[[code-tabs]]\n";
    const parts = splitMarkers(md);
    expect(parts).toEqual([
      { kind: "text", text: "## Approach\n\n" },
      { kind: "visual", id: "two-pointers", text: "[[visual:two-pointers]]" },
      { kind: "text", text: "\n\nSee " },
      { kind: "img", key: "fig-a", text: "[[img:fig-a]]" },
      { kind: "text", text: " here.\n\n" },
      { kind: "code-tabs", text: "[[code-tabs]]" },
      { kind: "text", text: "\n" },
    ]);
    expect(joined(parts)).toBe(md);
  });

  it("gives nothing for nothing, and one text for Markdown without a marker", () => {
    expect(splitMarkers("")).toEqual([]);
    expect(splitMarkers("No markers, but [a link](https://example.com).")).toEqual([{ kind: "text", text: "No markers, but [a link](https://example.com)." }]);
  });

  it("finds a marker whose name breaks the rules, by the name as written", () => {
    expect(splitMarkers("[[visual:Bad Id]]")).toEqual([{ kind: "visual", id: "Bad Id", text: "[[visual:Bad Id]]" }]);
  });

  it("leaves a marker inside code as text: a fenced block (``` or ~~~, closed or not) and an inline span", () => {
    const cases = [
      "```cpp\n// [[visual:two-pointers]]\n```\n",
      "~~~\n[[img:fig-a]]\n~~~\n",
      "````md\n```\n[[visual:two-pointers]]\n```\n````\n",
      "Write `[[img:fig-a]]` to show a picture.",
      "Two ticks: ``a ` [[visual:two-pointers]] ``.",
      "```\nnever closed\n[[visual:two-pointers]]\n",
    ];
    for (const md of cases) expect(splitMarkers(md), md).toEqual([{ kind: "text", text: md }]);
  });

  it("reads a backtick that nothing closes, and a span cut by a blank line, as plain text", () => {
    expect(splitMarkers("A lone ` tick, then [[img:fig-a]].").map((p) => p.kind)).toEqual(["text", "img", "text"]);
    expect(splitMarkers("`open\n\n[[img:fig-a]]\n\nclose`").map((p) => p.kind)).toEqual(["text", "img", "text"]);
    // After a closed fence, markers count again.
    expect(splitMarkers("```\ncode\n```\n\n[[visual:two-pointers]]").map((p) => p.kind)).toEqual(["text", "visual"]);
  });

  it("runs in time linear in the text, whatever its backticks", () => {
    const md = `${Array.from({ length: 2000 }, (_, i) => "`".repeat((i % 50) + 1)).join(" x ")}\n\n[[img:fig-a]]`;
    const started = performance.now();
    expect(splitMarkers(md).at(-1)).toEqual({ kind: "img", key: "fig-a", text: "[[img:fig-a]]" });
    expect(performance.now() - started).toBeLessThan(500);
  });
});

describe("markdownEscaped", () => {
  it("puts a backslash before each of D8's characters but the backslash, on one line", () => {
    expect(markdownEscaped("\\ ` * _ [ ] ( ) < > # ! |")).toBe("\\ \\` \\* \\_ \\[ \\] \\( \\) \\< \\> \\# \\! \\|");
    expect(markdownEscaped("  Two\n\nlines\tand  spaces  ")).toBe("Two lines and spaces");
    expect(markdownEscaped("Plain words, 3 - 2 = 1.")).toBe("Plain words, 3 - 2 = 1.");
  });

  it("keeps a backslash one backslash, as the brand Markdown reads it, and spaces one at the end from what follows", () => {
    // The brand Markdown reads the `\` before `\*` as itself, then `\*` as a star: `a\*` again.
    expect(markdownEscaped("a\\*")).toBe("a\\\\*");
    expect(markdownEscaped('Escape \\n, \\" and \\\\ as written')).toBe('Escape \\n, \\" and \\\\ as written');
    expect(markdownEscaped("ends in \\")).toBe("ends in \\ ");
  });
});

describe("withMarkerAlt", () => {
  it("turns a marker alone in its paragraph into a paragraph of its alt, in the language asked", () => {
    const md = "Intro.\n\n[[visual:two-pointers]]\n\nAfter.";
    expect(withMarkerAlt(md, SOURCES, "en")).toBe("Intro.\n\nTwo pointers walk in from both ends.\n\nAfter.");
    expect(withMarkerAlt(md, SOURCES, "hi-Latn")).toBe("Intro.\n\nDo pointers dono sire se andar aate hain.\n\nAfter.");
  });

  it("falls back to English, then to the language there is; takes a plain string alt and a visual named by id", () => {
    expect(withMarkerAlt("[[visual:english-only]]", SOURCES, "hi-Latn")).toBe("Only in English.");
    expect(withMarkerAlt("[[visual:hg]]", { visuals: [{ key: "hg", alt: { en: " ", "hi-Latn": "Sirf Hinglish." } }] }, "en")).toBe("Sirf Hinglish.");
    expect(withMarkerAlt("[[visual:dry]]", { visuals: [{ id: "dry", alt: "One string." }] }, "en")).toBe("One string.");
  });

  it("puts a picture's alt in its place inside text, a table cell's pipe escaped", () => {
    const md = "| Option | Figure |\n| --- | --- |\n| A | [[img:fig-a]] |";
    const pipe: MarkerSources = { visuals: [], media: [{ key: "fig-a", alt: "a | b" }] };
    expect(withMarkerAlt(md, SOURCES, "hi-Latn")).toBe("| Option | Figure |\n| --- | --- |\n| A | Ek square |");
    expect(withMarkerAlt(md, pipe, "en")).toBe("| Option | Figure |\n| --- | --- |\n| A | a \\| b |");
  });

  it("turns a marker that names nothing, or breaks the rules, into nothing: never a raw marker", () => {
    expect(withMarkerAlt("A\n\n[[visual:gone]]\n\nB", SOURCES, "en")).toBe("A\n\n\n\nB");
    expect(withMarkerAlt("See [[img:missing]].", SOURCES, "en")).toBe("See .");
    expect(withMarkerAlt("[[visual:Bad_Id]][[img:]]", { visuals: [{ key: "Bad_Id", alt: "x" }] }, "en")).toBe("");
    // No pictures given: every picture marker names nothing.
    expect(withMarkerAlt("[[img:fig-a]]", { visuals: [] }, "en")).toBe("");
  });

  it("escapes a malicious alt, so it opens no marker, link, emphasis, heading, quote, table cell or code", () => {
    const evil = "[[img:secret]] [x](javascript:alert(1)) **bold** <script> # h > q | `c` \\";
    const out = withMarkerAlt("[[visual:evil]]", { visuals: [{ key: "evil", alt: evil }], media: [{ key: "secret", alt: "hidden picture" }] }, "en");
    expect(out).toBe("\\[\\[img:secret\\]\\] \\[x\\]\\(javascript:alert\\(1\\)\\) \\*\\*bold\\*\\* \\<script\\> \\# h \\> q \\| \\`c\\` \\ ");
    expect(out).not.toMatch(RAW);
    expect(out).not.toContain("hidden picture");
    expect(withMarkerAlt("[[visual:evil]]", { visuals: [{ key: "evil", alt: "line one\n\n# not a heading" }] }, "en")).toBe("line one \\# not a heading");
  });

  it("leaves code, [[code-tabs]] and Markdown without markers as written", () => {
    const md = "[[code-tabs]]\n\n```cpp\nint a[[maybe_unused]] = 0; // [[visual:two-pointers]]\n```\n\nInline `[[img:fig-a]]`.";
    expect(withMarkerAlt(md, SOURCES, "en")).toBe(md);
    const plain = "No marker here.";
    expect(withMarkerAlt(plain, SOURCES, "en")).toBe(plain);
  });

  it("takes the first alt given for a name", () => {
    expect(withMarkerAlt("[[visual:a]]", { visuals: [{ key: "a", alt: "first" }, { id: "a", alt: "second" }] }, "en")).toBe("first");
  });

  it("leaves no raw visual or picture marker outside code in an editorial", () => {
    const editorial = [
      "## Idea",
      "",
      "[[visual:two-pointers]]",
      "",
      "Compare [[img:fig-a]] with [[img:fig-b]].",
      "",
      "- a list item [[visual:gone]]",
      "> a quote [[visual:english-only]]",
      "",
      "```python",
      "print(1)",
      "```",
    ].join("\n");
    const out = withMarkerAlt(editorial, SOURCES, "hi-Latn");
    expect(out).not.toMatch(RAW);
    expect(out).toContain("Do pointers dono sire se andar aate hain.");
    expect(out).toContain("Compare Ek square with .");
    expect(out).toContain("> a quote Only in English.");
  });
});

describe("the module's entries", () => {
  it("are on index.ts and browser.ts alike, so the API, the web and the console share them", () => {
    expect(server.withMarkerAlt).toBe(withMarkerAlt);
    expect(browser.withMarkerAlt).toBe(withMarkerAlt);
    expect(browser.splitMarkers).toBe(splitMarkers);
    expect(browser.VISUAL_MARKER).toBe(VISUAL_MARKER);
  });
});
