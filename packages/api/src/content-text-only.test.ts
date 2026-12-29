import { createHash } from "node:crypto";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { validateQuestion, type CodeQuestion } from "@parikshaa/core";
import { contentTypeOf } from "./content-bundle.js";
import { readFolder } from "./content-import.js";
import { handsOnTests, pageSeo, project, seoProblems, storeHandsOn } from "./content-publish.js";
import { gateInputs, gateInputsHash } from "./content-uploads.js";
import type { DsaItem, HandsOn } from "./content/types.js";
import { dsaItem, lessonItem, mcqItem, sqlItem } from "./testing/content-fixtures.js";
import { canonicalTests } from "./test-sets.js";

/**
 * Lane 2A (docs/learn/launch/STAGING-FINISH.md §4): what of an item the runner's gates read (`gateInputs`), so a new
 * version that changes only its text passes on the kept version's gates; each language's time limit in the published
 * question (plan P35g, its data part); and an item's search fields (`seo`, migration 0090).
 */

const LAUNCH = fileURLToPath(new URL("../../../content/launch", import.meta.url));

const SEO = {
  title: "Total of a list: one pass in C++ and Java",
  description: "Add up a list of gains and losses in one pass: read n values, keep a running total in a 64-bit integer, and print it in C++, Java and Python.",
  keywords: ["running total", "sum of array", "one pass", "c++ array sum"],
};

describe("what of an item the runner's gates read (the text-only path)", () => {
  const same = (type: Parameters<typeof gateInputsHash>[0], a: unknown, b: unknown) => gateInputsHash(type, a) === gateInputsHash(type, b);

  it("is the same for a DSA problem whose text alone changed: editorial, statement, hints, Hinglish, seo, version", () => {
    const base = dsaItem();
    const texts = dsaItem({
      version: 2,
      title: "Total of a long list",
      statement: `${base.statement} One more line.`,
      editorial: `${base.editorial}\n\nA new paragraph a writer added.`,
      editorial_length: { form: "long", target_words: 9500 },
      hints: ["Walk it once."],
      related: [],
      seo: SEO,
      translations: { "hi-Latn": { title: "List ka total" } },
    });
    expect(same("dsa-problem", base, texts)).toBe(true);
    expect(gateInputs("dsa-problem", base)).toMatchObject({ solutions: base.solutions, limits: base.limits, languages: base.languages });
    expect(gateInputs("dsa-problem", base)).not.toHaveProperty("statement");
  });

  it("differs for a DSA problem whose programs, tests or limits changed: each one runs every gate again", () => {
    const base = dsaItem();
    const reference = base.solutions.map((s) => (s.role === "reference" && s.lang === "cpp" ? { ...s, src: `${s.src}// changed\n` } : s));
    const plan = base.test_plan.map((g) => (g.group === "minimal" ? { ...g, tests: g.tests!.map((t, i) => (i === 0 ? { ...t, input: "1\n8\n" } : t)) } : g));
    for (const [what, over] of [
      ["a reference", { solutions: reference }],
      ["a wrong solution's reason", { solutions: base.solutions.map((s) => (s.role === "wrong" ? { ...s, why: "another reason" } : s)) }],
      ["one byte of a hidden test", { test_plan: plan }],
      ["a generator", { generators: [{ ...base.generators[0]!, src: `${base.generators[0]!.src}\n` }] }],
      ["the validator", { validator: { ...base.validator, src: `${base.validator.src}\n` } }],
      ["a starter", { starters: { ...base.starters, python: "# start here\n" } }],
      ["a time limit", { limits: { ...base.limits, time_ms: { ...base.limits.time_ms, python: 4000 } } }],
      ["the checker", { checker: { kind: "tokens" } }],
      ["expected_from", { expected_from: "cpp" }],
      ["the variants", { variants: { params: [{ name: "n", description: "x" }], sets: [{ n: 1 }] } }],
    ] as const) {
      expect(same("dsa-problem", base, dsaItem(over)), what).toBe(false);
    }
  });

  it("reads an SQL problem's queries and datasets, an MCQ's solver and what its check reads, a design case's estimates", () => {
    expect(same("sql-problem", sqlItem(), sqlItem({ version: 2, editorial: "A new editorial.", title: "Another title" }))).toBe(true);
    expect(same("sql-problem", sqlItem(), sqlItem({ reference: "SELECT 1;" }))).toBe(false);
    expect(same("mcq", mcqItem(), mcqItem({ version: 2, title: "Two heaps of mangoes", distractors: [] }))).toBe(true);
    for (const over of [{ stem: "How many?" }, { options: ["{{s}}", "{{s1}}", "{{s2}}", "{{s3}} !"] }, { correct: 1 }, { explanation: "{{s}}." }, { solver: "print(1)\n" }]) {
      expect(same("mcq", mcqItem(), mcqItem(over)), JSON.stringify(over)).toBe(false);
    }
    const design = { mode: "hld", estimates: [{ id: "qps", answer: 10, solver: "print(10)" }], prompt: "Design it." };
    expect(same("system-design", design, { ...design, prompt: "Design it well." })).toBe(true);
    expect(same("system-design", design, { ...design, estimates: [{ id: "qps", answer: 11, solver: "print(11)" }] })).toBe(false);
    // A project runs nothing: its text is all there is.
    expect(same("project", { slug: "p", brief: "a" }, { slug: "p", brief: "b" })).toBe(true);
  });

  it("reads a lesson's code blocks in order and its hands-on tasks, not its text; a task's tests kept in storage are the same tests", async () => {
    const base = lessonItem();
    const sections = base.sections.map((s) => ({ ...s, heading: `${s.heading}!`, body: `${s.body} More.` }));
    // Its text, quiz and placement: the gates read none of them. Its code moved to another section: the same code.
    expect(same("lesson", base, lessonItem({ version: 2, title: "A process", sections, quiz: base.quiz.slice(1), seo: SEO }))).toBe(true);
    const moved = [{ ...base.sections[0]!, code: base.sections[1]!.code }, { ...base.sections[1]!, code: undefined }, ...base.sections.slice(2)];
    expect(same("lesson", base, lessonItem({ sections: moved }))).toBe(true);
    const code = base.sections.map((s) => (s.code === undefined ? s : { ...s, code: s.code.map((c) => ({ ...c, expected_output: "hello\n" })) }));
    expect(same("lesson", base, lessonItem({ sections: code }))).toBe(false);
    const task = base.hands_on[0]!;
    expect(same("lesson", base, lessonItem({ hands_on: [{ ...task, title: "Add them", task: "Print the sum." }] }))).toBe(true);
    for (const over of [{ solution: "print(0)\n" }, { starter: "pass\n" }, { tests: task.tests.slice(1) }, { lang: "cpp" }, { checker: { kind: "tokens" } }]) {
      expect(same("lesson", base, lessonItem({ hands_on: [{ ...task, ...over }] })), JSON.stringify(over)).toBe(false);
    }
    // As a draft keeps it once its set is in storage (plan 142o): the reference, by the SHA-256 of the same tests.
    const sha = createHash("sha256").update(canonicalTests(handsOnTests(task as HandsOn))).digest("hex");
    const { item: kept } = await storeHandsOn(base, async (tests) => ({ storedTests: { sha256: createHash("sha256").update(canonicalTests(tests)).digest("hex"), count: tests.length, hidden: 2, bytes: 1, samples: [] } }));
    expect((kept as { hands_on: { storedTests?: { sha256: string } }[] }).hands_on[0]!.storedTests?.sha256).toBe(sha);
    expect(same("lesson", base, kept)).toBe(true);
    expect(same("lesson", base, { ...(kept as object), hands_on: [{ ...(kept as { hands_on: object[] }).hands_on[0]!, storedTests: { sha256: "c".repeat(64) } }] })).toBe(false);
  });
});

describe("each language's time limit in the published question (plan P35g, its data part)", () => {
  it("keeps the largest as the judge's and each offered language's own, in the item's order", () => {
    const projected = project("dsa-problem", dsaItem(), { tests: [] });
    if (projected.kind !== "problem" || projected.problem.question.kind !== "code") throw new Error("expected a code problem");
    expect(projected.problem.question.limits).toEqual({ timeMs: 3000, memoryMb: 256, timeMsByLanguage: { c: 1000, cpp: 1000, java: 2000, python: 3000, javascript: 2000 } });
    // Only the languages it offers: a time limit for one it does not is left out.
    const fewer = project("dsa-problem", dsaItem({ languages: ["python", "cpp"] }), { tests: [] });
    if (fewer.kind !== "problem" || fewer.problem.question.kind !== "code") throw new Error("expected a code problem");
    expect(Object.entries(fewer.problem.question.limits!.timeMsByLanguage!)).toEqual([
      ["python", 3000],
      ["cpp", 1000],
    ]);
  });

  // content/launch S0-S5 (3 Dec 2026): 1,672 DSA problems, each with a time limit for c, cpp, java, python and javascript.
  it("gives every content/launch DSA problem its five languages' time limits, as its item has them, and the store's checks take them", () => {
    const stages = readdirSync(LAUNCH).filter((s) => /^S\d+$/.test(s)).sort();
    let problems = 0;
    const shapes = new Map<string, number>();
    for (const stage of stages) {
      for (const b of readFolder(join(LAUNCH, stage)).bundle.items) {
        if (contentTypeOf(b.item) !== "dsa-problem") continue;
        const item = b.item as DsaItem;
        const projected = project("dsa-problem", item, { tests: [] });
        if (projected.kind !== "problem") throw new Error(`${stage}/${b.file}: not a problem`);
        const question = projected.problem.question as CodeQuestion;
        const byLanguage = question.limits!.timeMsByLanguage!;
        const where = `${stage}/${b.file}`;
        expect(Object.keys(byLanguage), where).toEqual(item.languages);
        expect(Object.keys(byLanguage).sort(), where).toEqual(["c", "cpp", "java", "javascript", "python"]);
        for (const [lang, ms] of Object.entries(byLanguage)) expect(ms, `${where} ${lang}`).toBe(item.limits.time_ms[lang as keyof typeof item.limits.time_ms]);
        expect(question.limits!.timeMs, where).toBe(Math.max(...Object.values(byLanguage)));
        expect(validateQuestion({ ...question, tests: [{ id: "t", input: "", expected: "", hidden: true, weight: 1 }] }, "q").filter((p) => p.path.includes("limits")), where).toEqual([]);
        shapes.set(JSON.stringify(byLanguage), (shapes.get(JSON.stringify(byLanguage)) ?? 0) + 1);
        problems++;
      }
    }
    expect(problems).toBe(4755);
    // Not one limit for all: C and C++ the tightest, Python the loosest, in every problem.
    for (const shape of shapes.keys()) {
      const t = JSON.parse(shape) as Record<string, number>;
      expect(t.cpp! <= t.java! && t.java! <= t.python!, shape).toBe(true);
      expect(t.c).toBe(t.cpp);
    }
  });
});

describe("an item's search fields (migration 0090)", () => {
  it("are the item's for the four types Learn shows, never a translation's; a seo the store would not take is refused with the gates", () => {
    expect(pageSeo("dsa-problem", dsaItem({ seo: SEO }))).toEqual(SEO);
    expect(pageSeo("lesson", lessonItem({ seo: SEO }))).toEqual(SEO);
    expect(pageSeo("dsa-problem", dsaItem())).toBeNull();
    expect(pageSeo("project", { seo: SEO })).toBeNull();
    expect(seoProblems("dsa-problem", dsaItem({ seo: SEO }))).toEqual([]);
    expect(seoProblems("dsa-problem", dsaItem())).toEqual([]);
    expect(seoProblems("mcq", mcqItem({ seo: { ...SEO, keywords: [...SEO.keywords, "Running Total"] } }))).toEqual([{ gate: "store", message: "seo.keywords: a keyword twice" }]);
    expect(seoProblems("lesson", lessonItem({ seo: { ...SEO, title: "x" } }))[0]).toMatchObject({ gate: "store", message: expect.stringMatching(/^seo\.title: /) });
  });
});
