import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Peer solutions (migration 0100, TUF-PARITY-PLAN §2 item 43): a learner's share of an accepted submission
 * (prep_code_shares, 0046) that they listed for other learners, unless staff hid it. Off on a site until the owner
 * turns learn-config `peerSolutions` on; read through the editorial's lock by the API.
 *
 * Seam (S0b): the reads and staff's hide. Listing one (from a passed submission, within the day's share limit) is
 * lane L4a's, with the routes.
 */

export interface PeerSolution {
  readonly id: string;
  readonly learnerId: string;
  readonly problemId: string;
  readonly language: string;
  readonly source: string;
  readonly createdAt: string;
  readonly hiddenAt: string | null;
  readonly hiddenBy: string | null;
}

interface Row {
  readonly id: string;
  readonly learner_id: string;
  readonly problem_id: string;
  readonly language: string;
  readonly source: string;
  readonly created_at: string | Date;
  readonly hidden_at: string | Date | null;
  readonly hidden_by: string | null;
}

const toSolution = (r: Row): PeerSolution => ({
  id: r.id,
  learnerId: r.learner_id,
  problemId: r.problem_id,
  language: r.language,
  source: r.source,
  createdAt: new Date(r.created_at).toISOString(),
  hiddenAt: r.hidden_at === null ? null : new Date(r.hidden_at).toISOString(),
  hiddenBy: r.hidden_by,
});

const COLUMNS = "id, learner_id, problem_id, language, source, created_at, hidden_at, hidden_by";

export class PeerSolutionStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  /**
   * A problem's listed solutions that are not hidden, newest first, `limit` at most (1-50), older than `before` when
   * given (a keyset page). Read in the staff scope: a learner may only read their own shares (0046).
   */
  async listed(orgId: OrgId, problemId: string, options: { readonly language?: string; readonly before?: string; readonly limit?: number } = {}): Promise<readonly PeerSolution[]> {
    const limit = Math.min(50, Math.max(1, options.limit ?? 20));
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<Row>(
        `SELECT ${COLUMNS} FROM prep_code_shares
          WHERE org_id = $1 AND problem_id = $2 AND listed AND hidden_at IS NULL
            AND ($3::text IS NULL OR language = $3) AND ($4::timestamptz IS NULL OR created_at < $4)
          ORDER BY created_at DESC, id LIMIT $5`,
        [orgId, problemId, options.language ?? null, options.before ?? null, limit],
      ),
    );
    return rows.map(toSolution);
  }

  /** Every listed solution of a problem, hidden ones too, for staff's moderation page. */
  async forStaff(orgId: OrgId, problemId: string): Promise<readonly PeerSolution[]> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<Row>(`SELECT ${COLUMNS} FROM prep_code_shares WHERE org_id = $1 AND problem_id = $2 AND listed ORDER BY created_at DESC, id LIMIT 500`, [orgId, problemId]),
    );
    return rows.map(toSolution);
  }

  /** Hides a listed solution (by whom), or shows it again; false when there is no such listed solution. */
  async setHidden(orgId: OrgId, id: string, hidden: boolean, by: string): Promise<boolean> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<{ id: string }>(
        hidden
          ? `UPDATE prep_code_shares SET hidden_at = now(), hidden_by = $3 WHERE org_id = $1 AND id = $2 AND listed RETURNING id`
          : `UPDATE prep_code_shares SET hidden_at = NULL, hidden_by = NULL WHERE org_id = $1 AND id = $2 AND listed AND $3::text IS NOT NULL RETURNING id`,
        [orgId, id, by],
      ),
    );
    return rows.length > 0;
  }

  // ---- TP1 L4a ----
  // ---- end L4a ----
}
