import { describe, expect, it } from "vitest";
import { contestSettingsProblems, DEFAULT_CONTEST_LEARN_SETTINGS, nextBand, placeOf, scoreRun } from "./learn-contests.js";

/** TP6: a run of a past contest against its clock, and the staff's settings. */
const MIN = 60_000;
const problems = [{ id: "a", points: 100 }, { id: "b", points: 200 }];
const sub = (problemId: string, status: string, minute: number) => ({ problemId, status, at: 1_000_000 + minute * MIN });
const run = (submissions: readonly ReturnType<typeof sub>[]) => scoreRun({ problems, submissions, startedAt: 1_000_000, endsAt: 1_000_000 + 60 * MIN, penaltyMinutes: 20 });

describe("scoreRun", () => {
  it("counts the first accepted answer, wrong tries before it, and never a compile error", () => {
    expect(run([sub("a", "wrong_answer", 3), sub("a", "compile_error", 4), sub("a", "passed", 10), sub("a", "wrong_answer", 12), sub("b", "time_limit", 20)])).toEqual({
      solved: 1,
      penalty: 30,
      points: 100,
      cells: [{ minute: 10, wrong: 1 }, { minute: null, wrong: 1 }],
    });
  });
  it("leaves out what came before the start or from the end on, and orders by time", () => {
    expect(run([sub("a", "passed", -1), sub("b", "passed", 60)]).solved).toBe(0);
    expect(run([sub("a", "passed", 9), sub("a", "wrong_answer", 2)]).cells[0]).toEqual({ minute: 9, wrong: 1 });
  });
});

describe("placeOf", () => {
  const field = [{ solved: 2, penalty: 50, score: 300 }, { solved: 1, penalty: 30, score: 100 }, { solved: 1, penalty: 90, score: 40 }];
  it("ranks by solved then penalty, a tie sharing the place", () => {
    expect(placeOf(run([sub("a", "passed", 30)]), field, "icpc")).toBe(2);
    expect(placeOf(run([sub("a", "passed", 31)]), field, "icpc")).toBe(3);
    expect(placeOf(run([]), field, "icpc")).toBe(4);
  });
  it("ranks an IOI contest by points", () => expect(placeOf(run([sub("b", "passed", 1)]), field, "ioi")).toBe(2));
});

describe("the settings", () => {
  it("takes the default, and names each problem of a wrong one", () => {
    expect(contestSettingsProblems(DEFAULT_CONTEST_LEARN_SETTINGS)).toEqual([]);
    expect(contestSettingsProblems({ title: " ", lede: "x".repeat(241), autoRate: true, minField: 1, rankCoins: [10, 20, 0] })).toHaveLength(5);
  });
  it("says how far the next band is", () => {
    expect(nextBand(null)).toBeNull();
    expect(nextBand(1500)).toEqual({ name: "Expert", from: 1600, toGo: 100 });
    expect(nextBand(2300)).toBeNull();
  });
});
