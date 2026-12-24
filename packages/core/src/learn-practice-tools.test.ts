import { describe, expect, it } from "vitest";
import type { Question, QuestionId } from "./index.js";
import { DEFAULT_TOOL_SETTINGS, markPaper, mathProblems, readToolSettings, shufflePaper, topicTextProblems } from "./learn-practice-tools.js";

const mcq = (id: string, more: object = {}): Question => ({ id: id as QuestionId, kind: "mcq", stem: "?", maxScore: 1, rubric: [], options: ["a", "b", "c"], correctIndex: 1, ...more }) as Question;
const questions = new Map<string, Question>([
  ["one", mcq("one", { negativeMarks: 1 })],
  ["many", mcq("many", { correctIndices: [0, 2], partialCredit: true })],
  ["number", { id: "number" as QuestionId, kind: "numeric", stem: "?", maxScore: 4, rubric: [], expected: 13.5, tolerance: 0.1 } as Question],
]);
const paper = [
  { problemId: "one", marks: 2, negative: 0.5 },
  { problemId: "many", marks: 2, negative: 0 },
  { problemId: "number", marks: 1, negative: 0 },
];

describe("a set's marks", () => {
  it("gives the paper's marks, its own penalty, a share for a part, and nothing for a blank", () => {
    expect(markPaper(paper, { "0": "1", "1": "0,2", "2": "13.5" }, questions)).toMatchObject({ score: 5, maxScore: 5, right: 3, wrong: 0, skipped: 0 });
    expect(markPaper(paper, { "0": "0", "1": "0", "2": " " }, questions)).toEqual({
      score: 0.5, maxScore: 5, right: 0, wrong: 2, skipped: 1,
      items: [{ at: 0, outcome: "wrong", awarded: -0.5 }, { at: 1, outcome: "partly", awarded: 1 }, { at: 2, outcome: "skipped", awarded: 0 }],
    });
  });
  it("never goes below zero, and leaves out a question taken off the site", () => {
    expect(markPaper(paper, { "0": "2" }, questions).score).toBe(0);
    expect(markPaper([...paper, { problemId: "gone", marks: 5, negative: 1 }], { "3": "1" }, questions)).toMatchObject({ maxScore: 5, wrong: 0, skipped: 3 });
  });
  it("deals the same order for one attempt, every question once", () => {
    const list = Array.from({ length: 12 }, (_, i) => i);
    expect(shufflePaper(list, "x")).toEqual(shufflePaper(list, "x"));
    expect(shufflePaper(list, "x")).not.toEqual(shufflePaper(list, "y"));
    expect([...shufflePaper(list, "x")].sort((a, b) => a - b)).toEqual(list);
  });
});

describe("a topic's words", () => {
  it("names maths left open or with braces that do not pair, and leaves code and \\$ alone", () => {
    expect(mathProblems("A price of \\$5, `a$b`, and $\\frac{1}{2}$.\n\n$$x^{2}$$")).toEqual([]);
    expect(mathProblems("it costs $5")[0]).toContain("a $ is not closed");
    expect(mathProblems("$\\frac{1}{2$")[0]).toContain("braces do not pair");
    expect(mathProblems("$$x")[0]).toContain("$$ block");
  });
  it("wants a title and whole table rows", () => {
    const text = { title: " ", summary: "", theory: "", cheat: [{ type: "table" as const, title: "Formulas", columns: ["When", "Use"], rows: [["one"]] }] };
    expect(topicTextProblems(text, "en: ")).toEqual(["en: title: a title is needed", "en: cheat[1]: every row needs 2 cells"]);
  });
});

describe("the site's settings", () => {
  it("reads anything, and falls back to the defaults", () => {
    expect(readToolSettings(null)).toEqual(DEFAULT_TOOL_SETTINGS);
    const read = readToolSettings({ aptitude: { title: " Sums ", sections: [{ id: "verbal", title: "Words", on: false }, { id: "Bad id" }, { id: "verbal" }] }, ide: { languages: ["python", "cobol", "python"], starters: { python: "x", cobol: "y" } } });
    expect(read.aptitude).toMatchObject({ title: "Sums", sections: [{ id: "verbal", title: "Words", on: false }] });
    expect(read.ide).toEqual({ languages: ["python"], starters: { python: "x" } });
    expect(readToolSettings(read)).toEqual(read);
  });
});
