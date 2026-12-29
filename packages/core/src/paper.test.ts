import { describe, expect, it } from "vitest";
import { attemptId, examId, questionId, type Exam, type Question } from "./domain.js";
import { allQuestions, isSequential, paperOf, partsOf, resolvePaper } from "./paper.js";
import { validateExam } from "./validate.js";

const mcq = (id: string, maxScore = 2): Question => ({
  id: questionId(id),
  kind: "mcq",
  stem: `Question ${id}`,
  maxScore,
  rubric: [],
  options: ["a", "b"],
  correctIndex: 0,
});

const exam: Exam = {
  id: examId("e1"),
  title: "Aptitude",
  questions: [mcq("fixed-1")],
  sections: [
    { id: "quant", title: "Quantitative", pick: 3, pool: ["q1", "q2", "q3", "q4", "q5", "q6"].map((id) => mcq(id)) },
    { id: "verbal", title: "Verbal", pick: 1, pool: ["v1", "v2"].map((id) => mcq(id, 3)) },
  ],
  policy: { durationMs: 1, allowRevision: true, vivaTriggerRatio: 0.5 },
};

describe("resolvePaper", () => {
  it("shuffles the multiple-choice questions per attempt when the policy says so, and keeps a code question in place", () => {
    const code = { id: questionId("code-1"), kind: "code", stem: "Code", maxScore: 10, rubric: [], language: "cpp", tests: [] } as unknown as Question;
    const ids = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"];
    const shuffled: Exam = {
      id: examId("e2"),
      title: "Classroom",
      questions: [code, ...ids.map((id) => mcq(id))],
      policy: { durationMs: 1, allowRevision: true, vivaTriggerRatio: 0.5, proctoring: { identity: false, snapshotEverySeconds: null, browserEvents: true, shuffle: true } },
    };
    const papers = ["a1", "a2", "a3", "a4"].map((a) => resolvePaper(shuffled, attemptId(a)));
    for (const paper of papers) {
      expect(paper[0]).toBe("code-1");
      expect([...paper.slice(1)].sort()).toEqual(ids);
    }
    expect(new Set(papers.map((p) => p.join())).size).toBeGreaterThan(1);
    expect(resolvePaper(shuffled, attemptId("a1"))).toEqual(papers[0]);
    const plain = { ...shuffled, policy: { ...shuffled.policy, proctoring: { ...shuffled.policy.proctoring!, shuffle: false } } };
    expect(resolvePaper(plain, attemptId("a1"))).toEqual(["code-1", ...ids]);
  });

  it("gives everyone the fixed questions and draws the rest per section", () => {
    const paper = resolvePaper(exam, attemptId("a1"));

    expect(paper[0]).toBe("fixed-1");
    expect(paper).toHaveLength(1 + 3 + 1);
    expect(paper.slice(1, 4).every((id) => id.startsWith("q"))).toBe(true);
    expect(paper[4]?.startsWith("v")).toBe(true);
    expect(new Set(paper).size).toBe(paper.length);
  });

  it("passes over the questions at rest, and fills up with those fewest have seen rather than give a short paper", () => {
    const papers = (rested: Record<string, number>) => Array.from({ length: 60 }, (_, i) => resolvePaper(exam, attemptId(`r-${i}`), new Map(Object.entries(rested))));
    for (const paper of papers({ q1: 60, q2: 70 })) {
      expect(paper).toHaveLength(5);
      expect(paper).not.toContain("q1");
      expect(paper).not.toContain("q2");
    }
    // Two awake for a draw of three: the third is always the least seen of the resting ones.
    for (const paper of papers({ q1: 90, q2: 61, q3: 70, q4: 80, v1: 60, v2: 60 })) {
      expect([...paper.slice(1, 4)].sort()).toEqual(["q2", "q5", "q6"]);
      expect(paper).toHaveLength(5);
    }
    // A fixed question is everyone's, whoever has seen it; and nothing at rest changes nothing.
    expect(papers({ "fixed-1": 999 })[0]).toEqual(resolvePaper(exam, attemptId("r-0")));
  });

  it("is the same paper every time for the same attempt, so it can be recomputed", () => {
    expect(resolvePaper(exam, attemptId("a1"))).toEqual(resolvePaper(exam, attemptId("a1")));
  });

  it("gives neighbours different papers", () => {
    const papers = new Set(
      Array.from({ length: 40 }, (_, i) => resolvePaper(exam, attemptId(`attempt-${i}`)).join(",")),
    );
    // 6-choose-3 in order is 120 draws for the quant section alone.
    expect(papers.size).toBeGreaterThan(30);
  });

  it("draws every pool question roughly as often as the others", () => {
    const counts = new Map<string, number>();
    for (let i = 0; i < 3000; i++) {
      for (const id of resolvePaper(exam, attemptId(`a-${i}`)).slice(1, 4)) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    // Each of six questions should appear in about half of 3000 papers.
    for (const count of counts.values()) expect(count).toBeGreaterThan(1300);
    for (const count of counts.values()) expect(count).toBeLessThan(1700);
  });
});

describe("paperOf", () => {
  it("is the exam as one attempt sits it, and nothing it did not draw", () => {
    const ids = resolvePaper(exam, attemptId("a1"));
    const paper = paperOf(exam, ids);

    expect(paper.questions.map((q) => q.id)).toEqual(ids);
    expect(paper.sections).toBeUndefined();
    expect(paper.questions.some((q) => !ids.includes(q.id))).toBe(false);
  });

  it("falls back to the fixed questions for a ledger from before sections", () => {
    expect(paperOf(exam, undefined).questions.map((q) => q.id)).toEqual(["fixed-1"]);
  });

  it("lists every question the exam could set", () => {
    expect(allQuestions(exam)).toHaveLength(1 + 6 + 2);
  });
});

describe("validating sections", () => {
  const withSection = (section: Partial<NonNullable<Exam["sections"]>[number]>): Exam => ({
    ...exam,
    sections: [{ id: "s", title: "S", pick: 1, pool: [mcq("p1"), mcq("p2")], ...section }],
  });
  const paths = (e: Exam) => {
    const result = validateExam(e);
    return result.ok ? [] : result.problems.map((p) => p.path);
  };

  it("accepts a well-formed exam with sections, even with no fixed questions", () => {
    expect(validateExam({ ...exam, questions: [] })).toEqual({ ok: true });
  });

  it("refuses to draw more than the pool holds, or nothing", () => {
    expect(paths(withSection({ pick: 3 }))).toContain("sections.0.pick");
    expect(paths(withSection({ pick: 0 }))).toContain("sections.0.pick");
  });

  it("refuses a pool whose questions carry different marks", () => {
    expect(paths(withSection({ pool: [mcq("p1", 2), mcq("p2", 5)] }))).toContain("sections.0.pool");
  });

  it("refuses a question id used twice anywhere in the exam", () => {
    expect(paths(withSection({ pool: [mcq("fixed-1"), mcq("p2")] }))).toContain("questions");
  });

  it("validates the questions inside a pool", () => {
    expect(paths(withSection({ pool: [{ ...mcq("p1"), stem: "" } as Question, mcq("p2")] }))).toContain(
      "sections.0.pool.0.stem",
    );
  });
});

describe("parts of a sectioned exam", () => {
  const q = (id: string) => ({ id: questionId(id), kind: "short" as const, stem: id, maxScore: 1, rubric: [], expectedPoints: [] });
  const exam = {
    id: examId("e"),
    title: "E",
    questions: [q("f1")],
    sections: [
      { id: "apt", title: "Aptitude", pick: 2, pool: [q("a1"), q("a2"), q("a3")], durationMs: 600_000 },
      { id: "code", title: "Coding", pick: 1, pool: [q("c1")] },
    ],
    policy: { durationMs: 3_600_000, allowRevision: true, vivaTriggerRatio: 0.5 },
  };

  it("takes the fixed questions first, then each section with what this attempt drew from it", () => {
    const paper = resolvePaper(exam, attemptId("x"));
    const parts = partsOf(exam, paper)!;
    expect(parts.map((p) => [p.sectionId, p.durationMs, p.questionIds.length])).toEqual([
      [null, null, 1],
      ["apt", 600_000, 2],
      ["code", null, 1],
    ]);
    expect(parts.flatMap((p) => p.questionIds)).toEqual(paper);
  });

  it("is not sectioned when no section has its own time", () => {
    const untimed = { ...exam, sections: exam.sections.map(({ durationMs: _, ...s }) => s) };
    expect(isSequential(untimed)).toBe(false);
    expect(partsOf(untimed, resolvePaper(untimed, attemptId("x")))).toBeNull();
  });
});
