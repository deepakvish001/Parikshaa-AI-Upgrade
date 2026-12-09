import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { execute, stopApplied, StopTracker, type TestStatus } from "./execute.js";

/**
 * A contest's Submit stops early (docs/learn/CONTEST.md §5.5, lane C1a): at the first failure in ICPC, past the rest of
 * an IOI group once one of its tests fails, after a second time limit, or once its time is spent. Tests not run have
 * no result.
 */

const statuses = (s: string): TestStatus[] =>
  [...s].map((c) => (c === "A" ? "passed" : c === "W" ? "wrong_answer" : c === "T" ? "time_limit" : "runtime_error"));

const ranOf = (s: string, rule: Parameters<typeof stopApplied>[1]) => stopApplied(statuses(s).map((status) => ({ status })), rule);

describe("the stop rule", () => {
  it("stops at the first failure in ICPC", () => {
    expect(ranOf("AAWAA", { afterFailures: 1 })).toEqual({ ran: [0, 1, 2].map((index) => ({ index, result: { status: index === 2 ? "wrong_answer" : "passed" } })), stoppedEarly: true });
    expect(ranOf("AAA", { afterFailures: 1 }).stoppedEarly).toBe(false);
  });

  it("skips the rest of an IOI group at its first failure, and goes on to the next group", () => {
    const groups = [
      { from: 1, to: 3 },
      { from: 4, to: 6 },
    ];
    expect(ranOf("AWAAAA", { groups }).ran.map((r) => r.index)).toEqual([0, 1, 3, 4, 5]);
    expect(ranOf("AWAAAA", { groups }).stoppedEarly).toBe(true);
    // A test outside any group runs whatever happened before it.
    expect(ranOf("WAAA", { groups: [{ from: 1, to: 2 }] }).ran.map((r) => r.index)).toEqual([0, 2, 3]);
  });

  it("stops after a second time limit", () => {
    expect(ranOf("TATAA", {}).ran.map((r) => r.index)).toEqual([0, 1, 2]);
    expect(ranOf("TATAA", { timeLimits: 3 }).ran.map((r) => r.index)).toEqual([0, 1, 2, 3, 4]);
  });

  it("stops before a test once the time is spent", () => {
    let now = 0;
    const tracker = new StopTracker({ wallMs: 100 }, () => now);
    expect(tracker.next(0)).toBe("run");
    tracker.record(0, "passed");
    now = 99;
    expect(tracker.next(1)).toBe("run");
    now = 100;
    expect(tracker.next(2)).toBe("stop");
    expect(tracker.stoppedEarly).toBe(true);
  });
});

describe("a run with a stop rule", () => {
  it("runs a program only up to its first failure, and says so", async () => {
    const options = { workRoot: await mkdtemp(join(tmpdir(), "runner-stop-")), slot: null };
    const tests = ["1", "2", "3", "4", "5"].map((n) => ({ id: `t${n}`, input: `${n}\n`, expected: n === "3" ? "x\n" : `${n}\n` }));
    const result = await execute({ language: "python", source: "print(input())", tests, stop: { afterFailures: 1, wallMs: 30_000 } }, options);
    expect(result.compiled && result.tests.map((t) => t.status)).toEqual(["passed", "passed", "wrong_answer"]);
    expect(result.compiled && result.stoppedEarly).toBe(true);
    const all = await execute({ language: "python", source: "print(input())", tests }, options);
    expect(all.compiled && all.tests.length).toBe(5);
    expect(all.compiled && "stoppedEarly" in all).toBe(false);
  });
});
