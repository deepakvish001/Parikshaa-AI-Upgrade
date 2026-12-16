import { describe, expect, it } from "vitest";
import * as browser from "./browser.js";
import { checkPredict, EMPTY_PROBLEM_EXTRAS, normalizeProblemExtras, overlayProblemExtras, problemExtrasProblems, publicExtras, readProblemExtras } from "./problem-extras.js";

const FULL = {
  hints: ["Think of a map from value to index.", "One pass is enough."],
  approaches: [
    { name: "Brute force", time: "O(n^2)", space: "O(1)", summary: "Try every pair." },
    { name: "Optimal", time: "O(n)", space: "O(n)", summary: "Keep what you have seen in a hash map." },
  ],
  related: ["three-sum", "two-sum-sorted"],
  topics: ["arrays", "hashing"],
  patterns: ["Hashing and counting"],
  companies: [{ name: "Acme", source: "Interview report, 2026" }],
  predict: { input: "nums = [2, 7], target = 9", options: ["[0, 1]", "[1, 0]", "[]", "[2, 7]"], answer: 0, why: "2 + 7 = 9 at indices 0 and 1." },
  doubts: [{ q: "Can the same element be used twice?", a: "No." }],
  followUps: [{ q: "What if the array is sorted?", a: "Two pointers, O(1) space." }, { q: "What about many queries?" }],
  facts: ["One of the most asked warm-ups."],
  video: { url: "https://www.youtube-nocookie.com/embed/abc" },
};

describe("a problem's extras (0100)", () => {
  it("reads every part, and nothing as none", () => {
    expect(problemExtrasProblems(FULL)).toEqual([]);
    const read = readProblemExtras(FULL);
    expect(read.hints).toHaveLength(2);
    expect(read.followUps[1]).toEqual({ q: "What about many queries?", a: null });
    expect(read.predict?.answer).toBe(0);
    expect(normalizeProblemExtras({})).toEqual(EMPTY_PROBLEM_EXTRAS);
    expect(normalizeProblemExtras(null)).toBe(EMPTY_PROBLEM_EXTRAS);
    expect(normalizeProblemExtras("x")).toBe(EMPTY_PROBLEM_EXTRAS);
    expect(browser.publicExtras).toBe(publicExtras);
  });

  it("names what is wrong, and keeps the rest", () => {
    const problems = problemExtrasProblems({
      ...FULL,
      hints: ["", "ok"],
      related: ["Not A Slug"],
      predict: { input: "x", options: ["a", "a", "b", "c"], answer: 4, why: "" },
      doubts: [{ q: "Q?" }],
      video: { url: "http://example.com/v" },
      facts: Array.from({ length: 11 }, () => "f"),
    });
    expect(problems).toEqual([
      "hints[0]: 1 to 2000 characters",
      "related[0]: a problem's slug",
      "predict.options: four different ones",
      "predict.answer: 0, 1, 2 or 3",
      "predict.why: 1 to 2000 characters",
      "doubts[0].a: 1 to 4000 characters",
      "facts: at most 10",
      "video.url: an https link",
    ]);
    const read = normalizeProblemExtras({ ...FULL, hints: ["", "ok"], predict: { input: "x" } });
    expect(read.hints).toEqual(["ok"]);
    expect(read.predict).toBeNull();
    expect(read.approaches).toHaveLength(2);
  });

  it("keeps an approach whose time or space is explained at length, as launch problems do; past 200 characters, refuses it", () => {
    const long = "O(R*C*4^L) worst case, but pruning on the first letter cuts it far below that bound";
    const approaches = [{ name: "Backtracking", time: long, space: "O(L) for the path", summary: "Walk from each cell." }];
    expect(problemExtrasProblems({ approaches })).toEqual([]);
    expect(readProblemExtras({ approaches }).approaches).toHaveLength(1);
    expect(problemExtrasProblems({ approaches: [{ ...approaches[0], time: "x".repeat(201) }] })).toHaveLength(1);
  });

  it("serves a learner the predict question without its answer, and answers, approaches and the video once the editorial is open", () => {
    const extras = readProblemExtras(FULL);
    const shut = publicExtras(extras, { editorialOpen: false, contestRunning: false });
    expect(shut.predict).toEqual({ input: FULL.predict.input, options: FULL.predict.options });
    expect(JSON.stringify(shut)).not.toContain("indices 0 and 1");
    expect(shut.followUps).toEqual([{ q: "What if the array is sorted?", a: null }, { q: "What about many queries?", a: null }]);
    expect(shut.approaches).toEqual([]);
    expect(shut.video).toBeNull();
    expect(shut.hintCount).toBe(2);
    expect(shut.doubts).toEqual(FULL.doubts);
    const open = publicExtras(extras, { editorialOpen: true, contestRunning: false });
    expect(open.followUps[0]!.a).toBe("Two pointers, O(1) space.");
    expect(open.approaches).toHaveLength(2);
    expect(open.video).toEqual(FULL.video);
    const contest = publicExtras(extras, { editorialOpen: false, contestRunning: true });
    expect(contest).toMatchObject({ hints: [], hintCount: 0, predict: null, followUps: [], approaches: [], video: null, doubts: [], facts: [] });
  });

  it("checks a predict answer and then gives it with why", () => {
    const predict = readProblemExtras(FULL).predict!;
    expect(checkPredict(predict, 0)).toEqual({ correct: true, answer: 0, why: FULL.predict.why });
    expect(checkPredict(predict, 2).correct).toBe(false);
  });

  it("lays the Hinglish over the same places, keeping the answer, the slugs and the video", () => {
    const base = readProblemExtras(FULL);
    const hg = overlayProblemExtras(base, {
      hints: ["Value se index ka map socho."],
      predict: { input: "nums = [2, 7], target = 9", why: "2 + 7 = 9, index 0 aur 1 par.", options: ["[0, 1]"] },
      doubts: [{ q: "Kya ek hi element do baar le sakte hain?", a: "Nahi." }],
      followUps: [{ q: "Agar array sorted ho?" }],
      facts: [""],
    });
    expect(hg.hints).toEqual(["Value se index ka map socho.", "One pass is enough."]);
    expect(hg.predict).toMatchObject({ answer: 0, why: "2 + 7 = 9, index 0 aur 1 par." });
    expect(hg.doubts[0]).toEqual({ q: "Kya ek hi element do baar le sakte hain?", a: "Nahi." });
    expect(hg.followUps[0]).toEqual({ q: "Agar array sorted ho?", a: "Two pointers, O(1) space." });
    expect(hg.facts).toEqual(FULL.facts);
    expect(hg.related).toEqual(FULL.related);
    expect(hg.video).toEqual(FULL.video);
    expect(overlayProblemExtras(base, null)).toBe(base);
  });
});
