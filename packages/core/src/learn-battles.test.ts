import { describe, expect, it } from "vitest";
import { BATTLE_AWAY_S, BATTLE_PACES, battleDelta, battleOutcome, battleReach, computerTries, type BattleStanding } from "./learn-battles.js";

const at = (s: number) => s * 1000;
const clock = { startsAt: at(0), endsAt: at(600) };
const side = (more: Partial<BattleStanding> = {}): BattleStanding => ({ solvedAt: null, best: 0, pendingAt: null, quitAt: null, seenAt: at(100), ...more });

describe("who won", () => {
  it("nobody, while both are there and the clock runs", () => {
    expect(battleOutcome([side(), side()], clock, at(120))).toBeNull();
  });

  it("the first to pass every test, by when the code came in", () => {
    expect(battleOutcome([side({ solvedAt: at(90) }), side({ solvedAt: at(80) })], clock, at(100))).toEqual({ winner: 2, by: "solved", at: at(80) });
    expect(battleOutcome([side({ solvedAt: at(90) }), side({ best: 17 })], clock, at(100))).toEqual({ winner: 1, by: "solved", at: at(90) });
  });

  it("nobody yet while an earlier try of the other one is with the judge; a later one does not hold it", () => {
    expect(battleOutcome([side({ solvedAt: at(90) }), side({ pendingAt: at(85) })], clock, at(100))).toBeNull();
    expect(battleOutcome([side({ solvedAt: at(90) }), side({ pendingAt: at(95) })], clock, at(100))?.winner).toBe(1);
  });

  it("whoever passed more when time is up; as many is a draw; not before the last try has its verdict", () => {
    expect(battleOutcome([side({ best: 4 }), side({ best: 9 })], clock, at(600))).toEqual({ winner: 2, by: "time", at: at(600) });
    expect(battleOutcome([side({ best: 9 }), side({ best: 9 })], clock, at(601))).toEqual({ winner: 0, by: "time", at: at(600) });
    expect(battleOutcome([side({ best: 9, pendingAt: at(599) }), side()], clock, at(601))).toBeNull();
  });

  it("the one who stayed", () => {
    expect(battleOutcome([side({ quitAt: at(50) }), side()], clock, at(51))).toEqual({ winner: 2, by: "quit", at: at(50) });
    // Solved before the other gave up is solved; after it, too late.
    expect(battleOutcome([side({ quitAt: at(50) }), side({ solvedAt: at(40) })], clock, at(51))?.by).toBe("solved");
    expect(battleOutcome([side({ quitAt: at(50) }), side({ solvedAt: at(55) })], clock, at(56))).toEqual({ winner: 2, by: "quit", at: at(50) });
    const away = at(100 + BATTLE_AWAY_S);
    expect(battleOutcome([side(), side({ seenAt: away - 1000 })], clock, away)).toEqual({ winner: 2, by: "away", at: away });
    expect(battleOutcome([side(), side({ seenAt: away - 1000 })], clock, away - 1)).toBeNull();
  });

  it("neither, when both are away: the clock decides", () => {
    expect(battleOutcome([side(), side()], clock, at(500))).toBeNull();
    expect(battleOutcome([side(), side({ best: 1 })], clock, at(600))).toEqual({ winner: 2, by: "time", at: at(600) });
  });

  it("counts being away from the start, and never the computer's", () => {
    expect(battleOutcome([side({ seenAt: at(-60) }), side({ seenAt: null })], clock, at(BATTLE_AWAY_S - 1))).toBeNull();
    expect(battleOutcome([side({ seenAt: at(-60) }), side({ seenAt: null })], clock, at(BATTLE_AWAY_S))?.winner).toBe(2);
  });
});

describe("the computer", () => {
  it("does the same in the same battle, passes more each time, and all of the tests only at its last", () => {
    for (const pace of BATTLE_PACES) {
      for (let i = 0; i < 200; i++) {
        const tests = 1 + (i % 60);
        const tries = computerTries(`b${i}`, pace, 10, tests);
        expect(tries).toEqual(computerTries(`b${i}`, pace, 10, tests));
        tries.forEach((t, k) => {
          expect(t.at).toBeGreaterThan(20);
          expect(t.at).toBeLessThan(600);
          expect(t.passed).toBeGreaterThanOrEqual(0);
          expect(t.passed).toBeLessThanOrEqual(tests);
          if (k > 0) expect([t.at > tries[k - 1]!.at, t.passed >= tries[k - 1]!.passed]).toEqual([true, true]);
          if (t.passed === tests) expect(k).toBe(tries.length - 1);
        });
      }
    }
  });

  it("is quicker by its pace, and a relaxed one leaves some unsolved", () => {
    const solved = (pace: "relaxed" | "steady" | "fast") => [...Array(300)].map((_, i) => computerTries(`x${i}`, pace, 10, 20).find((t) => t.passed === 20)?.at ?? null);
    const [relaxed, steady, fast] = [solved("relaxed"), solved("steady"), solved("fast")];
    expect(fast.every((t) => t !== null && t <= 300)).toBe(true);
    expect(steady.every((t) => t !== null && t > 300 && t <= 510)).toBe(true);
    const missed = relaxed.filter((t) => t === null).length;
    expect(missed).toBeGreaterThan(100);
    expect(missed).toBeLessThan(260);
  });
});

describe("the rating", () => {
  it("moves as much one way as the other, more for what was not expected", () => {
    expect(battleDelta(1200, 1200, 1)).toBe(16);
    expect(battleDelta(1200, 1200, 0)).toBe(-16);
    expect(battleDelta(1200, 1200, 0.5)).toBe(0);
    expect(battleDelta(1200, 1500, 1)).toBeGreaterThan(battleDelta(1500, 1200, 1));
    expect(battleDelta(1200, 1500, 1)).toBe(-battleDelta(1500, 1200, 0));
  });

  it("looks near at first, then further, then anywhere", () => {
    expect([battleReach(0), battleReach(12), battleReach(30)]).toEqual([100, 200, Number.POSITIVE_INFINITY]);
  });
});
