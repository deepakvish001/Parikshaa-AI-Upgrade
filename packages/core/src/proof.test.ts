import { describe, expect, it } from "vitest";
import {
  contestPoints,
  PROOF_CAUSES,
  PROOF_CONTEST_MAX,
  PROOF_LOWERS,
  PROOF_MAX,
  PROOF_MIN,
  PROOF_PRACTICE_MAX,
  proofChange,
  proofScore,
  type ProofCause,
  type ProofChange,
  type ProofContest,
  type ProofLevel,
  type ProofSolve,
  type ProofState,
} from "./proof.js";

/** The Pramaan Score's rules, held for thousands of made-up learners (each from a seed, so a failure is found again). */
const LEVELS: readonly ProofLevel[] = ["easy", "medium", "hard"];
function chance(seed: number) {
  let a = seed;
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return { next, below: (n: number) => Math.floor(next() * n) };
}
type Chance = ReturnType<typeof chance>;
const aSolve = (r: Chance): ProofSolve => ({ topic: `t${r.below(20)}`, level: LEVELS[r.below(3)]!, rechecked: r.next() < 0.4 });
const aContest = (r: Chance): ProofContest => ({ solved: { easy: r.below(6), medium: r.below(5), hard: r.below(4) } });
const many = <T>(n: number, make: () => T): T[] => Array.from({ length: n }, make);
const aState = (r: Chance): ProofState => ({ solves: many(r.below(r.next() < 0.2 ? 2000 : 60), () => aSolve(r)), contests: many(r.below(12), () => aContest(r)) });
const SEEDS = Array.from({ length: 1500 }, (_, i) => i + 1);

describe("the score", () => {
  it("is never outside 300 to 900, a whole number, and the sum of its parts", () => {
    for (const seed of SEEDS) {
      const p = proofScore(aState(chance(seed)));
      expect(p.score, `seed ${seed}`).toBeGreaterThanOrEqual(PROOF_MIN);
      expect(p.score, `seed ${seed}`).toBeLessThanOrEqual(PROOF_MAX);
      expect(Number.isInteger(p.score)).toBe(true);
      expect(p.score).toBe(PROOF_MIN + p.practice + p.proctored);
    }
  });

  it("is 300 for nothing, and practice alone never passes 600, however much of it there is", () => {
    expect(proofScore({ solves: [], contests: [] })).toEqual({ score: 300, practice: 0, proctored: 0, topics: [] });
    for (const seed of SEEDS) expect(proofScore({ ...aState(chance(seed)), contests: [] }).score, `seed ${seed}`).toBeLessThanOrEqual(PROOF_MIN + PROOF_PRACTICE_MAX);
    const everything = LEVELS.flatMap((level) => many(20, () => 0).flatMap((_, t) => many(50, () => ({ topic: `t${t}`, level, rechecked: true }))));
    expect(proofScore({ solves: everything, contests: [] }).score).toBe(600);
    expect(proofScore({ solves: everything, contests: many(10, () => ({ solved: { easy: 9, medium: 9, hard: 9 } })) }).score).toBe(900);
  });

  it("never falls for a solve, a passed re-check or a contest more, and never rises for one less", () => {
    for (const seed of SEEDS) {
      const r = chance(seed);
      const state = aState(r);
      const now = proofScore(state).score;
      expect(proofScore({ ...state, solves: [...state.solves, aSolve(r)] }).score, `seed ${seed}`).toBeGreaterThanOrEqual(now);
      expect(proofScore({ ...state, contests: [...state.contests, aContest(r)] }).score, `seed ${seed}`).toBeGreaterThanOrEqual(now);
      if (state.solves.length === 0) continue;
      const at = r.below(state.solves.length);
      expect(proofScore({ ...state, solves: state.solves.map((s, i) => (i === at ? { ...s, rechecked: true } : s)) }).score, `seed ${seed}`).toBeGreaterThanOrEqual(now);
      expect(proofScore({ ...state, solves: state.solves.filter((_, i) => i !== at) }).score, `seed ${seed}`).toBeLessThanOrEqual(now);
    }
  });

  it("does not depend on the order things came in", () => {
    for (const seed of SEEDS.slice(0, 300)) {
      const state = aState(chance(seed));
      expect(proofScore({ solves: [...state.solves].reverse(), contests: [...state.contests].reverse() })).toEqual(proofScore(state));
    }
  });

  it("gains little from many easy problems of one topic, and more from new topics and harder ones", () => {
    const easy = (n: number, topic: (i: number) => string): number => proofScore({ solves: Array.from({ length: n }, (_, i) => ({ topic: topic(i), level: "easy", rechecked: false })), contests: [] }).practice;
    expect(easy(500, () => "arrays")).toBeLessThanOrEqual(4);
    expect(easy(10, (i) => `t${i}`)).toBe(20);
    const one = (level: ProofLevel, rechecked = false) => proofScore({ solves: [{ topic: "graphs", level, rechecked }], contests: [] }).practice;
    expect([one("easy"), one("medium"), one("hard"), one("hard", true)]).toEqual([2, 5, 9, 11]);
  });

  it("gives one contest at most its share, and nothing for one nobody solved", () => {
    expect(contestPoints({ solved: { easy: 1, medium: 1, hard: 0 } })).toBe(28);
    expect(contestPoints({ solved: { easy: 9, medium: 9, hard: 9 } })).toBe(PROOF_CONTEST_MAX);
    expect(contestPoints({ solved: { easy: 0, medium: 0, hard: 0 } })).toBe(0);
  });
});

/** What happens to one learner, in some order, each kept as the API keeps it: a new state and one row. */
function aLife(r: Chance, steps: number): { readonly rows: readonly ProofChange[]; readonly state: ProofState } {
  let state: ProofState = { solves: [], contests: [] };
  let aside: ProofContest[] = [];
  const rows: ProofChange[] = [];
  const move = (next: ProofState, cause: ProofCause) => {
    rows.push(proofChange(rows.at(-1)?.after ?? PROOF_MIN, next, cause));
    state = next;
  };
  for (let i = 0; i < steps; i++) {
    const { solves, contests } = state;
    const at = r.below(Math.max(1, solves.length));
    switch (r.below(6)) {
      case 0:
      case 1:
        move({ ...state, solves: [...solves, { ...aSolve(r), rechecked: false }] }, "verified");
        break;
      case 2:
        if (solves.length > 0) move({ ...state, solves: solves.map((s, k) => (k === at ? { ...s, rechecked: true } : s)) }, "recheck_passed");
        break;
      case 3:
        if (solves.length > 0) move({ ...state, solves: solves.filter((_, k) => k !== at) }, "recheck_failed");
        break;
      case 4:
        move({ ...state, contests: [...contests, aContest(r)] }, "contest");
        break;
      default:
        if (r.next() < 0.5 && contests.length > 0) {
          aside = [...aside, contests[0]!];
          move({ ...state, contests: contests.slice(1) }, "case_confirmed");
        } else if (aside.length > 0) {
          const [back, ...rest] = aside as [ProofContest, ...ProofContest[]];
          aside = rest;
          move({ ...state, contests: [...contests, back] }, "case_overturned");
        }
    }
  }
  return { rows, state };
}

describe("its history", () => {
  it("always sums to the score, each row starting where the last one ended", () => {
    for (const seed of SEEDS.slice(0, 600)) {
      const { rows, state } = aLife(chance(seed), 40);
      expect(PROOF_MIN + rows.reduce((sum, row) => sum + row.change, 0), `seed ${seed}`).toBe(proofScore(state).score);
      rows.forEach((row, i) => {
        expect(row.before).toBe(rows[i - 1]?.after ?? PROOF_MIN);
        expect(row.after).toBe(row.before + row.change);
        expect(row.after).toBeGreaterThanOrEqual(PROOF_MIN);
        expect(row.after).toBeLessThanOrEqual(PROOF_MAX);
      });
    }
  });

  it("falls for a re-check not passed and a confirmed case alone", () => {
    expect([...PROOF_LOWERS].sort()).toEqual(["case_confirmed", "recheck_failed"]);
    for (const seed of SEEDS.slice(0, 600)) for (const row of aLife(chance(seed), 40).rows) if (row.change < 0) expect(PROOF_LOWERS.has(row.cause), `seed ${seed}: ${row.cause}`).toBe(true);
    for (const cause of PROOF_CAUSES) {
      const fall = () => proofChange(500, { solves: [], contests: [] }, cause);
      if (PROOF_LOWERS.has(cause)) expect(fall()).toEqual({ change: -200, before: 500, after: 300, cause });
      else expect(fall).toThrow();
    }
  });
});
