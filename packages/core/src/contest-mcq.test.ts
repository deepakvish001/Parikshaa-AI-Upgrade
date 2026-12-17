import { describe, expect, it } from "vitest";
import { mcqAnswerProblem, mcqDraftOf, mcqDraftProblems, mcqQuestionOf, normalMcqAnswer, scoreMcqs, shuffledOrder, type ContestMcqDraft } from "./contest-mcq.js";
import type { QuestionId } from "./domain.js";

const id = (s: string) => s as QuestionId;
const single: ContestMcqDraft = { stem: "What is `2 + 2`?", options: ["3", "4", "5"], correct: [1], points: 4, negativeMarks: 1 };
const several: ContestMcqDraft = { stem: "Which are sorting algorithms?", options: ["Quick", "Dijkstra", "Merge", "Prim"], correct: [2, 0], points: 6, partialCredit: true };

describe("contest mcq drafts", () => {
  it("accepts a good draft and names each problem of a bad one", () => {
    expect(mcqDraftProblems(single)).toEqual([]);
    expect(mcqDraftProblems({ stem: " ", options: ["a"], correct: [], points: 0, negativeMarks: 5 })).toEqual([
      "Write the question.",
      "Give 2 to 8 options.",
      "Mark at least one right option.",
      "Marks are a whole number from 1 to 100.",
      "Negative marks are 0 or more, and no more than the marks.",
    ]);
    expect(mcqDraftProblems({ ...single, correct: [3] })).toContain("Every right option must be one of the options, marked once.");
    expect(mcqDraftProblems({ ...single, partialCredit: true })).toContain("Partial credit needs more than one right option.");
    expect(mcqDraftProblems({ ...single, images: [{ media: "x", alt: "" }] })).toEqual(["A picture is not an uploaded one.", "Every picture needs a description, for a screen reader."]);
  });

  it("round-trips through the exam's question", () => {
    const q = mcqQuestionOf(id("q_a"), several);
    expect(q).toMatchObject({ kind: "mcq", maxScore: 6, correctIndex: 0, correctIndices: [0, 2], partialCredit: true, shuffleOptions: true });
    expect(mcqDraftOf(q)).toMatchObject({ correct: [0, 2], multiple: true, points: 6, negativeMarks: 0 });
    expect(mcqQuestionOf(id("q_b"), single)).not.toHaveProperty("correctIndices");
    expect(mcqQuestionOf(id("q_c"), { ...single, shuffleOptions: false }).shuffleOptions).toBe(false);
  });
});

describe("answers and scoring", () => {
  const one = mcqQuestionOf(id("q_1"), single);
  const many = mcqQuestionOf(id("q_2"), several);

  it("checks an answer's shape before it is recorded", () => {
    expect(mcqAnswerProblem(one, "1")).toBeNull();
    expect(mcqAnswerProblem(one, "")).toBeNull();
    expect(mcqAnswerProblem(one, "0,1")).toBe("Choose one option.");
    expect(mcqAnswerProblem(one, "7")).toBe("That option is not one of this question's.");
    expect(mcqAnswerProblem(one, "b")).toMatch(/positions/);
    expect(mcqAnswerProblem(many, "0,0")).toBe("An option is named twice.");
    expect(normalMcqAnswer("2, 0")).toBe("0,2");
  });

  it("scores on the server: right, wrong with negative marks, blank, partial", () => {
    const marks = scoreMcqs([one, many], new Map([["q_1", "0"], ["q_2", "2"]]));
    expect(marks.items.map((i) => i.score)).toEqual([-1, 3]);
    expect(marks).toMatchObject({ score: 2, maxScore: 10, answered: 2, right: 0 });
    const best = scoreMcqs([one, many], new Map([["q_1", "1"], ["q_2", "0,2"]]));
    expect(best).toMatchObject({ score: 10, right: 2 });
    expect(scoreMcqs([one], new Map()).score).toBe(0);
  });

  it("shuffles the same way for the same seed, differently for another", () => {
    const a = shuffledOrder("att1:q_1", 6);
    expect(shuffledOrder("att1:q_1", 6)).toEqual(a);
    expect([...a].sort()).toEqual([0, 1, 2, 3, 4, 5]);
    const differs = ["att2", "att3", "att4", "att5"].some((s) => shuffledOrder(`${s}:q_1`, 6).join() !== a.join());
    expect(differs).toBe(true);
  });
});
