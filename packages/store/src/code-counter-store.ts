import { withScope, type Scope } from "./ledger-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Run and Submit counts of a contest attempt, per question, in the database (attempt_code_counters, migration 0093;
 * docs/learn/CONTEST.md §4.3, §5.5): the same count whichever API process takes the request, in place of
 * ExamService's per-process maps. Contest attempts only; hiring exams keep the maps.
 */

export type CodeCounterKind = "runs" | "submits";

export class CodeCounterStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  /**
   * Count one more run or submit of a question, up to `max`: the count after it, or null when it was at `max`
   * already and nothing was counted (`UPDATE … SET n = n + 1 WHERE n < max RETURNING n`). In the attempt's own scope or
   * staff's.
   */
  async bump(scope: Scope, attemptId: string, questionId: string, kind: CodeCounterKind, max: number): Promise<number | null> {
    if (max < 1) return null;
    const column = kind === "runs" ? "runs" : "submits";
    const rows = await withScope(this.#sql, scope, (tx) =>
      tx.query<{ n: number }>(
        `INSERT INTO attempt_code_counters AS c (org_id, attempt_id, question_id, ${column}) VALUES ($1, $2, $3, 1)
         ON CONFLICT (org_id, attempt_id, question_id) DO UPDATE SET ${column} = c.${column} + 1 WHERE c.${column} < $4
         RETURNING c.${column} AS n`,
        [scope.orgId, attemptId, questionId, Math.floor(max)],
      ),
    );
    return rows[0] === undefined ? null : Number(rows[0].n);
  }

  /** How many of each an attempt has used, by question. */
  async counts(scope: Scope, attemptId: string): Promise<ReadonlyMap<string, { readonly runs: number; readonly submits: number }>> {
    const rows = await withScope(this.#sql, scope, (tx) =>
      tx.query<{ question_id: string; runs: number; submits: number }>(
        `SELECT question_id, runs, submits FROM attempt_code_counters WHERE org_id = $1 AND attempt_id = $2 ORDER BY question_id`,
        [scope.orgId, attemptId],
      ),
    );
    return new Map(rows.map((r) => [r.question_id, { runs: Number(r.runs), submits: Number(r.submits) }]));
  }
}
