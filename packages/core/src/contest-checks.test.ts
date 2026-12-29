import { describe, expect, it } from "vitest";
import {
  anyContestCheck,
  contestChecksOf,
  examplesMayMove,
  isOrder,
  MARK_ALPHABET,
  markDistance,
  NO_CONTEST_CHECKS,
  ownOrder,
  ownTestNumber,
  readMark,
  showMark,
  timesAlike,
  unlike,
  type MadeTest,
} from "./contest-checks.js";

describe("a contest's own checks", () => {
  it("are off wherever nothing says on, and only a true turns one on", () => {
    for (const raw of [undefined, null, {}, [], "order", { order: "true", watermark: 1 }]) expect(contestChecksOf(raw)).toEqual(NO_CONTEST_CHECKS);
    expect(contestChecksOf({ order: true, other: true })).toEqual({ ...NO_CONTEST_CHECKS, order: true });
    expect(anyContestCheck(undefined)).toBe(false);
    expect(anyContestCheck(NO_CONTEST_CHECKS)).toBe(false);
    expect(anyContestCheck({ ...NO_CONTEST_CHECKS, codeQuestions: true })).toBe(true);
  });
});

describe("an order of one's own", () => {
  const letters = ["A", "B", "C", "D", "E"];
  it("is the same on every load, holds every item once, and puts each problem first about equally often", () => {
    expect(ownOrder("att-1", letters)).toEqual(ownOrder("att-1", letters));
    const first = new Map<string, number>();
    for (let i = 0; i < 2000; i++) {
      const own = ownOrder(`${i.toString(16)}-attempt:problems`, letters);
      expect([...own].sort()).toEqual(letters);
      first.set(own[0]!, (first.get(own[0]!) ?? 0) + 1);
    }
    for (const l of letters) expect(first.get(l)! / 2000, l).toBeGreaterThan(0.15);
    for (const l of letters) expect(first.get(l)! / 2000, l).toBeLessThan(0.25);
  });

  it("tells a test's number as the candidate counts: examples in their order, hidden tests as they are", () => {
    // Their page shows the problem's 3rd example first, then the 1st, then the 2nd.
    const order = [2, 0, 1];
    expect([1, 2, 3, 4, 27].map((n) => ownTestNumber(order, n))).toEqual([2, 3, 1, 4, 27]);
    expect(ownTestNumber(undefined, 3)).toBe(3);
    expect(isOrder(order, 3)).toBe(true);
    expect(isOrder(order, 2)).toBe(false);
    expect(isOrder([0, 0, 1], 3)).toBe(false);
  });

  it("leaves examples where they are when the text names one by its place", () => {
    for (const text of ["In the first example, take 3.", "See sample 2.", "Test case #1 is small", "pehle example me", "Doosre sample ka jawab 4 hai", "as in the example above; the previous example", "Example 1"]) {
      expect(examplesMayMove([null, text]), text).toBe(false);
    }
    for (const text of ["For example, 3 and 4.", "The first line has n.", "There are at most 10 tests.", "Print the last index.", ""]) expect(examplesMayMove([undefined, text]), text).toBe(true);
  });
});

describe("the page's code", () => {
  it("is read back however it was typed, and a wrong length is no code", () => {
    expect(new Set(MARK_ALPHABET).size).toBe(MARK_ALPHABET.length);
    expect(showMark("K7MQX4")).toBe("K7M-QX4");
    for (const typed of ["K7M-QX4", " k7m qx4 ", "k7mqx4"]) expect(readMark(typed)).toBe("K7MQX4");
    for (const typed of ["", "K7M", "K7MQX44"]) expect(readMark(typed)).toBeNull();
    expect(markDistance("K7MQX4", "K7MQX4")).toBe(0);
    expect(markDistance("K7MQX4", "K1MQXA")).toBe(2);
  });
});

describe("hidden tests as hard for everyone", () => {
  const numbers = (n: number, from: number) => `${n}\n${Array.from({ length: n }, (_, i) => ((i * 7919 + from) % 90000) + 10000).join(" ")}\n`;
  const set = (from: number): MadeTest[] => [
    { id: "samples-1", hidden: false, input: "1\n5\n", expected: "5\n" },
    { id: "edge-1", hidden: true, input: "1\n0\n", expected: "0\n" },
    ...[3, 4, 5].map((n, i): MadeTest => ({ id: `random_small-${i + 1}`, hidden: true, input: numbers(n, from + i), expected: `${from + i}\n` })),
    ...[1000, 2000].map((n, i): MadeTest => ({ id: `random_large-${i + 1}`, hidden: true, input: numbers(n, from + i), expected: `${from * 3 + i}\n` })),
  ];
  const base = set(1);
  const change = (id: string, by: Partial<MadeTest>) => set(50).map((t) => (t.id === id ? { ...t, ...by } : t));

  it("takes a set of the same shape with other numbers", () => {
    expect(unlike(base, set(50))).toBeNull();
  });

  it("refuses one that is not", () => {
    expect(unlike(base, base)).toMatch(/hardly differ/);
    expect(unlike(base, set(50).slice(1))).toMatch(/6 tests, the problem 7/);
    expect(unlike(base, change("samples-1", { input: "1\n6\n" }))).toMatch(/example samples-1 differs/);
    expect(unlike(base, change("random_large-2", { input: numbers(1200, 50) }))).toMatch(/random_large-2 is not about as long/);
    expect(unlike(base, change("random_large-2", { input: numbers(2000, 50).replaceAll(" ", "\n") }))).toMatch(/not about as long/);
    expect(unlike(base, change("random_small-1", { input: numbers(1000, 2) }))).toMatch(/not about as long/);
    expect(unlike(base, change("edge-1", { id: "edge-2" }))).toMatch(/is edge-2/);
    expect(unlike(base, set(50).map((t) => (t.hidden ? { ...t, expected: "0\n" } : t)))).toMatch(/answers vary less/);
  });

  it("compares the time a solution takes, without minding a few milliseconds", () => {
    expect(timesAlike(20, 150)).toBe(true);
    expect(timesAlike(20, 200)).toBe(false);
    expect(timesAlike(900, 1190)).toBe(true);
    expect(timesAlike(900, 1250)).toBe(false);
    expect(timesAlike(900, 500)).toBe(false);
  });
});
