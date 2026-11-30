import { describe, expect, it } from "vitest";
import { contentTypeOf, readBundle } from "./content-bundle.js";
import { ruleProblems } from "./content-rules.js";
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

describe("gate 2 after the visual and picture rules moved out", () => {
  it("names a [[visual:id]] with no visual, after the editorial's other problems", () => {
    expect(ruleProblems("dsa-problem", { ...dsa, editorial: dsa.editorial.replace("[[code-tabs]]", "[[visual:missing]]") })).toEqual({
      errors: ["editorial: [[code-tabs]] missing (where the reference code goes)", "editorial: [[visual:missing]] has no visual with that id"],
      warnings: [],
    });
    // An SQL editorial has no visuals of its own, so any marker in it is unknown.
    const sql = sqlItem();
    expect(ruleProblems("sql-problem", { ...sql, editorial: sql.editorial.replace("## Testing / Reflection", "## Testing / Reflection\n\n[[visual:x]]") })).toEqual({
      errors: ["editorial: [[visual:x]] has no visual with that id"],
      warnings: [],
    });
  });

  it("wants a dry-run visual and its marker in a DSA editorial, after the step-2 headings", () => {
    expect(ruleProblems("dsa-problem", { ...dsa, visuals: [] })).toEqual({
      errors: ["editorial: [[visual:walk]] has no visual with that id", "visuals: at least one dry-run visual"],
      warnings: [],
    });
    expect(ruleProblems("dsa-problem", { ...dsa, editorial: dsa.editorial.replace("[[visual:walk]]", "").replace("### Optimal", "### Better") })).toEqual({
      errors: ['editorial: "### Optimal" missing in step 2', "editorial: no [[visual:...]] marker"],
      warnings: [],
    });
    expect(ruleProblems("dsa-problem", { ...dsa, visuals: [{ ...dsa.visuals[0], kind: "diagram" }] })).toEqual({ errors: ["visuals: at least one dry-run visual"], warnings: [] });
  });

  it("wants alt text on a lesson section's visual, after the hands-on rules", () => {
    const item = { ...lesson, hands_on: [lesson.hands_on[0], lesson.hands_on[0]], sections: lesson.sections.map((s, i) => (i === 1 ? { ...s, visual: { kind: "diagram", alt: "too short" } } : s)) };
    expect(ruleProblems("lesson", item)).toEqual({
      errors: ["hands_on: ids repeat", "sections: a visual needs alt text"],
      warnings: ["sections: 893 words, under the 1,200 aim"],
    });
  });

  it("still refuses an MCQ with pictures (MCQ_IMAGES_PASS), after its other problems", () => {
    expect(ruleProblems("mcq", mcqItem({ correct: 4, images: [{ file: "chart.png", alt: "Sales of the stall by month." }] }))).toEqual({
      errors: [
        "correct is past the last option",
        "images: pictures in an upload are not taken yet (the platform does not store them from a bundle); write the question without one, or add it in the console after publishing",
      ],
      warnings: [],
    });
  });

  it("passes the fixtures and every sample, as before", () => {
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
