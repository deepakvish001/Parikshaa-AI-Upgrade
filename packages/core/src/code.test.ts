import { describe, expect, it } from "vitest";
import { candidateQuestion } from "./candidate-view.js";
import { decodeCodeAnswer, encodeCodeAnswer, limitsFor, scoreTests } from "./code.js";
import { questionId, type CodeQuestion } from "./domain.js";
import { validateExam } from "./validate.js";

const question: CodeQuestion = {
  id: questionId("q1"),
  kind: "code",
  stem: "Sum two numbers.",
  maxScore: 10,
  rubric: [],
  language: "python",
  languages: ["python", "cpp"],
  tests: [
    { id: "sample", input: "1 2", expected: "3", hidden: false, weight: 1 },
    { id: "big", input: "1000000000 1000000000", expected: "2000000000", hidden: true, weight: 2 },
    { id: "negative", input: "-5 3", expected: "-2", hidden: true, weight: 1 },
  ],
};

describe("code answers", () => {
  it("round-trip with their language", () => {
    const answer = encodeCodeAnswer({ language: "cpp", source: "int main(){}" });
    expect(decodeCodeAnswer(answer, question)).toEqual({ language: "cpp", source: "int main(){}" });
  });

  it("read plain source, from before languages could be chosen, in the default language", () => {
    expect(decodeCodeAnswer("print(1)", question)).toEqual({ language: "python", source: "print(1)" });
    expect(decodeCodeAnswer('{"not":"an answer"}', question).language).toBe("python");
  });

  it("score by the weight of the tests passed", () => {
    expect(scoreTests(question, new Set(["sample", "big", "negative"]))).toBe(10);
    expect(scoreTests(question, new Set(["big"]))).toBe(5);
    expect(scoreTests(question, new Set(["sample"]))).toBe(2.5);
    expect(scoreTests(question, new Set())).toBe(0);
  });
});

describe("the limits a program runs with (P35g)", () => {
  const limits = { timeMs: 3000, memoryMb: 256, timeMsByLanguage: { cpp: 1000, python: 3000 } };

  it("are the language's own time where the question gives one, else timeMs, with the memory as given", () => {
    const own = { ...question, limits };
    expect(limitsFor(own, "cpp")).toEqual({ timeMs: 1000, memoryMb: 256 });
    expect(limitsFor(own, "python")).toEqual({ timeMs: 3000, memoryMb: 256 });
    expect(limitsFor(own, "java")).toEqual({ timeMs: 3000, memoryMb: 256 });
    // From the limits alone, the same.
    expect(limitsFor(limits, "cpp")).toEqual({ timeMs: 1000, memoryMb: 256 });
  });

  it("hold only what is set, and read no inherited name as a language", () => {
    expect(limitsFor(question, "cpp")).toEqual({});
    expect(limitsFor(undefined, "cpp")).toEqual({});
    expect(limitsFor({ timeMsByLanguage: { cpp: 1000 } }, "cpp")).toEqual({ timeMs: 1000 });
    expect(limitsFor({ memoryMb: 128 }, "cpp")).toEqual({ memoryMb: 128 });
    expect(limitsFor({ timeMs: 2000, timeMsByLanguage: { cpp: 1000 } }, "constructor")).toEqual({ timeMs: 2000 });
  });
});

describe("what a candidate sees of a code question", () => {
  it("carries the question's limits, each language's own time included, field by field", () => {
    const limits = { timeMs: 3000, memoryMb: 256, timeMsByLanguage: { cpp: 1000, python: 3000 } };
    expect(candidateQuestion({ ...question, limits })).toMatchObject({ limits });
    expect(candidateQuestion({ ...question, limits: { timeMs: 2000, extra: "no" } as never })).toMatchObject({ limits: { timeMs: 2000 } });
    expect(JSON.stringify(candidateQuestion({ ...question, limits: { timeMs: 2000, extra: "no" } as never }))).not.toContain("extra");
    expect(candidateQuestion(question)).not.toHaveProperty("limits");
  });

  it("shows the visible tests as examples, and nothing of the hidden ones", () => {
    const view = candidateQuestion(question);
    expect(view).toMatchObject({ languages: ["python", "cpp"], samples: [{ input: "1 2", output: "3" }] });

    const json = JSON.stringify(view);
    for (const leak of ["1000000000", "2000000000", "-5 3", "hidden", "weight", "tests"]) {
      expect(json).not.toContain(leak);
    }
  });
});

describe("validating code questions", () => {
  const paths = (q: CodeQuestion) => {
    const result = validateExam({
      id: "e" as never,
      title: "T",
      questions: [q],
      policy: { durationMs: 1, allowRevision: true, vivaTriggerRatio: 0.5 },
    });
    return result.ok ? [] : result.problems.map((p) => p.path);
  };

  it("accepts a question scored by tests, with no rubric", () => {
    expect(paths(question)).toEqual([]);
  });

  it("refuses a language the runner cannot build", () => {
    expect(paths({ ...question, languages: ["python", "cobol"] })).toContain("questions.0.language");
  });

  it("refuses tests that are all visible, since those answers can simply be printed", () => {
    expect(paths({ ...question, tests: question.tests!.map((t) => ({ ...t, hidden: false })) })).toContain("questions.0.tests");
  });

  it("refuses limits beyond what the runner allows", () => {
    expect(paths({ ...question, limits: { timeMs: 60_000 } })).toContain("questions.0.limits.timeMs");
    expect(paths({ ...question, limits: { memoryMb: 4096 } })).toContain("questions.0.limits.memoryMb");
  });

  it("takes each offered language's own time limit (P35g), and refuses one for a language it does not offer or out of range", () => {
    const offered = { ...question, languages: ["python", "cpp", "java"] };
    expect(paths({ ...offered, limits: { timeMs: 3000, memoryMb: 256, timeMsByLanguage: { cpp: 1000, java: 2000, python: 3000 } } })).toEqual([]);
    expect(paths({ ...offered, limits: { timeMs: 3000, timeMsByLanguage: { cpp: 1000, c: 1000 } } })).toEqual(["questions.0.limits.timeMsByLanguage.c"]);
    expect(paths({ ...offered, limits: { timeMsByLanguage: { cpp: 50, java: 20_000, python: 1500.5 } } })).toEqual([
      "questions.0.limits.timeMsByLanguage.cpp",
      "questions.0.limits.timeMsByLanguage.java",
      "questions.0.limits.timeMsByLanguage.python",
    ]);
    expect(paths({ ...offered, limits: { timeMsByLanguage: [1000] as never } })).toEqual(["questions.0.limits.timeMsByLanguage"]);
    // A question with one language offers that one alone.
    const { languages: _, ...one } = question;
    expect(paths({ ...one, language: "python", limits: { timeMsByLanguage: { python: 2000, java: 2000 } } })).toEqual(["questions.0.limits.timeMsByLanguage.java"]);
  });
});
