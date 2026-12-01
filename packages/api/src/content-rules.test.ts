import { describe, expect, it } from "vitest";
import { contentTypeOf, readBundle } from "./content-bundle.js";
import { countWords, HANDS_ON_TESTS_REQUIRED, handsOnShortfall, L0_EDITORIAL_HEADING, L0_EDITORIAL_WORDS, ruleProblems } from "./content-rules.js";
import { dsaItem, lessonItem, mcqItem, sqlItem } from "./testing/content-fixtures.js";
import { samplesZip } from "./testing/samples.js";

/**
 * Gate 2 after the move (plan P02a, D15, VF15): the visual rules now live in
 * `content-visual-rules.ts` and the MCQ-picture rule in `content-media-refs.ts`,
 * and `ruleProblems()` only calls them. These are the results the rules gave
 * before the move, message for message and in the same order, so no author sees
 * a different report because of it.
 */

const dsa = dsaItem();
const lesson = lessonItem();
/** What the fixture lesson's hands-on task (3 tests, no groups) lacks. */
const SHORT_THREE = 'a task needs at least 8 tests, 2 or more each of samples, minimal, boundary, edge (its "group"), and 1 hidden; it has 3/8 tests, samples 0/2, minimal 0/2, boundary 0/2, edge 0/2';
/** An English item with no translation, while nothing requires one (F1 §3.6). */
const ONE_LANGUAGE = "only English: Learn shows English to every learner";

describe("gate 2 after the visual and picture rules moved out", () => {
  it("names a [[visual:id]] with no visual, after the editorial's other problems", () => {
    expect(ruleProblems("dsa-problem", { ...dsa, editorial: dsa.editorial.replace("[[code-tabs]]", "[[visual:missing]]") })).toEqual({
      errors: ["editorial: [[code-tabs]] missing (where the reference code goes)", "editorial: [[visual:missing]] has no visual with that id"],
      warnings: [ONE_LANGUAGE],
    });
    // An SQL editorial has no visuals of its own, so any marker in it is unknown.
    const sql = sqlItem();
    expect(ruleProblems("sql-problem", { ...sql, editorial: sql.editorial.replace("## Testing / Reflection", "## Testing / Reflection\n\n[[visual:x]]") })).toEqual({
      errors: ["editorial: [[visual:x]] has no visual with that id"],
      warnings: [ONE_LANGUAGE],
    });
  });

  it("wants a dry-run visual and its marker in a DSA editorial, after the step-2 headings", () => {
    expect(ruleProblems("dsa-problem", { ...dsa, visuals: [] })).toEqual({
      errors: ["editorial: [[visual:walk]] has no visual with that id", "visuals: at least one dry-run visual"],
      warnings: [ONE_LANGUAGE],
    });
    expect(ruleProblems("dsa-problem", { ...dsa, editorial: dsa.editorial.replace("[[visual:walk]]", "").replace("### Optimal", "### Better") })).toEqual({
      errors: ['editorial: "### Optimal" missing in step 2', "editorial: no [[visual:...]] marker"],
      warnings: [ONE_LANGUAGE],
    });
    expect(ruleProblems("dsa-problem", { ...dsa, visuals: [{ ...dsa.visuals[0], kind: "diagram" }] })).toEqual({ errors: ["visuals: at least one dry-run visual"], warnings: [ONE_LANGUAGE] });
  });

  it("wants alt text on a lesson section's visual, after the hands-on rules", () => {
    const item = { ...lesson, hands_on: [lesson.hands_on[0], lesson.hands_on[0]], sections: lesson.sections.map((s, i) => (i === 1 ? { ...s, visual: { kind: "diagram", alt: "too short" } } : s)) };
    expect(ruleProblems("lesson", item)).toEqual({
      errors: ["hands_on: ids repeat", "sections: a visual needs alt text"],
      warnings: [
        "sections: 893 words, under the 1,200 aim",
        `hands_on add-two: ${SHORT_THREE}`,
        `hands_on add-two: ${SHORT_THREE}`,
        ONE_LANGUAGE,
      ],
    });
  });

  it("still refuses an MCQ with pictures (MCQ_IMAGES_PASS), after its other problems", () => {
    expect(ruleProblems("mcq", mcqItem({ correct: 4, images: [{ file: "chart.png", alt: "Sales of the stall by month." }] }))).toEqual({
      errors: [
        "correct is past the last option",
        "images: pictures in an upload are not taken yet (the platform does not store them from a bundle); write the question without one, or add it in the console after publishing",
      ],
      warnings: [ONE_LANGUAGE],
    });
  });

  it("passes the fixtures and every sample, as before", () => {
    expect(HANDS_ON_TESTS_REQUIRED).toBe(false);
    for (const [type, item] of [["dsa-problem", dsa], ["sql-problem", sqlItem()], ["mcq", mcqItem()], ["lesson", lesson]] as const) expect(ruleProblems(type, item).errors, type).toEqual([]);
    const bundle = readBundle(samplesZip());
    expect(bundle.items).toHaveLength(61);
    for (const b of bundle.items) {
      const type = contentTypeOf(b.item);
      expect(type, b.file).not.toBeNull();
      expect(ruleProblems(type!, b.item, { assets: bundle.assets, file: b.file }).errors, b.file).toEqual([]);
    }
  });
});

describe("an L0 problem's editorial (DSA-CP §5d, §16 #15)", () => {
  // Step 2's brute → optimal walk made into the one direct approach.
  const direct = (heading: string) => dsa.editorial.replace(/### Brute force\n\n[^\n]*\n\n### Optimal/, `### ${heading}`);
  const l0 = (over: Record<string, unknown>) => dsaItem({ level: "L0", ...over });
  const hinglishHeadings = (md: string) =>
    md
      .replace("## Problem", "## Samasya")
      .replace("## Understand The Problem", "## Samasya samjho")
      .replace("## Coming Up With The Solution", "## Hal tak pahuncho")
      .replace("## Writing The Solution", "## Code likho")
      .replace("## Testing / Reflection", "## Jaancho aur seekho");

  it("takes one direct approach in step 2, and only the optimal approach", () => {
    expect(ruleProblems("dsa-problem", l0({ editorial: direct(L0_EDITORIAL_HEADING.en!), approaches: [dsa.approaches[1]] })).errors).toEqual([]);
    // The brute → optimal walk is still taken.
    expect(ruleProblems("dsa-problem", l0({})).errors).toEqual([]);
    // In Hinglish, the heading is the Hinglish one.
    expect(ruleProblems("dsa-problem", l0({ text_language: "hi-Latn", editorial: hinglishHeadings(direct("Seedha tareeka")) })).errors).toEqual([]);
  });

  it("still wants the walk from an L1 problem, and names the L0 heading when an L0 one has neither", () => {
    expect(ruleProblems("dsa-problem", dsaItem({ editorial: direct(L0_EDITORIAL_HEADING.en!) })).errors).toEqual(['editorial: "### Brute force" missing in step 2', 'editorial: "### Optimal" missing in step 2']);
    expect(ruleProblems("dsa-problem", dsaItem({ approaches: [dsa.approaches[1]] })).errors).toEqual(["approaches: no brute"]);
    expect(ruleProblems("dsa-problem", l0({ editorial: direct("Some way") })).errors).toEqual([
      'editorial: "### Brute force" missing in step 2 (an L0 editorial may have one "### Direct approach" instead)',
      'editorial: "### Optimal" missing in step 2 (an L0 editorial may have one "### Direct approach" instead)',
    ]);
  });

  it("is held to 800 words, below a higher target of its own", () => {
    const words = countWords(dsa.editorial);
    expect(ruleProblems("dsa-problem", l0({ editorial_length: { form: "standard", target_words: 1500 } })).errors).toEqual([`editorial: ${words} words, below 85% of the L0 target ${L0_EDITORIAL_WORDS}`]);
    // A lower target of its own holds as it is; an L1 problem keeps its own.
    expect(ruleProblems("dsa-problem", l0({ editorial_length: { form: "standard", target_words: words } })).errors).toEqual([]);
    expect(ruleProblems("dsa-problem", dsaItem({ editorial_length: { form: "standard", target_words: 1500 } })).errors).toEqual([`editorial: ${words} words, below 85% of the target 1500`]);
  });
});

describe("a hands-on task's tests by group (VF29)", () => {
  const tests = (groups: Record<string, number>, hidden = true) =>
    Object.entries(groups).flatMap(([group, n]) => Array.from({ length: n }, (_, i) => ({ id: `${group}-${i}`, input: `${i}\n`, expected: `${i}\n`, hidden: hidden && group !== "samples", group })));
  const withTests = (t: ReturnType<typeof tests>) => ({ ...lesson, hands_on: [{ ...lesson.hands_on[0], tests: t }] });
  const report = (t: ReturnType<typeof tests>) => ruleProblems("lesson", withTests(t));

  it("takes 8 tests with 2 or more each of samples, minimal, boundary and edge, and 1 hidden", () => {
    expect(handsOnShortfall(tests({ samples: 2, minimal: 2, boundary: 2, edge: 2 }))).toBeNull();
    const r = report(tests({ samples: 2, minimal: 2, boundary: 2, edge: 2, random: 3 }));
    expect(r.errors).toEqual([]);
    expect(r.warnings.filter((w) => w.startsWith("hands_on"))).toEqual([]);
  });

  it("names the group that is short, as a warning while HANDS_ON_TESTS_REQUIRED is off", () => {
    const r = report(tests({ samples: 2, minimal: 2, boundary: 1, edge: 3 }));
    expect(r.errors).toEqual([]);
    expect(r.warnings).toContain('hands_on add-two: a task needs at least 8 tests, 2 or more each of samples, minimal, boundary, edge (its "group"), and 1 hidden; it has boundary 1/2');
    expect(handsOnShortfall(tests({ samples: 3, minimal: 2, boundary: 2, edge: 2 }, false))).toBe('a task needs at least 8 tests, 2 or more each of samples, minimal, boundary, edge (its "group"), and 1 hidden; it has no hidden test');
    expect(handsOnShortfall(tests({ samples: 2, minimal: 2, boundary: 2 }))).toBe('a task needs at least 8 tests, 2 or more each of samples, minimal, boundary, edge (its "group"), and 1 hidden; it has 6/8 tests, edge 0/2');
  });
});
