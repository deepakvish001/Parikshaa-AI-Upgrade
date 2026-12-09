import type { ContestGroup, ContestScoring, VerdictCode } from "@parikshaa/core";

/**
 * A proctored contest's scoreboard (docs/learn/CONTEST.md §5.8; lane C1a): ICPC and IOI, a freeze, ranks that tie, and
 * a cache. Pure: the service reads the rows (ContestStore.boardRows) and hands them here; nothing here reads a database.
 *
 * - **ICPC:** for each problem the first accepted submission is solved at its minute from the start (pauses of the whole
 *   contest taken out); each wrong try before it (wrong answer, time, memory, runtime) costs `penaltyMinutes`. A compile
 *   error, the judge's error and a submission still pending cost nothing. Ranked by solved, then penalty, then the minute
 *   of the last solve; all three equal is one rank (1, 2, 2, 4).
 * - **IOI:** a problem's points are its groups' passed by any submission (each group whole, or nothing), or without
 *   groups its best score; each wrong try before the best costs `wrongPenaltyPoints`. Ranked by total, then the minute
 *   it was reached, then fewer submissions.
 * - **Freeze:** on a frozen board others' submissions from `frozenFrom` on are counted as tries in the freeze ('?'),
 *   never judged; a viewer's own row is always live. Staff's board is never frozen.
 */

/** A submission as the board counts it. */
export interface BoardSubmission {
  readonly attemptId: string;
  readonly letter: string;
  readonly seq: number;
  /** ms since 1970: when it was submitted. */
  readonly at: number;
  readonly verdict: VerdictCode;
  readonly score: number | null;
  readonly verdicts: string | null;
}

export interface BoardProblem {
  readonly letter: string;
  readonly points: number;
  readonly groups: readonly ContestGroup[];
}

export interface BoardSettings {
  readonly scoring: ContestScoring;
  /** ms since 1970. */
  readonly startsAt: number;
  readonly penaltyMinutes: number;
  readonly wrongPenaltyPoints: number;
  /** Whole-contest pauses, ms since 1970: their time is not counted in a minute (§5.6). An open one has `endedAt` null. */
  readonly pauses: readonly { readonly startedAt: number; readonly endedAt: number | null }[];
}

export interface BoardCell {
  readonly letter: string;
  readonly solved: boolean;
  readonly minute: number | null;
  readonly wrong: number;
  readonly pending: number;
  readonly frozen: number;
  readonly score: number | null;
  readonly first: boolean;
}

export interface Standing {
  readonly attemptId: string;
  readonly rank: number;
  readonly solved: number;
  readonly penalty: number | null;
  readonly score: number | null;
  readonly lastSolveMinute: number | null;
  /** How many submissions counted (IOI's last tie-break). */
  readonly submissions: number;
  readonly cells: readonly BoardCell[];
}

/** What counts as a wrong try (§5.8): not a compile error, not the judge's own, not one still pending. */
const WRONG: ReadonlySet<VerdictCode> = new Set(["wrong_answer", "time_limit", "memory_limit", "runtime_error", "partial"]);

/** Minutes from the start to `at`, whole-contest pauses before it taken out (§5.6). */
export function minutesAt(at: number, settings: Pick<BoardSettings, "startsAt" | "pauses">): number {
  let paused = 0;
  for (const p of settings.pauses) {
    const end = Math.min(p.endedAt ?? at, at);
    // Only the part after the start: a pause that ended before it takes nothing off (§5.6 allows pauses before the start).
    paused += Math.max(0, end - Math.max(p.startedAt, settings.startsAt));
  }
  return Math.max(0, Math.floor((at - settings.startsAt - Math.max(0, paused)) / 60_000));
}

/**
 * Which IOI groups a submission passed, from its tests' letters as the judge ran them (core verdictChar). The judge
 * skips the rest of a group at its first failure and stops at a second time limit or its time (runner StopTracker), so
 * the letters are read in that same order: a group passed is every one of its tests run and 'A'. Tests outside every
 * group are read in their places.
 */
export function groupsPassed(verdicts: string, groups: readonly ContestGroup[]): readonly boolean[] {
  const passed = groups.map(() => false);
  if (groups.length === 0) return passed;
  const last = Math.max(...groups.map((g) => g.to));
  let at = 0;
  let test = 1;
  while (test <= last) {
    const index = groups.findIndex((g) => test >= g.from && test <= g.to);
    if (index < 0) {
      if (at >= verdicts.length) break;
      at += 1;
      test += 1;
      continue;
    }
    const group = groups[index]!;
    let whole = true;
    for (let t = test; t <= group.to; t++) {
      const letter = verdicts[at];
      if (letter === undefined) {
        whole = false;
        break;
      }
      at += 1;
      if (letter !== "A") {
        whole = false;
        break;
      }
    }
    passed[index] = whole;
    test = group.to + 1;
    if (at >= verdicts.length && test <= last) {
      // Nothing more ran: the groups after are not passed.
      break;
    }
  }
  return passed;
}

/** A problem's IOI points from one submission: its groups' passed, or without groups its score. */
export function ioiPoints(problem: BoardProblem, submission: Pick<BoardSubmission, "verdict" | "score" | "verdicts">): number {
  if (problem.groups.length === 0) return submission.verdict === "accepted" ? problem.points : Math.max(0, submission.score ?? 0);
  const passed = groupsPassed(submission.verdicts ?? "", problem.groups);
  return problem.groups.reduce((sum, g, i) => sum + (passed[i] ? g.points : 0), 0);
}

interface Raw {
  readonly attemptId: string;
  readonly solved: number;
  readonly penalty: number | null;
  readonly score: number | null;
  readonly lastSolveMinute: number | null;
  readonly submissions: number;
  readonly cells: BoardCell[];
}

/** Each attempt's submissions by problem, in seq order. */
function byAttempt(rows: readonly BoardSubmission[]): Map<string, Map<string, BoardSubmission[]>> {
  const out = new Map<string, Map<string, BoardSubmission[]>>();
  // The store reads them in seq order already: sorted again only when they are not.
  const inOrder = rows.every((row, i) => i === 0 || rows[i - 1]!.seq < row.seq);
  const sorted = inOrder ? rows : [...rows].sort((a, b) => a.seq - b.seq);
  for (const row of sorted) {
    let letters = out.get(row.attemptId);
    if (letters === undefined) out.set(row.attemptId, (letters = new Map()));
    const list = letters.get(row.letter);
    if (list === undefined) letters.set(row.letter, [row]);
    else list.push(row);
  }
  return out;
}

/** One attempt's row, with `hidden(row)` saying which of its submissions are in the freeze. */
function rowOf(
  attemptId: string,
  letters: Map<string, BoardSubmission[]> | undefined,
  problems: readonly BoardProblem[],
  settings: BoardSettings,
  hidden: (row: BoardSubmission) => boolean,
): Raw {
  const cells: BoardCell[] = [];
  let solved = 0;
  let penalty = 0;
  let total = 0;
  let lastMinute: number | null = null;
  let submissions = 0;
  for (const problem of problems) {
    const list = letters?.get(problem.letter) ?? [];
    let wrong = 0;
    let pending = 0;
    let frozen = 0;
    let minute: number | null = null;
    let done = false;
    // IOI
    let best = 0;
    let bestMinute: number | null = null;
    let wrongBeforeBest = 0;
    let groups = problem.groups.map(() => false);
    for (const s of list) {
      if (hidden(s)) {
        frozen += 1;
        continue;
      }
      if (s.verdict === "pending") {
        pending += 1;
        continue;
      }
      if (s.verdict === "compile_error" || s.verdict === "judge_error") continue;
      submissions += 1;
      if (settings.scoring === "icpc") {
        if (done) continue;
        if (s.verdict === "accepted") {
          done = true;
          minute = minutesAt(s.at, settings);
        } else if (WRONG.has(s.verdict)) wrong += 1;
        continue;
      }
      // IOI: the best so far, and the wrong tries before it.
      let points: number;
      if (problem.groups.length > 0) {
        const passed = groupsPassed(s.verdicts ?? "", problem.groups);
        groups = groups.map((g, i) => g || passed[i]!);
        points = problem.groups.reduce((sum, g, i) => sum + (groups[i] ? g.points : 0), 0);
      } else points = s.verdict === "accepted" ? problem.points : Math.max(0, s.score ?? 0);
      if (points > best) {
        best = points;
        bestMinute = minutesAt(s.at, settings);
        wrongBeforeBest = wrong;
      }
      if (s.verdict !== "accepted") wrong += 1;
    }
    if (settings.scoring === "icpc") {
      if (done) {
        solved += 1;
        penalty += minute! + settings.penaltyMinutes * wrong;
        lastMinute = Math.max(lastMinute ?? 0, minute!);
      }
      cells.push({ letter: problem.letter, solved: done, minute, wrong, pending, frozen, score: null, first: false });
    } else {
      const earned = Math.max(0, best - settings.wrongPenaltyPoints * wrongBeforeBest);
      const full = best >= problem.points;
      if (full) solved += 1;
      total += earned;
      if (best > 0 && bestMinute !== null) lastMinute = Math.max(lastMinute ?? 0, bestMinute);
      cells.push({ letter: problem.letter, solved: full, minute: best > 0 ? bestMinute : null, wrong: full ? wrongBeforeBest : wrong, pending, frozen, score: list.length === frozen && frozen > 0 ? null : earned, first: false });
    }
  }
  return {
    attemptId,
    solved,
    penalty: settings.scoring === "icpc" ? penalty : null,
    score: settings.scoring === "ioi" ? Math.round(total * 100) / 100 : null,
    lastSolveMinute: lastMinute,
    submissions,
    cells,
  };
}

/** Negative when `a` ranks before `b`; 0 when they tie (one rank). */
export function compareRows(scoring: ContestScoring, a: Pick<Raw, "solved" | "penalty" | "score" | "lastSolveMinute" | "submissions">, b: typeof a): number {
  if (scoring === "icpc") {
    return b.solved - a.solved || (a.penalty ?? 0) - (b.penalty ?? 0) || (a.lastSolveMinute ?? 0) - (b.lastSolveMinute ?? 0);
  }
  return (b.score ?? 0) - (a.score ?? 0) || (a.lastSolveMinute ?? 0) - (b.lastSolveMinute ?? 0) || a.submissions - b.submissions;
}

/** Ranks that tie: equal rows share one, and the next skips (1, 2, 2, 4). Ties keep `order`'s order (the attempt id). */
function ranked(scoring: ContestScoring, rows: Raw[]): Standing[] {
  rows.sort((a, b) => compareRows(scoring, a, b) || (a.attemptId < b.attemptId ? -1 : a.attemptId > b.attemptId ? 1 : 0));
  const out: Standing[] = [];
  rows.forEach((row, i) => {
    const before = out[i - 1];
    const rank = before !== undefined && compareRows(scoring, rows[i - 1]!, row) === 0 ? before.rank : i + 1;
    out.push({ ...row, rank });
  });
  return out;
}

/** Mark who solved each problem first (by time, then seq), among what the board shows. */
function markFirsts(standings: Standing[], rows: readonly BoardSubmission[], hidden: (row: BoardSubmission) => boolean, counted: ReadonlySet<string>): Standing[] {
  const first = new Map<string, BoardSubmission>();
  for (const row of rows) {
    if (row.verdict !== "accepted" || hidden(row) || !counted.has(row.attemptId)) continue;
    const before = first.get(row.letter);
    if (before === undefined || row.at < before.at || (row.at === before.at && row.seq < before.seq)) first.set(row.letter, row);
  }
  if (first.size === 0) return standings;
  const firstOf = new Map([...first].map(([letter, row]) => [letter, row.attemptId]));
  return standings.map((s) => (s.cells.some((c) => c.solved && firstOf.get(c.letter) === s.attemptId) ? { ...s, cells: s.cells.map((c) => (firstOf.get(c.letter) === s.attemptId && c.solved ? { ...c, first: true } : c)) } : s));
}

/**
 * Everyone's standing on a contest's board: `attemptIds` those counted (set-aside ones left out by the caller), `rows`
 * their submissions. `frozenFrom` (ms since 1970): others' submissions from then on are in the freeze; null for none.
 * `viewer`: whose row stays live on a frozen board.
 */
export function standings(input: {
  readonly problems: readonly BoardProblem[];
  readonly settings: BoardSettings;
  readonly attemptIds: readonly string[];
  readonly rows: readonly BoardSubmission[];
  readonly frozenFrom?: number | null;
  readonly viewer?: string | null;
}): Standing[] {
  const frozenFrom = input.frozenFrom ?? null;
  const viewer = input.viewer ?? null;
  const counted = new Set(input.attemptIds);
  const rows = input.rows.every((r) => counted.has(r.attemptId)) ? input.rows : input.rows.filter((r) => counted.has(r.attemptId));
  const grouped = byAttempt(rows);
  const hidden = (r: BoardSubmission) => frozenFrom !== null && r.at >= frozenFrom && r.attemptId !== viewer;
  const raw = input.attemptIds.map((id) => rowOf(id, grouped.get(id), input.problems, input.settings, hidden));
  return markFirsts(ranked(input.settings.scoring, raw), rows, hidden, counted);
}

/**
 * A viewer's own live row placed among a frozen board's others (§5.8: one's own row is always live): the board computed
 * once for everyone frozen, the viewer's frozen row taken out, their live row put where it ranks, and every rank given
 * again over that list with the same tie rule as {@link standings} (1, 2, 2, 4). O(n) on a list already in order.
 */
export function withLiveRow(frozen: readonly Standing[], live: Standing, scoring: ContestScoring): Standing[] {
  const others = frozen.filter((s) => s.attemptId !== live.attemptId);
  let at = others.findIndex((s) => compareRows(scoring, live, s) < 0);
  if (at < 0) at = others.length;
  const merged = [...others.slice(0, at), live, ...others.slice(at)];
  const out: Standing[] = [];
  merged.forEach((row, i) => {
    const before = out[i - 1];
    const rank = before !== undefined && compareRows(scoring, merged[i - 1]!, row) === 0 ? before.rank : i + 1;
    out.push(row.rank === rank ? row : { ...row, rank });
  });
  return out;
}

/** The live row of one attempt: what {@link withLiveRow} places. */
export function liveRow(input: {
  readonly problems: readonly BoardProblem[];
  readonly settings: BoardSettings;
  readonly attemptId: string;
  readonly rows: readonly BoardSubmission[];
}): Standing {
  const raw = rowOf(input.attemptId, byAttempt(input.rows.filter((r) => r.attemptId === input.attemptId)).get(input.attemptId), input.problems, input.settings, () => false);
  return { ...raw, rank: 0 };
}

/**
 * Boards kept for a few seconds (§5.8: never more than 5 s old), per contest and view, under a version that moves on
 * with any change to the board; an older version is never served.
 */
export class BoardCache<T> {
  readonly #keepMs: number;
  readonly #now: () => number;
  readonly #entries = new Map<string, { readonly version: string; readonly at: number; readonly value: Promise<T> }>();

  constructor(options: { readonly keepMs?: number; readonly now?: () => number } = {}) {
    this.#keepMs = options.keepMs ?? 5_000;
    this.#now = options.now ?? (() => Date.now());
  }

  /** The board for `key` at `version`, computed once while it is fresh. */
  get(key: string, version: string, compute: () => Promise<T>): Promise<T> {
    const hit = this.#entries.get(key);
    const now = this.#now();
    if (hit !== undefined && hit.version === version && now - hit.at < this.#keepMs) return hit.value;
    const value = compute();
    this.#entries.set(key, { version, at: now, value });
    value.catch(() => this.#entries.delete(key));
    return value;
  }

  /** Forget a contest's boards (a void, a disqualification, results published). */
  forget(prefix: string): void {
    for (const key of this.#entries.keys()) if (key.startsWith(prefix)) this.#entries.delete(key);
  }
}
