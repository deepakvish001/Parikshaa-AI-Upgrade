import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeAll, describe, expect, it } from "vitest";
import { schemaProblems } from "./content-bundle.js";
import { ruleProblems } from "./content-rules.js";

/** scripts/content-mcq.mjs: choice questions and, for HLD Problems, questions with a number for an answer, from one short file a chapter. */

type Question = { keys: Record<string, string>; parts: Record<string, string> };
type Mcq = { parse(text: string): Question[]; item(q: Question, t: object): Record<string, unknown>; topic(slug: string): object };

const ROOT = fileURLToPath(new URL("../../..", import.meta.url));
let mcq: Mcq;
let text: string;
let chapter: object;
beforeAll(async () => {
  mcq = (await import(new URL("../../../scripts/content-mcq.mjs", import.meta.url).href)) as Mcq;
  text = readFileSync(join(ROOT, "docs", "content", "mcq-example-hld.txt"), "utf8");
  chapter = mcq.topic("hld-quorum-sums");
});
const first = (change: (q: Question) => void) => {
  const q = mcq.parse(text)[0]!;
  change(q);
  return () => mcq.item(q, chapter);
};

describe("content-mcq.mjs, HLD Problems", () => {
  it("makes the writers' example pass the upload's schema and rules, each question in its place", () => {
    const items = mcq.parse(text).map((q) => mcq.item(q, chapter));
    for (const i of items) {
      expect(schemaProblems("mcq", i), String(i["slug"])).toEqual([]);
      expect(ruleProblems("mcq", i as never).errors, String(i["slug"])).toEqual([]);
      expect(i).toMatchObject({ section: "sd-hld", tags: { topics: expect.arrayContaining(["system-design"]) as unknown } });
    }
    expect(items.map((i) => i["kind"])).toEqual(["numeric", "numeric", "mcq", "mcq", "mcq"]);
    expect(items.map((i) => (i["placement"] as { position: number }[])[0]!.position)).toEqual([1, 2, 3, 4, 5]);
  });

  it("a number question has no options, and says the wrong numbers and why in both languages", () => {
    const i = first(() => undefined)();
    expect(i).toMatchObject({ kind: "numeric", answer: 3, tolerance: 0, unit: "nodes" });
    expect(i).not.toHaveProperty("options");
    expect(i).not.toHaveProperty("distractors");
    expect(i["explanation"]).toContain("**If you got another number**\n\n- 2: ");
    expect((i["translations"] as Record<string, { explanation: string }>)["hi-Latn"]!.explanation).toContain("**Agar tumhara number alag aaya**\n\n- 2: ");
  });

  it("refuses a mistake that would be marked right, a solver that disagrees, and a missing unit", () => {
    expect(first((q) => void (q.keys["tolerance"] = "40%"))).toThrow("the mistake 2 is within the tolerance (3 ± 1.2)");
    expect(first((q) => void (q.keys["answer"] = "6"))).toThrow("the solver says 3, the key is 6 ± 0");
    expect(first((q) => void delete q.keys["unit"])).toThrow('no "unit:"');
    expect(first((q) => void (q.keys["answer"] = "1,200"))).toThrow("is not a plain number");
  });

  it("a brief is written once, and every question that names it has it", () => {
    const [, , third, fourth] = mcq.parse(text);
    expect(fourth!.parts["passage"]).toBe(third!.parts["passage"]);
    expect(fourth!.parts["passage_hg"]).toBe(third!.parts["passage_hg"]);
    expect(() => mcq.parse(text.replace(/--- stem\nThe store runs/, "--- passage\nAgain\nx\n--- stem\nThe store runs"))).toThrow("is written twice");
  });
});
