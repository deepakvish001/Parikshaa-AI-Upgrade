import { describe, expect, it } from "vitest";
import { contentTypeOf, readBundle, schemaProblems } from "./content-bundle.js";
import { countWords, editorialTarget, HANDS_ON_TESTS_REQUIRED, handsOnShortfall, L0_EDITORIAL_HEADING, L0_EDITORIAL_WORDS, LONG_EDITORIAL_WORDS, ruleProblems } from "./content-rules.js";
import { dsaItem, lessonItem, mcqItem, sqlItem } from "./testing/content-fixtures.js";
import { bilingualDsa, bilingualLesson, hinglish } from "./testing/content-v11-fixtures.js";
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

describe("a long DSA editorial, held to its level's length (owner decision 11, tracker 142w)", () => {
  const DIFFICULTY: Record<string, string> = { L0: "easy", L1: "easy", L2: "medium", L3: "hard", L4: "hard" };
  /** The fixture's editorial with the 3 Notes and 3 "Why this example?" a long one needs, at exactly `words` words. */
  const sized = (words: number, filler = "step") => {
    const extra = "> **Note:** Check the empty case first.\n\nWhy this example? It has a zero.\n\n> **Note:** Say the bound aloud.\n\nWhy this example? It is the largest.";
    const base = dsa.editorial.replace("## Writing The Solution", `${extra}\n\n## Writing The Solution`);
    const md = base.replace("## Testing / Reflection", `${Array.from({ length: words - countWords(base) }, (_, i) => (i % 10 === 9 ? `${filler}.` : filler)).join(" ")}\n\n## Testing / Reflection`);
    expect(countWords(md)).toBe(words);
    return md;
  };
  const long = (level: string, words: number, target: number) =>
    ruleProblems("dsa-problem", dsaItem({ level, difficulty: DIFFICULTY[level], editorial: sized(words), editorial_length: { form: "long", target_words: target } }));
  const about = (lines: readonly string[]) => lines.filter((l) => l.startsWith("editorial"));

  it("has the targets the owner set: L0 3,000, L1 5,500, L2 9,500, L3 and L4 11,000", () => {
    expect(LONG_EDITORIAL_WORDS).toEqual({ L0: 3000, L1: 5500, L2: 9500, L3: 11000, L4: 11000 });
    expect(Object.values(LONG_EDITORIAL_WORDS).map((t) => Math.ceil(0.85 * t))).toEqual([2550, 4675, 8075, 9350, 9350]);
  });

  it.each([
    ["L0", 3000, 2550],
    ["L1", 5500, 4675],
    ["L2", 9500, 8075],
    ["L3", 11000, 9350],
    ["L4", 11000, 9350],
  ])("holds an %s long editorial to %i words, below a lower target of its own, and fails it under %i", (level, target, floor) => {
    const named = `the ${level} long target ${target}`;
    expect(about(long(level, floor - 1, 1000).errors)).toEqual([`editorial: ${floor - 1} words, below 85% of ${named}`]);
    const at = long(level, floor, 1000);
    expect(about(at.errors)).toEqual([]);
    expect(about(at.warnings)).toEqual([`editorial: ${floor} words, under ${named}`, `editorial_length: target_words 1000 is under the ${level} long target ${target}, which the gate holds the editorial to: write ${target}`]);
    // With the level's own target written in, the report names it plainly and the length warning goes.
    const full = long(level, target, target);
    expect(about(full.errors)).toEqual([]);
    expect(about(full.warnings)).toEqual([]);
    expect(about(long(level, floor - 1, target).errors)).toEqual([`editorial: ${floor - 1} words, below 85% of the target ${target}`]);
  });

  it("fails an L0 long editorial of 1,000 words: the 800-word cap is for a standard one only", () => {
    expect(about(long("L0", 1000, 1000).errors)).toEqual(["editorial: 1000 words, below 85% of the L0 long target 3000"]);
    // A standard L0 editorial is held to 800 as before, and a long one with 3,000 words passes.
    expect(about(ruleProblems("dsa-problem", dsaItem({ level: "L0", editorial: sized(700), editorial_length: { form: "standard", target_words: 1000 } })).errors)).toEqual([]);
    expect(about(long("L0", 3000, 3000).errors)).toEqual([]);
  });

  it("keeps a long editorial's own higher target, and leaves SQL and standard editorials to theirs", () => {
    expect(about(long("L1", 5600, 7000).errors)).toEqual(["editorial: 5600 words, below 85% of the target 7000"]);
    expect(editorialTarget({ form: "long", target_words: 12000 }, { level: "L3", approaches: true })).toEqual({ target: 12000, named: "the target 12000" });
    // Not a DSA editorial (no approaches): its own target, whatever its level.
    expect(editorialTarget({ form: "long", target_words: 1200 }, { level: "L2" })).toEqual({ target: 1200, named: "the target 1200" });
    expect(editorialTarget({ form: "standard", target_words: 3500 }, { level: "L2", approaches: true })).toEqual({ target: 3500, named: "the target 3500" });
    expect(editorialTarget({ form: "standard", target_words: 1000 }, { level: "L0", approaches: true })).toEqual({ target: L0_EDITORIAL_WORDS, named: "the L0 target 800" });
  });

  it("holds the Hinglish editorial to the same level target", () => {
    const level = "L1";
    const toHinglish = (md: string) =>
      hinglish(md)
        .replace("## Problem", "## Samasya")
        .replace("## Understand The Problem", "## Samasya samjho")
        .replace("## Coming Up With The Solution", "## Hal tak pahuncho")
        .replace("## Writing The Solution", "## Code likho")
        .replace("## Testing / Reflection", "## Jaancho aur seekho")
        .replaceAll("Why this example?", "Kyun ye example?")
        .replace("The time complexity is", "Samay (time complexity)");
    const item = (hgWords: number) => {
      const base = bilingualDsa({ level, editorial: sized(5500), editorial_length: { form: "long", target_words: 5500 } });
      const hg = toHinglish(sized(hgWords, "kadam"));
      return { ...base, translations: { "hi-Latn": { ...base.translations["hi-Latn"], editorial: hg } } };
    };
    const short = item(4500);
    const words = countWords(short.translations["hi-Latn"].editorial);
    expect(words).toBeLessThan(0.85 * 5500);
    expect(ruleProblems("dsa-problem", short).errors).toContain(`translations.hi-Latn.editorial: ${words} words, below 85% of the target 5500`);
    expect(ruleProblems("dsa-problem", item(5600)).errors.filter((e) => e.includes("editorial"))).toEqual([]);
  });
});

describe("the search fields, seo (tracker 142w)", () => {
  const SEO = {
    title: "Total of a list in C++ and Java | Parikshaa",
    description: "Add up a list of gains and losses in one pass. Learn the running total, 64-bit sums and the edge cases a judge tests, in C++ and Java.",
    keywords: ["running total", "array sum", "prefix sum basics", "c++ loops"],
  };
  const report = (seo: unknown) => ruleProblems("dsa-problem", dsaItem({ seo }));

  it("is optional, and taken on every type Learn shows, in the item's own fields only", () => {
    expect(SEO.title.length).toBeLessThanOrEqual(60);
    expect(SEO.description.length).toBeGreaterThanOrEqual(120);
    expect(SEO.description.length).toBeLessThanOrEqual(155);
    expect(schemaProblems("dsa-problem", dsaItem())).toEqual([]);
    expect(schemaProblems("dsa-problem", dsaItem({ seo: SEO }))).toEqual([]);
    expect(schemaProblems("sql-problem", sqlItem({ seo: SEO }))).toEqual([]);
    expect(schemaProblems("mcq", mcqItem({ seo: SEO }))).toEqual([]);
    expect(schemaProblems("lesson", lessonItem({ seo: SEO }))).toEqual([]);
    expect(report(SEO)).toEqual(ruleProblems("dsa-problem", dsaItem()));
    // English only: a translation has no search fields of its own.
    const lesson = bilingualLesson();
    expect(schemaProblems("lesson", { ...lesson, seo: SEO, translations: { "hi-Latn": { ...lesson.translations["hi-Latn"], seo: SEO } } }).join("\n")).toContain('translations.hi-Latn: unknown field "seo"');
  });

  it("refuses a title over 60 characters, a description outside 120-155, and other than 4-8 keywords", () => {
    const problems = (seo: Record<string, unknown>) => schemaProblems("dsa-problem", dsaItem({ seo: { ...SEO, ...seo } }));
    expect(problems({ title: "x".repeat(61) })).not.toEqual([]);
    expect(problems({ title: "x".repeat(60) })).toEqual([]);
    expect(problems({ description: "x".repeat(119) })).not.toEqual([]);
    expect(problems({ description: "x".repeat(156) })).not.toEqual([]);
    expect(problems({ description: "x".repeat(155) })).toEqual([]);
    expect(problems({ keywords: SEO.keywords.slice(0, 3) })).not.toEqual([]);
    expect(problems({ keywords: [...SEO.keywords, "a1", "a2", "a3", "a4", "a5"] })).not.toEqual([]);
    expect(problems({ keywords: [...SEO.keywords, "a1", "a2", "a3", "a4"] })).toEqual([]);
    expect(problems({ keywords: ["running total, array sum", "b1", "c1", "d1"] })).not.toEqual([]);
    expect(problems({ keywords: ["same", "same", "c1", "d1"] })).not.toEqual([]);
    expect(problems({ slug: "list-total" })).not.toEqual([]);
    expect(schemaProblems("dsa-problem", dsaItem({ seo: { title: SEO.title } }))).not.toEqual([]);
  });

  it("holds them to plain English: no Devanagari, Markdown, markers or links, and no keyword twice", () => {
    expect(report({ ...SEO, title: "सूची का जोड़ in C++ and Java" }).errors).toContain("seo.title: search fields are in English (Latin script), not Devanagari");
    expect(report({ ...SEO, description: `**Bold** ${SEO.description}`.slice(0, 155) }).errors).toContain("seo.description: plain text only (no Markdown, [[markers]], HTML or links)");
    expect(report({ ...SEO, keywords: ["see https://example.org", ...SEO.keywords.slice(1)] }).errors).toContain("seo.keywords[0]: plain text only (no Markdown, [[markers]], HTML or links)");
    expect(report({ ...SEO, keywords: ["Running Total", ...SEO.keywords] }).errors).toContain('seo.keywords[1]: "running total" repeats seo.keywords[0]');
    expect(report({ ...SEO, title: "Leetcode style list total" }).errors).toEqual([]);
    expect(report({ ...SEO, description: "Sum problem: list ka total kaise nikale, aur har value ko ek pass me jodo, 64-bit sum ke saath, C++ aur Java me. Edge cases bhi dekho." }).warnings).toContain(
      "seo: reads as Hinglish (ka, kaise, aur, ko, ke): write the search fields in English",
    );
  });
});

describe("the rich format's callouts and a lesson's visuals (CONTENT-FORMAT §2d, §7a)", () => {
  const withBody = (item: ReturnType<typeof bilingualLesson>, i: number, en: string, hg = en) => ({
    ...item,
    sections: item.sections.map((s, k) => (k === i ? { ...s, body: `${s.body}\n\n${en}` } : s)),
    translations: { "hi-Latn": { ...item.translations["hi-Latn"], sections: item.translations["hi-Latn"].sections.map((s, k) => (k === i ? { ...s, body: `${s.body}\n\n${hg}` } : s)) } },
  });

  it("warns on a quote that opens with a [!NAME] Learn does not draw, in every language and field", () => {
    const base = bilingualLesson();
    const before = ruleProblems("lesson", base);
    const odd = ruleProblems("lesson", withBody(base, 1, "> [!FOO]\n> A box Learn has no style for.", "> [!foo]\n> Ek box."));
    expect(odd.errors).toEqual(before.errors);
    const callouts = (warnings: readonly string[]) => warnings.filter((w) => w.includes("is not a callout"));
    expect(callouts(before.warnings)).toEqual([]);
    expect(callouts(odd.warnings)).toEqual([
      "sections[1].body: [!FOO] is not a callout Learn draws (NOTE, TIP, WARNING, SUMMARY, STEPS, INTERVIEW): it shows as a plain quote",
      "translations.hi-Latn.sections[1].body: [!foo] is not a callout Learn draws (NOTE, TIP, WARNING, SUMMARY, STEPS, INTERVIEW): it shows as a plain quote",
    ]);
    // The six callouts, in any case, and a [!NAME] in a code block or not opening a quote, are fine.
    const fine = ["> [!NOTE]\n> a", "> [!tip]\n> b", "> [!Warning] c", "> [!SUMMARY]\n> d", "> [!STEPS]\n> 1. **Read**: e", "> [!INTERVIEW]\n> f", "```markdown\n> [!FOO]\n```", "Write [!FOO] in a sentence."];
    expect(callouts(ruleProblems("lesson", withBody(base, 1, fine.join("\n\n"))).warnings)).toEqual([]);
    // A DSA editorial too.
    const dsaWarnings = ruleProblems("dsa-problem", dsaItem({ editorial: `${dsa.editorial}\n\n> [!HINT]\n> Try 2 pointers.` })).warnings;
    expect(dsaWarnings).toContain("editorial: [!HINT] is not a callout Learn draws (NOTE, TIP, WARNING, SUMMARY, STEPS, INTERVIEW): it shows as a plain quote");
  });

  it("refuses a [[visual:...]] in a lesson section's body: the section's visual is drawn at its end", () => {
    const base = bilingualLesson();
    const before = ruleProblems("lesson", base);
    const marked = ruleProblems("lesson", withBody(base, 2, "The walk:\n\n[[visual:courier-501]]"));
    expect(marked.errors.filter((e) => !before.errors.includes(e))).toEqual([
      "sections[2].body: [[visual:courier-501]] is not drawn in a lesson: a section's one visual is its `visual`, shown at the section's end; take the marker out",
      "translations.hi-Latn.sections[2].body: [[visual:courier-501]] is not drawn in a lesson: a section's one visual is its `visual`, shown at the section's end; take the marker out",
    ]);
    // In code, it is text; in a DSA editorial, it is the visual's place (content-visual-rules.ts reads those).
    expect(ruleProblems("lesson", withBody(base, 2, "Write `[[visual:id]]` in an editorial.\n\n```text\n[[visual:x]]\n```")).errors).toEqual(before.errors);
  });

  it("finds nothing new in the samples' lessons and editorials", () => {
    for (const b of readBundle(samplesZip()).items) {
      const r = ruleProblems(contentTypeOf(b.item)!, b.item);
      expect(r.warnings.filter((w) => w.includes("is not a callout")), b.file).toEqual([]);
      expect(r.errors.filter((e) => e.includes("is not drawn in a lesson")), b.file).toEqual([]);
    }
  });
});
