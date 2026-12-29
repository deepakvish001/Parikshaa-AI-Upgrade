import type { CodeTest, StoredTests } from "@parikshaa/core";
import type { Scope } from "./ledger-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A proctored contest's own checks (docs/learn/PROOF-BUILD.md, lane P3; migration 0127): what each attempt was given
 * (its page's code, its order of problems and examples, its sets of hidden tests), the sets themselves and how far
 * making them has come, and the questions about a candidate's own code. Staff's scope, every method.
 */

/** What an attempt was given, once, as it entered. A part whose switch was off is null. */
export interface ContestPaper {
  readonly attemptId: string;
  readonly mark: string | null;
  readonly letters: readonly string[] | null;
  /** By letter: for each place on the candidate's page, the example's place in the problem. */
  readonly examples: Readonly<Record<string, readonly number[]>> | null;
  /** By letter: the set of hidden tests that judges them; a letter left out, the problem's own. */
  readonly sets: Readonly<Record<string, number>> | null;
  readonly madeAt: string;
}

export type OwnTestsState = "waiting" | "making" | "ready" | "none";

export interface OwnTestsRecord {
  readonly questionId: string;
  readonly state: OwnTestsState;
  readonly wanted: number;
  /** The sets that passed every check. */
  readonly sets: readonly number[];
  readonly reason: string | null;
  readonly updatedAt: string;
}

/** What was measured of a set against the problem's own tests. */
export interface SetMeasure {
  readonly bytes: number;
  readonly baseBytes: number;
  /** Each reference solution's slowest test, in ms: on the problem's own tests, and on this set. */
  readonly times: readonly { readonly language: string; readonly baseMs: number; readonly ms: number }[];
}

export type KeptSet = { readonly tests: readonly CodeTest[] } | { readonly storedTests: StoredTests };

export type CodeRoundState = "making" | "ready" | "open" | "answered" | "expired" | "none";

export interface CodeRoundRecord {
  readonly attemptId: string;
  readonly contestId: string;
  readonly state: CodeRoundState;
  readonly letters: readonly string[];
  readonly asked: number;
  readonly correct: number | null;
  /** Sealed under the attempt's data key by the service. */
  readonly sealed: string | null;
  readonly startedAt: string;
  readonly dueAt: string | null;
  readonly finishedAt: string | null;
}

/** A contest whose hidden numbers may still be made: it has not opened its lobby. */
export interface OwnTestsContest {
  readonly orgId: string;
  readonly contestId: string;
  readonly examId: string;
  readonly questionId: string;
  readonly sourceProblemId: string | null;
  readonly wanted: number;
}

const iso = (value: unknown): string => (value instanceof Date ? value.toISOString() : new Date(String(value)).toISOString());
const isoOrNull = (value: unknown): string | null => (value === null || value === undefined ? null : iso(value));
const json = <T>(value: unknown): T => (typeof value === "string" ? (JSON.parse(value) as T) : (value as T));
const textOrNull = (value: unknown): string | null => (value === null || value === undefined ? null : String(value));

const paperOf = (row: Record<string, unknown>): ContestPaper => ({
  attemptId: String(row["attempt_id"]),
  mark: textOrNull(row["mark"]),
  letters: row["letters"] === null ? null : [...(row["letters"] as string[])],
  examples: row["examples"] === null ? null : json(row["examples"]),
  sets: row["sets"] === null ? null : json(row["sets"]),
  madeAt: iso(row["made_at"]),
});

const roundOf = (row: Record<string, unknown>): CodeRoundRecord => ({
  attemptId: String(row["attempt_id"]),
  contestId: String(row["contest_id"]),
  state: row["state"] as CodeRoundState,
  letters: [...(row["letters"] as string[])],
  asked: Number(row["asked"]),
  correct: row["correct"] === null ? null : Number(row["correct"]),
  sealed: textOrNull(row["sealed"]),
  startedAt: iso(row["started_at"]),
  dueAt: isoOrNull(row["due_at"]),
  finishedAt: isoOrNull(row["finished_at"]),
});

/** A worker silent this long is taken to have died, and its problem is taken up again. */
export const OWN_TESTS_STALE_MS = 10 * 60_000;
/** A problem whose making broke off this often is left with what it has. */
export const OWN_TESTS_TRIES = 3;

export class ContestChecksStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  #run<T>(orgId: string, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return this.#sql.transaction(fn, { "parikshaa.org_id": orgId, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
  }

  // --- what each attempt was given --------------------------------------------------------------------------------------

  async paper(scope: Scope, attemptId: string): Promise<ContestPaper | null> {
    const [row] = await this.#run(scope.orgId, (tx) => tx.query(`SELECT * FROM contest_papers WHERE org_id = $1 AND attempt_id = $2`, [scope.orgId, attemptId]));
    return row === undefined ? null : paperOf(row);
  }

  /**
   * Keep what an attempt is given, unless it has been given something already: then that stands, and is what comes
   * back. Null: the code is another candidate's in this contest (try another).
   */
  async deal(scope: Scope, contestId: string, paper: Omit<ContestPaper, "madeAt">): Promise<ContestPaper | null> {
    return this.#run(scope.orgId, async (tx) => {
      await tx.query(
        `INSERT INTO contest_papers (org_id, contest_id, attempt_id, mark, letters, examples, sets)
         VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT DO NOTHING`,
        [scope.orgId, contestId, paper.attemptId, paper.mark, paper.letters === null ? null : [...paper.letters], paper.examples === null ? null : JSON.stringify(paper.examples), paper.sets === null ? null : JSON.stringify(paper.sets)],
      );
      const [row] = await tx.query(`SELECT * FROM contest_papers WHERE org_id = $1 AND attempt_id = $2`, [scope.orgId, paper.attemptId]);
      return row === undefined ? null : paperOf(row);
    });
  }

  /** Every paper of a contest, by attempt. */
  async papers(scope: Scope, contestId: string): Promise<ReadonlyMap<string, ContestPaper>> {
    const rows = await this.#run(scope.orgId, (tx) => tx.query(`SELECT * FROM contest_papers WHERE org_id = $1 AND contest_id = $2`, [scope.orgId, contestId]));
    return new Map(rows.map((row) => [String(row["attempt_id"]), paperOf(row)]));
  }

  // --- hidden numbers --------------------------------------------------------------------------------------------------------

  /** How far each problem's sets have come, by question id. */
  async ownTests(scope: Scope, contestId: string): Promise<ReadonlyMap<string, OwnTestsRecord>> {
    const rows = await this.#run(scope.orgId, (tx) =>
      tx.query(
        `SELECT t.*, coalesce((SELECT array_agg(s.n ORDER BY s.n) FROM contest_own_test_sets s
                                WHERE s.org_id = t.org_id AND s.contest_id = t.contest_id AND s.question_id = t.question_id), '{}') AS sets
           FROM contest_own_tests t WHERE t.org_id = $1 AND t.contest_id = $2`,
        [scope.orgId, contestId],
      ),
    );
    return new Map(
      rows.map((row) => [
        String(row["question_id"]),
        { questionId: String(row["question_id"]), state: row["state"] as OwnTestsState, wanted: Number(row["wanted"]), sets: (row["sets"] as unknown[]).map(Number), reason: textOrNull(row["reason"]), updatedAt: iso(row["updated_at"]) },
      ]),
    );
  }

  /**
   * Take up the next problem of an organisation whose sets are to be made: of a draft or scheduled contest with the
   * switch on whose lobby is still closed, soonest start first, one with no row yet, one waiting, or one whose worker
   * went silent. Null: nothing to do.
   */
  async claimOwnTests(orgId: string, claim: string, wanted: number, now: Date): Promise<OwnTestsContest | null> {
    return this.#run(orgId, async (tx) => {
      const [next] = await tx.query(
        `SELECT c.id, c.exam_id, p.question_id, p.source_problem_id
           FROM exam_contests c
           JOIN exam_contest_problems p ON p.org_id = c.org_id AND p.contest_id = c.id
           LEFT JOIN contest_own_tests t ON t.org_id = c.org_id AND t.contest_id = c.id AND t.question_id = p.question_id
          WHERE c.org_id = $1 AND c.state IN ('draft', 'scheduled') AND (c.checks->>'hiddenNumbers') = 'true'
            AND c.starts_at - c.lobby_minutes * interval '1 minute' > $2::timestamptz
            AND (t.question_id IS NULL OR t.state = 'waiting'
                 OR (t.state = 'making' AND t.claimed_at < $2::timestamptz - $3::bigint * interval '1 millisecond'))
          ORDER BY c.starts_at, c.id, p.position, p.letter
          LIMIT 1`,
        [orgId, now, OWN_TESTS_STALE_MS],
      );
      if (next === undefined) return null;
      const [row] = await tx.query(
        `INSERT INTO contest_own_tests (org_id, contest_id, question_id, state, wanted, claim, claimed_at, tries, updated_at)
         VALUES ($1, $2, $3, 'making', $4, $5, $6, 1, $6)
         ON CONFLICT (org_id, contest_id, question_id) DO UPDATE
           SET state = 'making', claim = EXCLUDED.claim, claimed_at = EXCLUDED.claimed_at, tries = contest_own_tests.tries + 1, updated_at = EXCLUDED.updated_at
           WHERE contest_own_tests.state = 'waiting'
              OR (contest_own_tests.state = 'making' AND contest_own_tests.claimed_at < $6::timestamptz - $7::bigint * interval '1 millisecond')
         RETURNING wanted, tries`,
        [orgId, next["id"], next["question_id"], wanted, claim, now, OWN_TESTS_STALE_MS],
      );
      // Another process took it between the two.
      if (row === undefined) return null;
      if (Number(row["tries"]) > OWN_TESTS_TRIES) {
        await tx.query(
          `UPDATE contest_own_tests t SET claim = NULL, updated_at = $4, reason = 'Making them broke off again and again',
                  state = CASE WHEN EXISTS (SELECT 1 FROM contest_own_test_sets s WHERE s.org_id = $1 AND s.contest_id = $2 AND s.question_id = $3) THEN 'ready' ELSE 'none' END
            WHERE t.org_id = $1 AND t.contest_id = $2 AND t.question_id = $3`,
          [orgId, next["id"], next["question_id"], now],
        );
        return null;
      }
      return { orgId, contestId: String(next["id"]), examId: String(next["exam_id"]), questionId: String(next["question_id"]), sourceProblemId: textOrNull(next["source_problem_id"]), wanted: Number(row["wanted"]) };
    });
  }

  /**
   * Still on it: false when it is no longer this worker's, or no longer to be made (the lobby opened, the switch went
   * off, the problem was taken out). A worker stops then, and nothing it makes is kept.
   */
  async beatOwnTests(at: Pick<OwnTestsContest, "orgId" | "contestId" | "questionId">, claim: string, now: Date): Promise<boolean> {
    const rows = await this.#run(at.orgId, (tx) =>
      tx.query(
        `UPDATE contest_own_tests t SET claimed_at = $5
          WHERE t.org_id = $1 AND t.contest_id = $2 AND t.question_id = $3 AND t.claim = $4 AND t.state = 'making' AND ${stillWanted("$5")}
          RETURNING t.question_id`,
        [at.orgId, at.contestId, at.questionId, claim, now],
      ),
    );
    return rows.length > 0;
  }

  /** Keep a set that passed; false (and nothing kept) when it came too late or is no longer this worker's. */
  async addOwnSet(at: Pick<OwnTestsContest, "orgId" | "contestId" | "questionId">, claim: string, n: number, set: KeptSet, measured: SetMeasure, now: Date): Promise<boolean> {
    const rows = await this.#run(at.orgId, (tx) =>
      tx.query(
        `INSERT INTO contest_own_test_sets (org_id, contest_id, question_id, n, tests, stored, measured)
         SELECT t.org_id, t.contest_id, t.question_id, $6, $7, $8, $9 FROM contest_own_tests t
          WHERE t.org_id = $1 AND t.contest_id = $2 AND t.question_id = $3 AND t.claim = $4 AND t.state = 'making' AND ${stillWanted("$5")}
         ON CONFLICT DO NOTHING RETURNING n`,
        [at.orgId, at.contestId, at.questionId, claim, now, n, "tests" in set ? JSON.stringify(set.tests) : null, "storedTests" in set ? JSON.stringify(set.storedTests) : null, JSON.stringify(measured)],
      ),
    );
    return rows.length > 0;
  }

  /** Done with a problem: ready with the sets it has, or none, and why. */
  async finishOwnTests(at: Pick<OwnTestsContest, "orgId" | "contestId" | "questionId">, claim: string, reason: string | null, now: Date): Promise<void> {
    await this.#run(at.orgId, (tx) =>
      tx.query(
        `UPDATE contest_own_tests t SET claim = NULL, reason = $5, updated_at = $6,
                state = CASE WHEN EXISTS (SELECT 1 FROM contest_own_test_sets s WHERE s.org_id = $1 AND s.contest_id = $2 AND s.question_id = $3) THEN 'ready' ELSE 'none' END
          WHERE t.org_id = $1 AND t.contest_id = $2 AND t.question_id = $3 AND t.claim = $4`,
        [at.orgId, at.contestId, at.questionId, claim, reason === null ? null : reason.slice(0, 500), now],
      ),
    );
  }

  /** Give a problem back to be taken up again (the judge was away). */
  async releaseOwnTests(at: Pick<OwnTestsContest, "orgId" | "contestId" | "questionId">, claim: string, now: Date): Promise<void> {
    await this.#run(at.orgId, (tx) =>
      tx.query(`UPDATE contest_own_tests SET state = 'waiting', claim = NULL, tries = greatest(tries - 1, 0), updated_at = $5 WHERE org_id = $1 AND contest_id = $2 AND question_id = $3 AND claim = $4`, [at.orgId, at.contestId, at.questionId, claim, now]),
    );
  }

  /** The uploaded item a practice problem was published from, when it is one answered in code (content_items, 0075). */
  async itemOfProblem(orgId: string, problemId: string): Promise<unknown> {
    const [row] = await this.#run(orgId, (tx) => tx.query(`SELECT item FROM content_items WHERE org_id = $1 AND problem_id = $2 AND type = 'dsa-problem' LIMIT 1`, [orgId, problemId]));
    return row === undefined ? null : json<unknown>(row["item"]);
  }

  /** A set's tests, or their reference in storage; null when there is none. */
  async ownSet(scope: Scope, contestId: string, questionId: string, n: number): Promise<KeptSet | null> {
    const [row] = await this.#run(scope.orgId, (tx) =>
      tx.query(`SELECT tests, stored FROM contest_own_test_sets WHERE org_id = $1 AND contest_id = $2 AND question_id = $3 AND n = $4`, [scope.orgId, contestId, questionId, n]),
    );
    if (row === undefined) return null;
    return row["tests"] === null ? { storedTests: json<StoredTests>(row["stored"]) } : { tests: json<readonly CodeTest[]>(row["tests"]) };
  }

  /** What each set measured, for the reviewer: by question id, then set. */
  async measures(scope: Scope, contestId: string): Promise<ReadonlyMap<string, ReadonlyMap<number, SetMeasure>>> {
    const rows = await this.#run(scope.orgId, (tx) => tx.query(`SELECT question_id, n, measured FROM contest_own_test_sets WHERE org_id = $1 AND contest_id = $2 ORDER BY question_id, n`, [scope.orgId, contestId]));
    const out = new Map<string, Map<number, SetMeasure>>();
    for (const row of rows) {
      const id = String(row["question_id"]);
      const sets = out.get(id) ?? new Map<number, SetMeasure>();
      sets.set(Number(row["n"]), json<SetMeasure>(row["measured"]));
      out.set(id, sets);
    }
    return out;
  }

  // --- questions about one's own code -------------------------------------------------------------------------------------------

  async round(scope: Scope, attemptId: string): Promise<CodeRoundRecord | null> {
    const [row] = await this.#run(scope.orgId, (tx) => tx.query(`SELECT * FROM contest_code_rounds WHERE org_id = $1 AND attempt_id = $2`, [scope.orgId, attemptId]));
    return row === undefined ? null : roundOf(row);
  }

  async rounds(scope: Scope, contestId: string): Promise<ReadonlyMap<string, CodeRoundRecord>> {
    const rows = await this.#run(scope.orgId, (tx) => tx.query(`SELECT * FROM contest_code_rounds WHERE org_id = $1 AND contest_id = $2`, [scope.orgId, contestId]));
    return new Map(rows.map((row) => [String(row["attempt_id"]), roundOf(row)]));
  }

  /** Begin an attempt's round; false when there is one, unless its making broke off before `staleBefore`. */
  async beginRound(scope: Scope, contestId: string, attemptId: string, at: Date, staleBefore: Date): Promise<boolean> {
    const rows = await this.#run(scope.orgId, (tx) =>
      tx.query(
        `INSERT INTO contest_code_rounds (org_id, contest_id, attempt_id, state, started_at) VALUES ($1, $2, $3, 'making', $4)
         ON CONFLICT (org_id, attempt_id) DO UPDATE SET started_at = EXCLUDED.started_at
           WHERE contest_code_rounds.state = 'making' AND contest_code_rounds.started_at < $5
         RETURNING attempt_id`,
        [scope.orgId, contestId, attemptId, at, staleBefore],
      ),
    );
    return rows.length > 0;
  }

  /** The questions are made, and wait to be opened. False when the round is no longer being made. */
  async readyRound(scope: Scope, attemptId: string, round: { readonly letters: readonly string[]; readonly asked: number; readonly sealed: string }): Promise<boolean> {
    const rows = await this.#run(scope.orgId, (tx) =>
      tx.query(`UPDATE contest_code_rounds SET state = 'ready', letters = $3, asked = $4, sealed = $5 WHERE org_id = $1 AND attempt_id = $2 AND state = 'making' RETURNING attempt_id`, [scope.orgId, attemptId, [...round.letters], round.asked, round.sealed]),
    );
    return rows.length > 0;
  }

  /** Show them, once: their time runs from now until `dueAt`. Null when they are not ready, or were opened before. */
  async openRound(scope: Scope, attemptId: string, at: Date, dueAt: Date): Promise<CodeRoundRecord | null> {
    const [row] = await this.#run(scope.orgId, (tx) =>
      tx.query(`UPDATE contest_code_rounds SET state = 'open', started_at = $3, due_at = $4 WHERE org_id = $1 AND attempt_id = $2 AND state = 'ready' RETURNING *`, [scope.orgId, attemptId, at, dueAt]),
    );
    return row === undefined ? null : roundOf(row);
  }

  /** Whether a learner has questions open now, in any contest of the organisation. */
  async asking(orgId: string, learnerId: string, now: Date): Promise<boolean> {
    const [row] = await this.#run(orgId, (tx) =>
      tx.query(
        `SELECT 1 FROM contest_code_rounds q JOIN contest_registrations r ON r.org_id = q.org_id AND r.contest_id = q.contest_id AND r.attempt_id = q.attempt_id
          WHERE q.org_id = $1 AND q.state = 'open' AND q.due_at > $3 AND r.learner_id = $2 LIMIT 1`,
        [orgId, learnerId, now],
      ),
    );
    return row !== undefined;
  }

  /** No question could be made of their code; or, with `retry`, making it broke off: they may ask again. */
  async dropRound(scope: Scope, attemptId: string, at: Date, options: { readonly retry: boolean }): Promise<void> {
    await this.#run(scope.orgId, (tx) =>
      options.retry
        ? tx.query(`UPDATE contest_code_rounds SET started_at = to_timestamp(0) WHERE org_id = $1 AND attempt_id = $2 AND state = 'making'`, [scope.orgId, attemptId])
        : tx.query(`UPDATE contest_code_rounds SET state = 'none', finished_at = $3 WHERE org_id = $1 AND attempt_id = $2 AND state = 'making'`, [scope.orgId, attemptId, at]),
    );
  }

  /** Close an open round, once: answered (how many were right, and the answers sealed), or its time ran out. */
  async closeRound(scope: Scope, attemptId: string, done: { readonly state: "answered"; readonly correct: number; readonly sealed: string; readonly at: Date } | { readonly state: "expired"; readonly at: Date }): Promise<CodeRoundRecord | null> {
    const [row] = await this.#run(scope.orgId, (tx) =>
      done.state === "answered"
        ? tx.query(`UPDATE contest_code_rounds SET state = 'answered', correct = $3, sealed = $4, finished_at = $5 WHERE org_id = $1 AND attempt_id = $2 AND state = 'open' RETURNING *`, [scope.orgId, attemptId, done.correct, done.sealed, done.at])
        : tx.query(`UPDATE contest_code_rounds SET state = 'expired', finished_at = $3 WHERE org_id = $1 AND attempt_id = $2 AND state = 'open' RETURNING *`, [scope.orgId, attemptId, done.at]),
    );
    return row === undefined ? null : roundOf(row);
  }
}

/** The contest still wants the sets: its lobby is closed, the switch on, the problem in it. `t` is contest_own_tests, `now` a parameter. */
function stillWanted(now: string): string {
  return `EXISTS (SELECT 1 FROM exam_contests c JOIN exam_contest_problems p ON p.org_id = c.org_id AND p.contest_id = c.id
                   WHERE c.org_id = t.org_id AND c.id = t.contest_id AND p.question_id = t.question_id AND c.state IN ('draft', 'scheduled')
                     AND (c.checks->>'hiddenNumbers') = 'true' AND c.starts_at - c.lobby_minutes * interval '1 minute' > ${now}::timestamptz)`;
}
