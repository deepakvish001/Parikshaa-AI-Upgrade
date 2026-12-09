import type { Scope } from "./ledger-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Run and Submit counts of a contest attempt, per question, in the database (attempt_code_counters, migration 0093;
 * docs/learn/CONTEST.md §4.3, §5.5): the same count whichever API process takes the request, in place of
 * ExamService's per-process maps. Contest attempts only; hiring exams keep the maps.
 *
 * The contract of lane C0a; lane C1a builds it. Until then every method throws.
 */

const notBuilt = (method: string): never => {
  throw new Error(`CodeCounterStore.${method} is not built yet (docs/learn/CONTEST.md §8.2, lane C1a)`);
};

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
  bump(scope: Scope, attemptId: string, questionId: string, kind: CodeCounterKind, max: number): Promise<number | null> {
    return notBuilt("bump");
  }

  /** How many of each an attempt has used, by question. */
  counts(scope: Scope, attemptId: string): Promise<ReadonlyMap<string, { readonly runs: number; readonly submits: number }>> {
    return notBuilt("counts");
  }
}
