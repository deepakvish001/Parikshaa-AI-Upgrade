import { describe, expect, it } from "vitest";
import { repairOf, stageTestNeed } from "./learn-stage-tests.js";

const place = (name: string, ...problems: string[]) => ({ name, problems: problems.map((p) => ({ slug: p.replace("+", ""), solved: p.endsWith("+") })) });
const names = (wrong: string[][], places: ReturnType<typeof place>[]) => repairOf(wrong, places).map((r) => [r.place.name, r.problems.map((p) => p.slug)]);

describe("what to go over again after a stage test", () => {
  const course = [place("loops", "l1", "l2+", "l3", "l4", "l5"), place("arrays", "a1", "a2"), place("strings", "s1+"), place("sorting", "o1")];

  it("takes the chapters the wrong problems point to, those that cover most of them first, at most three", () => {
    expect(names([["a1"], ["l3", "o1"], ["l1", "o1"], ["s1"]], course)).toEqual([
      // Two wrong problems point to loops and to sorting: the earlier one covers both, so what is left comes before the other.
      ["loops", ["l1", "l3", "l4"]],
      ["arrays", ["a1", "a2"]],
      ["strings", []],
    ]);
  });

  it("gives the related problems first, leaves out the solved, and names a chapter once however often it is pointed to", () => {
    expect(names([["l5", "l2", "l5"], ["l5"]], course)).toEqual([["loops", ["l5", "l1", "l3"]]]);
  });

  it("has nothing where nothing points anywhere in the course", () => {
    expect(names([[], ["elsewhere"]], course)).toEqual([]);
    expect(names([], course)).toEqual([]);
  });
});

describe("the pass mark", () => {
  it("is the fewest problems whose share reaches the percent, as the database counts it", () => {
    for (let total = 1; total <= 60; total++)
      for (let percent = 1; percent <= 100; percent++) {
        const need = stageTestNeed(total, percent);
        expect(need * 100 >= percent * total && (need - 1) * 100 < percent * total).toBe(true);
      }
  });
});
