import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The real counts Learn may show publicly (TUF-PARITY-PLAN §2 items 23, 25 and 30; DESIGN-SYSTEM §9): learners,
 * plans made, problems solved, published problems and lessons. Raw numbers, read in the staff scope; the API puts
 * each through the site's floor (learn-config `socialProof`) and keeps them a few minutes, so nothing small or made
 * up is ever shown.
 *
 * Seam (S0b): the counts; the route that serves them (`GET /practice/:site/counts`) and the topics' counts are lane
 * L5a's.
 */

export interface LearnCounts {
  readonly learners: number;
  readonly plans: number;
  /** Distinct (learner, problem) pairs with a passed submission. */
  readonly problemsSolved: number;
  readonly problems: number;
  readonly lessons: number;
}

export class LearnCountsStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  async counts(orgId: OrgId): Promise<LearnCounts> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<LearnCounts>(
        `SELECT (SELECT count(*)::int FROM learners WHERE org_id = $1 AND erased_at IS NULL) AS learners,
                (SELECT count(*)::int FROM prep_plans WHERE org_id = $1) AS plans,
                (SELECT count(*)::int FROM (SELECT DISTINCT learner_id, problem_id FROM practice_submissions WHERE org_id = $1 AND status = 'passed') s) AS "problemsSolved",
                (SELECT count(*)::int FROM practice_problems WHERE org_id = $1 AND published) AS problems,
                (SELECT count(*)::int FROM prep_lessons WHERE org_id = $1 AND published) AS lessons`,
        [orgId],
      ),
    );
    return rows[0]!;
  }

  // ---- TP1 L5a ----
  // ---- end L5a ----
}
