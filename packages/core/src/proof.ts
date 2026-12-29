/**
 * The Pramaan Score (tracker row 188; docs/learn/PROOF-BUILD.md, P2): one number, 300 to 900, that says how much of a
 * learner's work has been checked, with evidence. This file is its only formula. Pure: the API keeps it, the web shows
 * how it is made, and the tests here hold its rules.
 *
 * - Everyone starts at 300.
 * - Practice gives at most 300 more, so practice alone never passes 600: a problem counts once its solve is Verified
 *   (the learner answered questions on their own accepted code). Its points are by its level. In one topic each further
 *   problem of the same level gives half of the one before, so many easy ones of one topic add little and a new topic
 *   adds a lot. A solve that also passed its later re-check counts a quarter more.
 * - Proctored contests and tests give the other 300: points for each problem solved in one, up to 75 a contest.
 * - Only two things lower it: a re-check that is not passed, and an integrity case that a person confirmed. Time alone
 *   never does, and no automatic signal does.
 *
 * Every change is a row of the history, which is only ever added to: 300 and the rows' changes sum to the score.
 */

export const PROOF_MIN = 300;
export const PROOF_MAX = 900;
/** The most practice gives: 600 with the 300 everyone starts at. */
export const PROOF_PRACTICE_MAX = 300;
/** The most proctored contests and tests give. */
export const PROOF_PROCTORED_MAX = 300;
/** The most one proctored contest or test gives. */
export const PROOF_CONTEST_MAX = 75;
/** A Verified solve's points in practice, and a problem's solved in a proctored contest. */
export const PROOF_PRACTICE_POINTS = { easy: 2, medium: 5, hard: 9 } as const;
export const PROOF_CONTEST_POINTS = { easy: 8, medium: 20, hard: 35 } as const;
/** What a solve counts once its re-check is passed. */
export const PROOF_RECHECKED = 1.25;

export type ProofLevel = keyof typeof PROOF_PRACTICE_POINTS;

/** A solve that is Verified now. `topic` and `level` are the problem's as they were then: an edit of it changes no score. */
export interface ProofSolve {
  readonly topic: string;
  readonly level: ProofLevel;
  readonly rechecked: boolean;
}
/** A proctored contest or test whose result counts: no confirmed case stands against it. */
export interface ProofContest {
  readonly solved: Readonly<Record<ProofLevel, number>>;
}
export interface ProofState {
  readonly solves: readonly ProofSolve[];
  readonly contests: readonly ProofContest[];
}

export interface ProofParts {
  readonly score: number;
  readonly practice: number;
  readonly proctored: number;
  /** What each topic gives before practice's cap, the most first. */
  readonly topics: readonly { readonly topic: string; readonly points: number; readonly solves: number }[];
}

/** The n-th of a kind counts half of the one before it; the ones worth most first, so the order they came in is no matter. */
const halving = (points: readonly number[]): number => [...points].sort((a, b) => b - a).reduce((sum, p, i) => sum + p / 2 ** i, 0);

export function proofScore(state: ProofState): ProofParts {
  const byTopic = new Map<string, ProofSolve[]>();
  for (const solve of state.solves) byTopic.set(solve.topic, [...(byTopic.get(solve.topic) ?? []), solve]);
  const topics = [...byTopic].map(([topic, solves]) => {
    const points = (["easy", "medium", "hard"] as const).reduce(
      (sum, level) => sum + halving(solves.filter((s) => s.level === level).map((s) => PROOF_PRACTICE_POINTS[level] * (s.rechecked ? PROOF_RECHECKED : 1))),
      0,
    );
    return { topic, points, solves: solves.length };
  });
  topics.sort((a, b) => b.points - a.points || (a.topic < b.topic ? -1 : 1));
  const practice = Math.min(PROOF_PRACTICE_MAX, Math.floor(topics.reduce((sum, t) => sum + t.points, 0)));
  const proctored = Math.min(
    PROOF_PROCTORED_MAX,
    state.contests.reduce((sum, c) => sum + contestPoints(c), 0),
  );
  return { score: PROOF_MIN + practice + proctored, practice, proctored, topics };
}

/** What one proctored contest gives. */
export const contestPoints = (contest: ProofContest): number =>
  Math.min(PROOF_CONTEST_MAX, (["easy", "medium", "hard"] as const).reduce((sum, level) => sum + PROOF_CONTEST_POINTS[level] * Math.max(0, Math.floor(contest.solved[level])), 0));

/**
 * Why the score changed. `recheck_failed` and `case_confirmed` are the only ones that may lower it (`PROOF_LOWERS`; the
 * database holds the same rule). `appeal_upheld`: a person agreed with the learner's appeal of an earlier row.
 */
export const PROOF_CAUSES = ["verified", "recheck_passed", "recheck_failed", "contest", "case_confirmed", "case_overturned", "appeal_upheld"] as const;
export type ProofCause = (typeof PROOF_CAUSES)[number];
export const PROOF_LOWERS: ReadonlySet<ProofCause> = new Set(["recheck_failed", "case_confirmed"]);

/** A row of the history. `after` is always `before + change`, and the next row's `before` this one's `after`. */
export interface ProofChange {
  readonly change: number;
  readonly before: number;
  readonly after: number;
  readonly cause: ProofCause;
}

/** The row for a move to `state`, from the score as it stood. Throws for a fall that its cause does not allow. */
export function proofChange(before: number, state: ProofState, cause: ProofCause): ProofChange {
  const after = proofScore(state).score;
  if (after < before && !PROOF_LOWERS.has(cause)) throw new Error(`The Pramaan Score does not fall for ${cause}`);
  return { change: after - before, before, after, cause };
}

/** A learner's proof, as the profile, the share card and the score's own page read it (api learn-proof.ts `proofOf`). */
export interface Proof {
  readonly score: number;
  /** Of it: what practice gave (0 to 300) and what proctored contests and tests gave (0 to 300). */
  readonly practice: number;
  readonly proctored: number;
  /** Solves that are Verified now, by level. */
  readonly verified: { readonly easy: number; readonly medium: number; readonly hard: number; readonly total: number };
  /** Proctored contests and tests that count. */
  readonly contests: number;
  /** The score day by day, oldest first: the last one of each day it changed. Starts at the first change; the last 400. */
  readonly graph: readonly { readonly day: string; readonly score: number }[];
  /** The learner said companies may see it. A page for a company shows none of this without it. */
  readonly companies: boolean;
  /** When it last changed. */
  readonly updatedAt: string;
}

// --- what the learner's pages read (api learn-proof-routes.ts) ---------------------------------------------------------

/** Questions a new solve is asked, how many a set needs, and how many are to be right; a later re-check is one question. */
export const PROOF_ASKS = { questions: 3, least: 2, right: 2, minutesEach: 3 } as const;
/** After a set that did not work out, the next one on that problem. */
export const PROOF_RETRY_HOURS = 24;
/** A Verified solve's re-check comes this many days later. */
export const PROOF_RECHECK_DAYS = { from: 7, to: 30 } as const;
/** With this many re-checks due, they come before a new solve is Verified. */
export const PROOF_RECHECKS_FIRST = 3;

/** A set of questions as the learner's page has it. `questions` are empty until it is opened. */
export interface ProofCheckView<Question> {
  readonly id: string;
  readonly kind: "verify" | "recheck";
  /** `waiting`: being made. `none`: no fair question could be made, and nothing is held against anyone. */
  readonly state: "waiting" | "ready" | "open" | "passed" | "failed" | "none";
  readonly problem: { readonly slug: string; readonly title: string };
  /** How many questions, once made. */
  readonly count: number;
  readonly minutes: number;
  readonly questions: readonly Question[];
  /** The code they are about, with the questions. */
  readonly code: { readonly language: string; readonly source: string } | null;
  /** While it is open. The page counts by the server's clock. */
  readonly endsAt: string | null;
  readonly now: string;
  /** Once it is over. */
  readonly result: {
    readonly right: number;
    readonly need: number;
    /** Their time ran out before an answer came. */
    readonly late: boolean;
    /** Each question's own answer beside the learner's; null for one not answered. */
    readonly answers: readonly { readonly right: boolean; readonly given: readonly string[] | null; readonly answer: readonly string[] }[];
    /** What it did to the score; null when it moved nothing. */
    readonly change: { readonly change: number; readonly after: number } | null;
    /** When this problem can be asked about again; null when there is nothing to ask. */
    readonly retryAt: string | null;
  } | null;
}

/** Why a solve cannot be asked about now. */
export type ProofWait =
  /** Its language, or its kind of problem, is not asked about yet. */
  | "not_yet"
  | "not_solved"
  /** The problem is in a contest running now. */
  | "in_contest"
  /** The last set on it was less than a day ago. */
  | "later"
  /** Questions on another problem are open. */
  | "other_open"
  | "rechecks_first";

/** One problem's standing, for its own page. */
export interface ProofStanding {
  readonly status: "none" | "solved" | "verified";
  /** What can be started now; null with `wait` saying why, or when it is Verified and no re-check is due. */
  readonly ask: "verify" | "recheck" | null;
  readonly wait: ProofWait | null;
  /** With `later`: from when. */
  readonly retryAt: string | null;
  /** A set of this problem under way. */
  readonly check: string | null;
}

export interface ProofPageRow {
  readonly seq: number;
  readonly at: string;
  readonly change: number;
  readonly before: number;
  readonly after: number;
  readonly cause: ProofCause;
  readonly about: { readonly kind: "problem" | "contest"; readonly slug: string; readonly title: string };
  /** A contest's case, whose own page has its reason and its own appeal. */
  readonly caseId: string | null;
  readonly appealable: boolean;
  readonly appeal: { readonly body: string; readonly filedAt: string; readonly outcome: "upheld" | "declined" | null; readonly reason: string | null } | null;
}

/** The score's own page. */
export interface ProofPage {
  /** Null before the first change: everyone starts at 300. */
  readonly proof: Proof | null;
  readonly topics: ProofParts["topics"];
  /** Newest first. */
  readonly history: readonly ProofPageRow[];
  readonly rechecks: readonly { readonly slug: string; readonly title: string; readonly dueAt: string; readonly due: boolean }[];
  /** Solved and not Verified, that can be asked about, the newest first; a few. */
  readonly next: readonly { readonly slug: string; readonly title: string; readonly level: ProofLevel }[];
  readonly companies: boolean;
}
