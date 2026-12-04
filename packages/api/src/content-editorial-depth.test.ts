import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { countWords as gateWords, LONG_EDITORIAL_WORDS } from "./content-rules.js";

/**
 * scripts/content-editorial-depth.mjs (tracker 142w; STAGING-FINISH §6.2 item 3; owner decision 11): whether a long
 * DSA editorial's length comes from depth and not from filler. Only a repeated paragraph is an error; the rest are
 * notes, errors with --strict. Its word count and level targets are the gate's own.
 */

type Report = { words: number; errors: string[]; notes: string[]; warnings: string[]; counts: { examples: number; wrong: number; variants: number; proof: boolean; related: boolean } };
type Depth = {
  LONG_TARGETS: Readonly<Record<string, number>>;
  LONG_FLOOR: number;
  DEPTH: Readonly<Record<string, { examples: number; wrong: number; variants: number; proof: boolean }>>;
  countWords(md: string): number;
  countVariants(md: string): number;
  countWrongTurns(md: string): number;
  depthReport(md: string, options?: { level?: string; form?: string; related?: readonly string[]; known?: ReadonlySet<string> | null; full?: boolean }): Report;
  main(argv: readonly string[], out?: (s: string) => void, err?: (s: string) => void): number;
};

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
let depth: Depth;
beforeAll(async () => {
  depth = (await import(new URL("../../../scripts/content-editorial-depth.mjs", import.meta.url).href)) as Depth;
});

/** Prose of about `words` words in which no 8 words repeat: every sentence has its own numbers. */
const prose = (from: number, words: number): string => {
  const paragraphs: string[] = [];
  let sentences: string[] = [];
  let n = 0;
  for (let i = from; n < words; i++) {
    sentences.push(`Line ${i} compares the running count ${i * 3} with the limit ${i * 7} and moves on.`);
    n += 14;
    if (sentences.length === 5) {
      paragraphs.push(sentences.join(" "));
      sentences = [];
    }
  }
  if (sentences.length > 0) paragraphs.push(sentences.join(" "));
  return paragraphs.join("\n\n");
};

/** A long L0 editorial with everything an L0 one needs, at about 3,000 words; `drop` leaves a part out. */
const editorial = (drop: { examples?: boolean; wrong?: boolean; variants?: boolean; related?: boolean; proof?: boolean } = {}) =>
  [
    "## Problem",
    `**Print the token line.** ${prose(1, 120)}`,
    "## Understand The Problem",
    "> **Note:** Ask about the input before you solve.",
    prose(100, 650),
    "## Coming Up With The Solution",
    ...(drop.examples === true
      ? ["**Example 1:** `7` gives `Token 7`.", "**Why this example?** It is the first sample."]
      : [1, 2, 3].flatMap((k) => [`**Example ${k}:** \`${k * 7}\` gives \`Token ${k * 7}\`.`, `**Why this example?** It shows case ${k} of the output, which a careless print gets wrong.`])),
    "### Direct approach",
    prose(200, 900),
    ...(drop.wrong === true ? [] : ["**A wrong turn: print the number first.** It prints `7 Token`.", "**But this gives the wrong answer!** The judge wants the word first."]),
    ...(drop.proof === true ? [] : ["### Proof sketch", prose(300, 250)]),
    "> **Note:** Say the order of the parts aloud.",
    "```cpp\nint main() { return 0; }\n```",
    "## Writing The Solution",
    "[[code-tabs]]",
    prose(400, 280),
    "## Testing / Reflection",
    "[[visual:walk]]",
    "> **Note:** The time complexity is O(1).",
    ...(drop.variants === true ? [] : ["### Solved variants", "#### Variant 1: two tokens on one line", prose(500, 150)]),
    ...(drop.related === true ? [] : ["### Related problems", "- `namaste-board` prints a fixed line too."]),
    prose(600, 600),
  ].join("\n\n");

/** A long L3 editorial with all an L3 one needs (5 examples, 3 wrong turns, a proof, 2 lettered variants), of about `total` words. */
const deep = (total: number) =>
  [
    "## Problem",
    prose(1, 0.04 * total),
    "## Understand The Problem",
    "> **Note:** Ask about the input before you solve.",
    prose(1000, 0.19 * total),
    "## Coming Up With The Solution",
    ...[1, 2, 3, 4, 5].flatMap((k) => [`**Example ${k}:** \`${k * 7}\` gives \`Token ${k * 7}\`.`, `**Why this example?** It shows case ${k}.`]),
    ...[1, 2, 3].flatMap((k) => [`**Wrong turn ${k}: print part ${k} first.**`, "**But this gives the wrong answer!**"]),
    "### Proof sketch",
    prose(2000, 0.45 * total),
    "## Writing The Solution",
    "[[code-tabs]]",
    prose(3000, 0.09 * total),
    "## Testing / Reflection",
    "### Solved variants",
    "**Variant A: two tokens.** One more line.",
    "**Variant B: no token.** Print nothing.",
    "### Related problems",
    "- `namaste-board`",
    prose(4000, 0.22 * total),
  ].join("\n\n");

describe("the editorial depth check", () => {
  it("counts words as the gate does, and holds a long editorial to the gate's level targets", () => {
    const md = editorial();
    expect(depth.countWords(md)).toBe(gateWords(md));
    expect(depth.LONG_TARGETS).toEqual(LONG_EDITORIAL_WORDS);
    expect(depth.DEPTH.L2).toEqual({ examples: 4, wrong: 2, variants: 2, proof: true });
    expect(depth.DEPTH.L0).toMatchObject({ proof: false });
  });

  it("passes an L0 editorial with its examples, wrong turn, variant and related problems", () => {
    const r = depth.depthReport(editorial(), { level: "L0", form: "long", related: ["namaste-board"], known: new Set(["namaste-board"]) });
    expect(r.words).toBeGreaterThanOrEqual(3000);
    expect(r.counts).toEqual({ words: r.words, examples: 3, wrong: 1, variants: 1, proof: true, related: true });
    expect(r.errors).toEqual([]);
    expect(r.notes).toEqual([]);
  });

  it("notes what is missing, by the level's counts", () => {
    const r = depth.depthReport(editorial({ examples: true, wrong: true, variants: true, related: true, proof: true }), { level: "L2", form: "long", related: ["namaste-board", "no-such-slug"], known: new Set(["namaste-board"]) });
    expect(r.errors).toEqual([]);
    expect(r.notes).toEqual([
      expect.stringMatching(/^\d+ words, under 85% of the L2 long target 9500 \(8075\): the gate fails it$/),
      expect.stringMatching(/^step 3 "Coming Up With The Solution": \d+ words, under a third of its share of 4300$/),
      expect.stringMatching(/^step 5 "Testing \/ Reflection": \d+ words, under a third of its share of 2100$/),
      '1 worked examples, L2 needs 4 ("**Example 1:**" ... with "**Why this example?**")',
      '0 wrong turns with their wrong output, L2 needs 2 ("**But this gives the wrong answer!**")',
      'no proof: L2 needs a "### Proof sketch" (why the method is right)',
      '0 solved variants, L2 needs 2 ("#### Variant 1: ..." under "### Solved variants")',
      'no "### Related problems" in step 5',
      "related: no-such-slug is no problem under the content folders",
    ]);
  });

  it("holds length to the gate's line: under 85% of the target a note, from 85% only a warning", () => {
    expect(depth.LONG_FLOOR).toBe(0.85);
    // An L3 editorial at about 9,400 words: over the gate's 9,350, under the 11,000 target.
    const near = depth.depthReport(deep(9400), { level: "L3", form: "long" });
    expect(near.words).toBeGreaterThanOrEqual(9350);
    expect(near.words).toBeLessThan(11000);
    expect(near.counts).toMatchObject({ examples: 5, wrong: 3, variants: 2, proof: true, related: true });
    expect(near.errors).toEqual([]);
    expect(near.notes).toEqual([]);
    expect(near.warnings).toEqual([`${near.words} words, under the L3 long target 11000 (the gate warns; at least 9350 passes)`]);
    const short = depth.depthReport(deep(9000), { level: "L3", form: "long" });
    expect(short.words).toBeLessThan(9350);
    expect(short.notes).toEqual([`${short.words} words, under 85% of the L3 long target 11000 (9350): the gate fails it`]);
    expect(short.warnings).toEqual([]);
    expect(depth.depthReport(deep(11200), { level: "L3", form: "long" })).toMatchObject({ errors: [], notes: [], warnings: [] });
  });

  it("counts variants and wrong turns in the forms EDITORIAL-STYLE §6 names, in English and Hinglish", () => {
    // Lettered and numbered labels, as headings or bold, each label once; a label-less "Variant:" each time.
    expect(depth.countVariants("### Solved variants\n\n**Variant A: min.** x\n\n**Variant B: O(n).** y\n\n**Variant C: print.** z")).toBe(3);
    expect(depth.countVariants("### Hal kiye hue variants\n\n**Variant A: sabse bhaari.** x\n\n**Variant B: counts.** y")).toBe(2);
    expect(depth.countVariants("### Solved variants\n\n#### Variant 1: the circular case\n\n#### Variant 2: no limit")).toBe(2);
    expect(depth.countVariants("### Solved variants\n\n#### Variant: the circular case\n\n#### Variant: no ring")).toBe(2);
    expect(depth.countVariants("**Variant 1: x.** a\n\n**Variant 1: x.** again")).toBe(1);
    // The heading alone counts as 1; a number in it counts as that many.
    for (const h of ["### Solved variants", "### Hal kiye hue variants", "### Hal kiya hua variant", "### Variants, solved", "### Variants, hal ke saath", "### Solved variants (badle hue rules)"]) expect(depth.countVariants(`${h}\n\nText.`), h).toBe(1);
    expect(depth.countVariants("### Teen variants, hal ke saath")).toBe(3);
    expect(depth.countVariants("### Do variants, solve kiye hue")).toBe(2);
    // Not a variant: prose that starts with the word, a heading about variants in general.
    expect(depth.countVariants("**Variant of the idea.** text\n\n### Variants of this problem")).toBe(0);
    // The equal-weight-cart-pairs shape (pilot): 3 lettered variants in both languages.
    const cart = (heading: string) => `## Testing / Reflection\n\n${heading}\n\n**Variant A: minimise the heaviest cart.** x\n\n**Variant B: do it in O(n) with counts.** y\n\n1. Compute.\n\n**Variant C: print the pairs.** z\n\n### Interesting observations`;
    expect([depth.countVariants(cart("### Solved variants")), depth.countVariants(cart("### Hal kiye hue variants"))]).toEqual([3, 3]);
    // The token-number-call shape (pilot): a wrong approach and other wrong turns, named the same in both languages.
    expect(depth.countWrongTurns("### A wrong approach: let print add the spaces\n\ntext\n\n### Other wrong turns, and what they print")).toBe(2);
    expect(depth.countWrongTurns("### Galat approach: print ko spaces lagane do\n\ntext\n\n### Aur galat mod, aur wo kya chhapte hain")).toBe(2);
    expect(depth.countWrongTurns("**Galat tareeke 2: pehle number.** x")).toBe(1);
  });

  it("errs on a paragraph written twice, and notes phrases repeated to fill space", () => {
    const twice = "We keep the count in a long variable because the total of many tokens can pass the int limit.";
    const r = depth.depthReport(editorial().replace("## Writing The Solution", `${twice}\n\n## Writing The Solution`).replace("## Testing / Reflection", `## Testing / Reflection\n\n${twice}`), { level: "L0", form: "long" });
    expect(r.errors).toEqual([expect.stringMatching(/^paragraph on line \d+ repeats the one on line \d+: "We keep the count in a long variable/)]);
    // A short paragraph twice (an answer line) is not an error, nor a marker every wrong turn repeats.
    expect(depth.depthReport(`${editorial()}\n\nThe answer is \`ALL OK\`.\n\nThe answer is \`ALL OK\`.`, { level: "L0", form: "long" }).errors).toEqual([]);
    const filler = Array.from({ length: 8 }, (_, i) => `It is important to remember that the answer must always be checked carefully, case ${i}.`).join("\n\n");
    const padded = depth.depthReport(editorial().replace("## Writing The Solution", `${filler}\n\n## Writing The Solution`), { level: "L0", form: "long" });
    expect(padded.notes).toEqual([expect.stringMatching(/^repeated 8-word phrases: [\d.]+% of the text \(at most 3%, no phrase 6 times\); most: "[a-z ]+" ×8, /)]);
    // An array written out is data, not a repeated phrase.
    const data = Array.from({ length: 8 }, () => "`0 0 0 0 0 0 0 0 0 0`").join("\n\n");
    expect(depth.depthReport(`${editorial()}\n\n${data}`, { level: "L0", form: "long" }).notes).toEqual([]);
  });

  it("reads the Hinglish markers and the near forms a draft may use", () => {
    const hg = [
      "## Samasya",
      "**Udaharan 1:** `7`.",
      "**Kyun ye example?** Pehla sample hai.",
      "**Par ye galat jawab deta hai!** Judge pehle shabd chahta hai.",
      "**Wrong way 1: number first.** It prints `7 Token`.",
      "**Wrong way 2: the order of the swap.** It loops for ever.",
      "### Proof ka khaka",
      "### Hal kiye hue variants",
      "#### Variant 1: do token",
      "#### Variant 2: teen token",
      "### Jude hue problems",
    ].join("\n\n");
    const r = depth.depthReport(hg, { level: "L2", form: "standard" });
    expect(r.counts).toMatchObject({ examples: 1, wrong: 2, variants: 2, proof: true, related: true });
    // A standard editorial gets only the repeat checks, unless asked for all.
    expect(r.notes).toEqual([]);
    expect(depth.depthReport("**A solved variant.** Two groups of 5 digits.\n\n### Two variants, solved", { level: "L1", full: true }).counts.variants).toBe(2);
  });
});

describe("the command", () => {
  let dir: string;
  beforeAll(() => {
    dir = mkdtempSync(join(tmpdir(), "editorial-depth-"));
    const item = (slug: string, over: Record<string, unknown>) => {
      mkdirSync(join(dir, slug), { recursive: true });
      writeFileSync(join(dir, slug, "item.json"), JSON.stringify({ schema: "parikshaa.content/dsa-problem@1", slug, level: "L0", editorial_length: { form: "long", target_words: 3000 }, related: ["namaste-board"], ...over }));
    };
    item("token-line", { editorial: { $file: "editorial.md" }, translations: { "hi-Latn": { editorial: { $file: "editorial.hg.md" } } } });
    writeFileSync(join(dir, "token-line", "editorial.md"), editorial());
    writeFileSync(join(dir, "token-line", "editorial.hg.md"), editorial().replace("**Why this example?**", "**Kyun ye example?**"));
    item("namaste-board", { editorial: editorial({ variants: true }), related: ["token-line", "gone-slug"] });
    // An L3 long editorial at about 9,400 words: the gate passes it with a warning, so --strict does too.
    item("window-letters", { level: "L3", editorial: deep(9400), related: ["namaste-board"] });
  });
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  const run = (...argv: string[]) => {
    let out = "";
    let err = "";
    const code = depth.main(
      argv,
      (s) => (out += s),
      (s) => (err += s),
    );
    return { code, out, err };
  };

  it("reads each item in each language, prints notes, and fails nothing without --strict", () => {
    const r = run(dir);
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/^PASS .*token-line\/item\.json \(L0 long; en \d+ words, hi-Latn \d+ words\)$/m);
    expect(r.out).toMatch(/^NOTE .*namaste-board\/item\.json/m);
    expect(r.out).toContain('note: en: 0 solved variants, L0 needs 1 ("#### Variant 1: ..." under "### Solved variants")');
    expect(r.out).toContain("note: en: related: gone-slug is no problem under the content folders");
    expect(r.out).toMatch(/^NOTE .*window-letters\/item\.json \(L3 long; en \d+ words\)\n  warning: en: \d+ words, under the L3 long target 11000 \(the gate warns; at least 9350 passes\)$/m);
    expect(r.out).toContain("3 editorials: 1 pass, 2 with notes, 0 fail\n");
  });

  it("fails a note with --strict, gives JSON, and refuses a bad call", () => {
    const strict = run(dir, "--strict");
    expect(strict.code).toBe(1);
    expect(strict.out).toContain("error: en: 0 solved variants");
    // A length from 85% of the target stays a warning: the item is not failed.
    expect(strict.out).toMatch(/^NOTE .*window-letters\/item\.json/m);
    expect(strict.out).not.toMatch(/error: en: \d+ words/);
    expect(strict.out).toContain("3 editorials: 1 pass, 1 with notes, 1 fail (strict)\n");
    expect(run(join(dir, "window-letters"), "--strict").code).toBe(0);
    const json = JSON.parse(run(dir, "--json").out) as { reports: { slug: string; verdict: string; languages: { lang: string }[] }[] };
    expect(json.reports.map((r) => [r.slug, r.verdict, r.languages.map((l) => l.lang)])).toEqual([
      ["namaste-board", "NOTE", ["en"]],
      ["token-line", "PASS", ["en", "hi-Latn"]],
      ["window-letters", "NOTE", ["en"]],
    ]);
    expect(run("--level", "L9", dir)).toMatchObject({ code: 2, err: expect.stringMatching(/^--level takes L0, L1, L2, L3 or L4\nusage: /) });
    expect(run(join(dir, "missing"))).toMatchObject({ code: 2, err: expect.stringContaining("missing: not found") });
    expect(run().code).toBe(2);
  });

  it("finds no repeated paragraph in S0's launch editorials", () => {
    const r = run(join(ROOT, "content", "launch", "S0"));
    expect(r.code).toBe(0);
    expect(r.out).toMatch(/\d+ editorials: \d+ pass, \d+ with notes, 0 fail\n$/);
  });
});
