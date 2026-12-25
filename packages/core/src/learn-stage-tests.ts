import type { TextLanguage } from "./text-language.js";

/**
 * Stage tests (migration 0116; docs/content/curriculum/DSA-CP.md §8): the shapes the API answers and Learn reads, and
 * the rule that picks what to repair after a test that was not passed. A client gets its types only (browser.ts).
 *
 * Every time is the server's, as ISO text. A page counts down from `endsAt` by `now`, never by the device's clock.
 */

/** A stage's own test, or a practice contest (migration 0119): the same clock and pages, open at any time, and nothing hangs on it. */
export type StageTestKind = "test" | "contest";

/** How an attempt that is over came out. */
export interface StageTestOutcome {
  readonly attemptId: string;
  readonly solved: number;
  readonly total: number;
  readonly passed: boolean;
  readonly finishedAt: string;
}

/** A test in the list. */
export interface StageTestRow {
  readonly id: string;
  readonly kind: StageTestKind;
  readonly title: string;
  /** The title's language. */
  readonly textLanguage: TextLanguage;
  /** The module it comes after. */
  readonly afterModule: string;
  readonly minutes: number;
  /** Problems in the set the next start gives. */
  readonly problems: number;
  readonly passPercent: number;
  /** Problems to solve of those `problems` to pass. */
  readonly need: number;
  /** How many sets of problems it has: the first try and the retakes. With one, every try has the same problems. */
  readonly sets: number;
  /** Attempts of mine that are over. */
  readonly attempts: number;
  /** Passed in any of them. */
  readonly passed: boolean;
  /** Mine: passed first, then most solved, then the newest. Null before the first. */
  readonly best: StageTestOutcome | null;
  readonly last: StageTestOutcome | null;
}

export interface StageTestStage {
  /** The curriculum's stage (S0); null for a course without stages. */
  readonly stage: string | null;
  readonly title: string | null;
  /** The course's address. */
  readonly track: string;
  readonly stageTests: readonly StageTestRow[];
}

/** My attempt under way. */
export interface StageTestRunning {
  readonly attemptId: string;
  readonly testId: string;
  readonly kind: StageTestKind;
  readonly title: string;
  readonly startedAt: string;
  readonly endsAt: string;
  readonly now: string;
}

export interface StageTestList {
  /** The stage tests: a stage is the learner's once each of its own is passed. */
  readonly stages: readonly StageTestStage[];
  /** The practice contests, by the stage they are for. Never among `stages`. */
  readonly contests: readonly StageTestStage[];
  readonly running: StageTestRunning | null;
}

/** A problem of the attempt, as its list shows it. */
export interface StageTestProblem {
  readonly slug: string;
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard";
  readonly kind: "mcq" | "short" | "numeric" | "code";
  readonly status: "solved" | "attempted" | null;
  /** My submissions of it in this attempt. */
  readonly tries: number;
  /** The newest judged one's verdict (`passed`, `wrong_answer`, …); null for none. */
  readonly verdict: string | null;
  /** Seconds from the start to its first accepted submission; null when not solved. */
  readonly solvedAfter: number | null;
  /** One of mine came in in time and has no verdict yet: it still counts, so a result may change. */
  readonly checking: boolean;
}

/** A chapter to go over again, with problems of it I have not solved. */
export interface StageTestRepairChapter {
  /** Null for problems that stand in a module before any lesson. */
  readonly lesson: { readonly slug: string; readonly title: string } | null;
  readonly module: string;
  /** At most three, those nearest to what went wrong first. Empty when I have solved them all. */
  readonly problems: readonly { readonly slug: string; readonly title: string; readonly difficulty: "easy" | "medium" | "hard"; readonly status: "attempted" | null }[];
}

export interface StageTestResult {
  readonly solved: number;
  readonly total: number;
  readonly passed: boolean;
  readonly finishedAt: string;
  readonly endedBy: "learner" | "clock";
  readonly usedSeconds: number;
  /** At most three chapters; empty after a test's pass. A contest names them for whatever was not solved. */
  readonly repair: readonly StageTestRepairChapter[];
}

export interface StageTestAttemptView {
  readonly id: string;
  readonly testId: string;
  readonly kind: StageTestKind;
  readonly title: string;
  readonly textLanguage: TextLanguage;
  readonly stage: string | null;
  readonly track: string;
  readonly state: "running" | "over";
  readonly startedAt: string;
  readonly endsAt: string;
  readonly now: string;
  readonly minutes: number;
  readonly passPercent: number;
  /** Problems to solve to pass. */
  readonly need: number;
  /** Which of the test's sets it is, from 1: 1 is the first try's. */
  readonly set: number;
  /** How many sets it has now. With one, a new try has these same problems. */
  readonly sets: number;
  readonly problems: readonly StageTestProblem[];
  /** Null while it runs. */
  readonly result: StageTestResult | null;
}

/** Problems to solve of `total` for `passPercent`: the server's own rule (solved × 100 ≥ percent × total). */
export const stageTestNeed = (total: number, passPercent: number): number => Math.ceil((total * passPercent) / 100);

/** Chapters to repair, and problems of each, at most. */
export const REPAIR_CHAPTERS = 3;
export const REPAIR_PROBLEMS = 3;

/** A place in the course a problem stands in: its chapter (the lesson it follows), or its module where none is before it. */
export interface RepairPlace {
  /** Its practice problems, in the course's order. */
  readonly problems: readonly { readonly slug: string; readonly solved: boolean }[];
}

/**
 * What to go over again: the chapters that the wrong problems' related practice problems stand in. `wrong`: each wrong
 * problem's related slugs; `places` in the course's order. First the chapter most of the wrong problems not covered
 * yet point to, and so on; equal ones by how many point to them in all, then the earlier in the course. Of each, the
 * problems not solved yet, the related ones first.
 */
export function repairOf<T extends RepairPlace>(wrong: readonly (readonly string[])[], places: readonly T[]): readonly { readonly place: T; readonly problems: readonly T["problems"][number][] }[] {
  const placeOf = new Map<string, number>();
  places.forEach((place, i) => place.problems.forEach((p) => placeOf.has(p.slug) || placeOf.set(p.slug, i)));
  // Each wrong problem's places, once each.
  const points = wrong.map((related) => new Set(related.flatMap((slug) => placeOf.get(slug) ?? [])));
  const all = new Map<number, number>();
  for (const set of points) for (const i of set) all.set(i, (all.get(i) ?? 0) + 1);
  const picked: number[] = [];
  while (picked.length < REPAIR_CHAPTERS && picked.length < all.size) {
    const open = points.filter((set) => !picked.some((i) => set.has(i)));
    const fresh = (i: number) => open.filter((set) => set.has(i)).length;
    const [next] = [...all.keys()].filter((i) => !picked.includes(i)).sort((a, b) => fresh(b) - fresh(a) || all.get(b)! - all.get(a)! || a - b);
    picked.push(next!);
  }
  const related = new Set(wrong.flat());
  return picked.map((i) => {
    const left: readonly T["problems"][number][] = places[i]!.problems.filter((p) => !p.solved);
    return { place: places[i]!, problems: [...left.filter((p) => related.has(p.slug)), ...left.filter((p) => !related.has(p.slug))].slice(0, REPAIR_PROBLEMS) };
  });
}
