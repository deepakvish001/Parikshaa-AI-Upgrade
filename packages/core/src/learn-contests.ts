/**
 * Contests, the rest (TP6): the shapes and pure rules the API, the console and Learn share. Lane F's own file (migration 0111;
 * docs/learn/launch/tp-all/SEAM.md). A client gets its types only (browser.ts), so nothing here reaches the web's
 * first load.
 */

/** The two kinds of contest a site has: a proctored one (`exam_contests`) and a practice one (`contests`, 0013). */
export const CONTEST_KINDS = ["proctored", "practice"] as const;
export type ContestKind = (typeof CONTEST_KINDS)[number];

/** Where a contest stands in the one list. A proctored contest that is over is `past` from its end, whatever its review says. */
export type ContestWhen = "upcoming" | "live" | "past";

/** Coins for a rated contest's first places, in order: 1 to 50 places, 0 to 1000 coins each. */
export const RANK_COINS_MAX_PLACES = 50;
export const RANK_COINS_MAX = 1000;

/** What a site's staff set for its contests in Learn (learn_contest_settings). */
export interface ContestLearnSettings {
  /** The list's heading and the line under it, in the one list. */
  readonly title: string;
  readonly lede: string;
  /** Rate a proctored contest once its results are published; off, staff rate each one themselves. */
  readonly autoRate: boolean;
  /** Fewer learners than this with a counted submission, and a contest changes no rating. */
  readonly minField: number;
  /** Coins for a rated proctored contest's first places. */
  readonly rankCoins: readonly number[];
}

export const DEFAULT_CONTEST_LEARN_SETTINGS: ContestLearnSettings = {
  title: "Contests",
  lede: "Timed coding rounds with a real rank. Practise a finished one against its own clock, or solve what was left.",
  autoRate: true,
  minField: 2,
  rankCoins: [100, 75, 50, 30, 30, 20, 20, 20, 20, 20],
};

/** What is wrong with a draft of the settings, for the staff form and the API; empty when nothing is. */
export function contestSettingsProblems(s: ContestLearnSettings): readonly string[] {
  const out: string[] = [];
  if (s.title.trim().length < 1 || s.title.length > 60) out.push("The heading is 1 to 60 characters");
  if (s.lede.length > 240) out.push("The line under the heading is at most 240 characters");
  if (!Number.isInteger(s.minField) || s.minField < 2 || s.minField > 1000) out.push("The smallest field that is rated is 2 to 1000 learners");
  if (s.rankCoins.length > RANK_COINS_MAX_PLACES) out.push(`At most ${RANK_COINS_MAX_PLACES} places get coins`);
  if (s.rankCoins.some((c) => !Number.isInteger(c) || c < 1 || c > RANK_COINS_MAX)) out.push(`Coins for a place are 1 to ${RANK_COINS_MAX}`);
  if (s.rankCoins.some((c, i) => i > 0 && c > s.rankCoins[i - 1]!)) out.push("A lower place never gets more coins than a higher one");
  return out;
}

/** One contest that changed a learner's rating. */
export interface RatingPoint {
  readonly kind: ContestKind;
  readonly slug: string;
  readonly title: string;
  readonly rank: number;
  /** How many were rated in it. */
  readonly field: number;
  readonly before: number;
  readonly after: number;
  readonly at: string;
}

/** The names of a rating's bands, lowest first: a learner's title is the last one their rating reaches. */
export const RATING_BANDS = [
  { from: 0, name: "Newbie" },
  { from: 1200, name: "Learner" },
  { from: 1400, name: "Coder" },
  { from: 1600, name: "Expert" },
  { from: 1900, name: "Master" },
  { from: 2200, name: "Grandmaster" },
] as const;

/** The band above a rating and how far it is; null at the top or without a rating. */
export function nextBand(rating: number | null): { readonly name: string; readonly from: number; readonly toGo: number } | null {
  if (rating === null) return null;
  const next = RATING_BANDS.find((b) => b.from > rating);
  return next === undefined ? null : { name: next.name, from: next.from, toGo: next.from - rating };
}

/** A problem of a past contest, as its clock run counts it. */
export interface RunProblem {
  readonly id: string;
  readonly points: number;
}

/** A learner's submission in their run: made in practice, on the contest's problem. */
export interface RunSubmission {
  readonly problemId: string;
  readonly status: string;
  /** ms since 1970. */
  readonly at: number;
}

export interface RunCell {
  /** Minutes from the run's start to the first accepted answer; null: not solved in the run. */
  readonly minute: number | null;
  /** Wrong tries before it (or in all, unsolved). A compile error never counts. */
  readonly wrong: number;
}

export interface RunScore {
  readonly solved: number;
  /** ICPC: minutes to each solve, and the penalty for each wrong try before it. */
  readonly penalty: number;
  /** The solved problems' points: a problem of an IOI contest counts whole or not at all in a run. */
  readonly points: number;
  readonly cells: readonly RunCell[];
}

/** What a run came to: only what was submitted from its start until its end counts, as in the contest itself. */
export function scoreRun(input: { readonly problems: readonly RunProblem[]; readonly submissions: readonly RunSubmission[]; readonly startedAt: number; readonly endsAt: number; readonly penaltyMinutes: number }): RunScore {
  const inRun = input.submissions.filter((s) => s.at >= input.startedAt && s.at < input.endsAt).sort((a, b) => a.at - b.at);
  const cells = input.problems.map((p): RunCell => {
    let wrong = 0;
    for (const s of inRun) {
      if (s.problemId !== p.id) continue;
      if (s.status === "passed") return { minute: Math.floor((s.at - input.startedAt) / 60_000), wrong };
      if (s.status !== "compile_error") wrong++;
    }
    return { minute: null, wrong };
  });
  const solved = cells.filter((c) => c.minute !== null);
  return {
    solved: solved.length,
    penalty: solved.reduce((sum, c) => sum + c.minute! + input.penaltyMinutes * c.wrong, 0),
    points: input.problems.reduce((sum, p, i) => sum + (cells[i]!.minute === null ? 0 : p.points), 0),
    cells,
  };
}

/** A row of the contest's own board, as a run is set beside it. */
export interface FieldRow {
  readonly solved: number;
  readonly penalty: number | null;
  readonly score: number | null;
}

/** The place a run would have had: one more than everyone who did strictly better. */
export function placeOf(run: RunScore, field: readonly FieldRow[], scoring: "icpc" | "ioi"): number {
  const better = field.filter((r) => (scoring === "ioi" ? (r.score ?? 0) > run.points : r.solved > run.solved || (r.solved === run.solved && (r.penalty ?? 0) < run.penalty)));
  return better.length + 1;
}
