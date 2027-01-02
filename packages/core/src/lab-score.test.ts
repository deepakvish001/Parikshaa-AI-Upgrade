import { describe, expect, it } from "vitest";
import type { LabColumnValues, LabValue } from "./lab-check.js";
import { betterScore, labScore, LAB_METRICS, passesBar, scoreText, scoreTold, scoringProblems, type LabMetric } from "./lab-score.js";

/** Sixty rows, scored by scikit-learn 1.8.0 on the same numbers; chances to one place, so that many are alike. */
const CASES = {"t": [68.4, 27.0, 53.8, 44.9, 45.9, 48.1, 31.8, 47.9, 42.2, 79.9, 52.0, 46.8, 47.5, 44.0, 40.5, 46.5, 54.3, 47.9, 58.6, 48.2, 50.2, 63.9, 54.9, 45.5, 48.4, 54.9, 67.4, 47.6, 47.8, 59.0, 42.0, 47.4, 57.9, 55.2, 50.8, 56.0, 24.5, 59.2, 41.4, 35.0, 52.5, 56.3, 46.0, 40.3, 50.2, 49.5, 62.7, 56.7, 51.7, 60.0, 48.2, 41.7, 55.3, 55.2, 48.1, 43.0, 52.1, 27.6, 56.2, 54.4], "g": [61.84, 27.25, 49.94, 47.93, 37.76, 44.44, 34.64, 52.53, 33.57, 77.91, 53.31, 44.36, 53.86, 39.24, 41.92, 42.31, 59.92, 47.81, 57.11, 41.33, 56.93, 66.91, 57.91, 50.05, 49.8, 52.34, 64.2, 44.4, 53.28, 53.16, 39.61, 46.12, 58.8, 57.5, 45.8, 49.08, 24.48, 64.05, 44.43, 35.86, 51.23, 57.47, 45.03, 43.57, 47.02, 50.04, 62.26, 58.87, 52.6, 70.2, 54.19, 47.69, 47.14, 53.84, 45.67, 45.13, 42.98, 32.3, 60.47, 49.19], "b": [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0], "p": [0.6, 0.4, 0.9, 0.0, 0.2, 0.8, 0.5, 0.4, 0.5, 0.6, 0.7, 0.4, 0.4, 0.5, 0.5, 0.7, 0.4, 0.6, 0.3, 0.0, 0.6, 0.6, 0.7, 0.7, 0.5, 0.2, 0.8, 0.1, 0.6, 0.9, 0.7, 0.1, 0.1, 0.6, 0.5, 0.2, 0.3, 0.7, 0.1, 0.6, 0.5, 0.5, 0.0, 0.8, 0.6, 0.3, 0.4, 0.4, 0.6, 0.1, 0.6, 0.1, 0.4, 0.6, 0.6, 0.1, 0.4, 0.6, 0.4, 0.3], "h": [1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0], "c": ["milk","kapi","milk","kapi","tea","milk","tea","milk","milk","kapi","kapi","milk","kapi","milk","kapi","milk","tea","kapi","milk","milk","milk","milk","milk","milk","tea","kapi","kapi","tea","milk","tea","tea","tea","milk","kapi","tea","kapi","kapi","tea","tea","tea","milk","tea","milk","milk","kapi","milk","milk","kapi","milk","tea","kapi","kapi","milk","milk","milk","kapi","kapi","kapi","tea","kapi"], "q": ["milk","kapi","milk","kapi","tea","tea","tea","milk","milk","kapi","kapi","milk","tea","tea","kapi","milk","tea","tea","tea","milk","milk","tea","milk","milk","tea","kapi","tea","tea","milk","tea","tea","tea","milk","tea","tea","kapi","kapi","tea","tea","tea","tea","tea","tea","milk","tea","milk","tea","kapi","milk","tea","kapi","tea","milk","milk","milk","kapi","tea","kapi","tea","kapi"], "mae": 3.635666666666667, "rmse": 4.395464328903906, "accuracy": 0.7666666666666667, "f1": 0.6363636363636364, "auc": 0.8626444159178435, "ap": 0.7481384221653499};
const list = (columns: LabColumnValues, n: number, more: Partial<LabValue> = {}): LabValue => ({ t: "list", type: "ndarray", n, cut: false, names: [], columns: [columns], index: [], ...more });
const nums = (v: readonly (number | null | "inf")[], more: Partial<LabValue> = {}) => list({ k: "number", v }, v.length, more);
const words = (v: readonly string[]) => list({ k: "text", d: [...new Set(v)], c: v.map((x) => [...new Set(v)].indexOf(x)) }, v.length);
const score = (metric: LabMetric, got: LabValue, truth: readonly (number | string)[]) => labScore({ metric }, "guess", got, truth.map(String));

describe("a score", () => {
  it("is scikit-learn's own, with guesses alike too", () => {
    expect(score("mae", nums(CASES.g), CASES.t)).toBeCloseTo(CASES.mae, 9);
    expect(score("rmse", nums(CASES.g), CASES.t)).toBeCloseTo(CASES.rmse, 9);
    expect(score("accuracy", words(CASES.q), CASES.c)).toBeCloseTo(CASES.accuracy, 9);
    expect(score("f1", nums(CASES.h), CASES.b)).toBeCloseTo(CASES.f1, 9);
    expect(score("auc", nums(CASES.p), CASES.b)).toBeCloseTo(CASES.auc, 9);
    expect(score("ap", nums(CASES.p), CASES.b)).toBeCloseTo(CASES.ap, 9);
  });

  it("takes a Series, a table of one column, and True and False for 1 and 0", () => {
    expect(score("mae", nums([1, 2], { t: "series" }), [1, 4])).toBe(1);
    expect(score("mae", nums([1, 2], { t: "table", names: ["y"] }), [1, 4])).toBe(1);
    expect(score("f1", list({ k: "bool", v: [true, false] }, 2), [1, 0])).toBe(1);
    expect(score("accuracy", list({ k: "bool", v: [true, false] }, 2), [1, 1])).toBe(0.5);
    expect(score("f1", nums([0, 0]), [1, 0])).toBe(0);
  });

  it("says in words why there is none", () => {
    const en = (s: ReturnType<typeof score>) => (typeof s === "number" ? s : s.en);
    expect(en(score("mae", nums([1]), [1, 2]))).toBe("`guess` has 1 guesses. There are 2 rows to guess for.");
    expect(en(score("mae", nums([1, null]), [1, 2]))).toContain("1 guesses in `guess` are empty");
    expect(en(score("mae", nums([1, "inf"]), [1, 2]))).toContain("endless");
    expect(en(score("mae", words(["a", "b"]), [1, 2]))).toContain("holds text");
    expect(en(score("f1", nums([0.4, 1]), [1, 0]))).toContain("1 or 0 for each row");
    expect(en(score("mae", { ...nums([1, 2]), t: "one" }, [1, 2]))).toContain("one guess for each row");
    expect(en(score("mae", nums([], { n: 2, cut: true }), [1, 2]))).toContain("too large");
  });
});

it("is told so that one not enough never reads as if it were", () => {
  expect([scoreText("mae", 4500), scoreText("mae", 4500.2), scoreText("mae", 1234567), scoreText("rmse", 0.301)]).toEqual(["4,500", "4,501", "12,34,567", "0.31"]);
  // Told no finer, and never across the bar.
  expect([scoreTold("mae", 25, 24.98765), scoreTold("mae", 120.5, 120.4), scoreTold("mae", 25, 25.001), scoreTold("auc", 0.8005, 0.8007), scoreTold("auc", 0.9, 0.84999)]).toEqual([24.99, 120.5, 25.01, 0.8005, 0.849]);
  expect([scoreText("auc", 0.85), scoreText("auc", 0.84999), scoreText("f1", 1)]).toEqual(["0.850", "0.849", "1.000"]);
  expect([passesBar("mae", 10, 10), passesBar("mae", 10, 10.1), passesBar("auc", 0.8, 0.8), passesBar("auc", 0.8, 0.79)]).toEqual([true, false, true, false]);
  expect([betterScore("mae", 1, 2), betterScore("auc", 1, 2)]).toEqual([true, false]);
  expect(Object.keys(LAB_METRICS)).toHaveLength(6);
});

it("needs answers that can be scored", () => {
  const lines = (of: (i: number) => number | string, n = 60) => `${Array.from({ length: n }, (_, i) => of(i)).join("\n")}\n`;
  const fine = { metric: "auc", bar: 0.8, content: lines((i) => i % 2), other: lines((i) => (i + 1) % 2) } as const;
  expect(scoringProblems(fine)).toEqual([]);
  expect(scoringProblems({ ...fine, bar: 80 })).toEqual(["score: the bar is a share, above 0 and at most 1"]);
  expect(scoringProblems({ ...fine, other: fine.content })).toEqual(["score: the second table's answers are the first's"]);
  expect(scoringProblems({ ...fine, content: lines(() => 1) })).toEqual(["score content: auc needs both 0 and 1, and nothing else"]);
  expect(scoringProblems({ ...fine, metric: "mae", bar: 5, content: lines((i) => (i === 3 ? "x" : i), 20) })).toEqual(["score content: 20 answers, at least 50", "score content: an answer that is no number"]);
});
