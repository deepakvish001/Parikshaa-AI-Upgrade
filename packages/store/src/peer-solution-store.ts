import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { tellDecision } from "./learn-notice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Peer solutions (migration 0100, TUF-PARITY-PLAN §2 item 43): a learner's share of an accepted submission
 * (prep_code_shares, 0046) that they listed for other learners, unless staff hid it. Off on a site until the owner
 * turns learn-config `peerSolutions` on; read through the editorial's lock by the API.
 *
 * The reads and staff's hide (S0b); listing one from a passed submission, within the day's share limit, and taking
 * it down (lane L4a). Every write here is the server's, in the staff scope: the API checks whose it is.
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

/**
 * A learner takes a share of theirs down: it is deleted. One that staff hid leaves their lists and keeps its hide, with no
 * code in it, so that listing again does not undo it. In the staff scope. False when there was none.
 */
export async function takeDownShare(tx: SqlExecutor, orgId: OrgId, learnerId: string, id: string): Promise<boolean> {
  const hid = await tx.query(`UPDATE prep_code_shares SET listed = false, source = '-' WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND listed AND hidden_at IS NOT NULL RETURNING id`, [orgId, learnerId, id]);
  return hid.length > 0 || (await tx.query(`DELETE FROM prep_code_shares WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND hidden_at IS NULL RETURNING id`, [orgId, learnerId, id])).length > 0;
}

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

  /** The problems with listed solutions, hidden ones counted too: the one listed last first, 500 at most. */
  problems(orgId: OrgId): Promise<readonly { readonly id: string; readonly slug: string; readonly title: string; readonly listed: number }[]> {
    return learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<{ id: string; slug: string; title: string; listed: number }>(
        `SELECT p.id, p.slug, p.title, s.listed
           FROM (SELECT problem_id, count(*)::int AS listed, max(created_at) AS last FROM prep_code_shares WHERE org_id = $1 AND listed GROUP BY problem_id) s
           JOIN practice_problems p ON p.org_id = $1 AND p.id = s.problem_id
          ORDER BY s.last DESC, p.id LIMIT 500`,
        [orgId],
      ),
    );
  }

  /** Hides a listed solution (by whom), or shows it again; false when there is no such listed solution. */
  async setHidden(orgId: OrgId, id: string, hidden: boolean, by: string, at: Date = new Date()): Promise<boolean> {
    return learnScoped(this.#sql, { orgId, actor: "staff" }, async (tx) => {
      const [before] = await tx.query<{ learner_id: string; hidden: boolean }>(`SELECT learner_id, hidden_at IS NOT NULL AS hidden FROM prep_code_shares WHERE org_id = $1 AND id = $2 AND listed FOR UPDATE`, [orgId, id]);
      const rows = await tx.query<{ id: string }>(
        hidden
          ? `UPDATE prep_code_shares SET hidden_at = now(), hidden_by = $3 WHERE org_id = $1 AND id = $2 AND listed RETURNING id`
          : `UPDATE prep_code_shares SET hidden_at = NULL, hidden_by = NULL WHERE org_id = $1 AND id = $2 AND listed AND $3::text IS NOT NULL RETURNING id`,
        [orgId, id, by],
      );
      // Shown by staff: what they hid of it before counts no more.
      if (rows.length > 0 && !hidden) await tx.query(`DELETE FROM prep_code_shares d USING prep_code_shares s WHERE s.org_id = $1 AND s.id = $2 AND d.org_id = $1 AND d.learner_id = s.learner_id AND d.problem_id = s.problem_id AND NOT d.listed AND d.hidden_at IS NOT NULL`, [orgId, id]);
      if (rows.length > 0 && before !== undefined && before.hidden !== hidden) await tellDecision(tx, orgId, before.learner_id, "solution", id, hidden ? "hidden" : "shown", at);
      return rows.length > 0;
    });
  }

  // ---- TP1 L4a ----
  /**
   * Lists a learner's accepted submission's code for other learners: a share of theirs (prep_code_shares, 0046)
   * with `listed` and the submission it is from. The same submission listed again gives back the one listed before.
   */
  async list(orgId: OrgId, share: { readonly id: string; readonly learnerId: string; readonly problemId: string; readonly language: string; readonly source: string; readonly submissionId: string }, at: Date): Promise<PeerSolution> {
    return learnScoped(this.#sql, { orgId, actor: "staff" }, async (tx) => {
      const before = await tx.query<Row>(`SELECT ${COLUMNS} FROM prep_code_shares WHERE org_id = $1 AND learner_id = $2 AND submission_id = $3 AND listed ORDER BY created_at LIMIT 1`, [
        orgId,
        share.learnerId,
        share.submissionId,
      ]);
      if (before[0] !== undefined) return toSolution(before[0]);
      // What staff hid stays hidden, taken down and listed again, or the same code from another submission: until they show it.
      const [hid] = await tx.query<{ hidden_at: string | Date; hidden_by: string }>(
        `SELECT hidden_at, hidden_by FROM prep_code_shares WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND hidden_at IS NOT NULL AND (NOT listed OR source = $4) LIMIT 1`,
        [orgId, share.learnerId, share.problemId, share.source],
      );
      const rows = await tx.query<Row>(
        `INSERT INTO prep_code_shares (org_id, id, learner_id, problem_id, language, source, created_at, listed, submission_id, hidden_at, hidden_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, true, $8, $9, $10) RETURNING ${COLUMNS}`,
        [orgId, share.id, share.learnerId, share.problemId, share.language, share.source, at, share.submissionId, hid?.hidden_at ?? null, hid?.hidden_by ?? null],
      );
      return toSolution(rows[0]!);
    });
  }

  /** Whether the same submission is listed already (a listing again costs nothing of the day's limit). */
  async listedFrom(orgId: OrgId, learnerId: string, submissionId: string): Promise<boolean> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<{ id: string }>(`SELECT id FROM prep_code_shares WHERE org_id = $1 AND learner_id = $2 AND submission_id = $3 AND listed LIMIT 1`, [orgId, learnerId, submissionId]),
    );
    return rows.length > 0;
  }

  /** Takes down a solution the learner listed (`takeDownShare`); false when they have no such listed one for the problem. */
  async unlist(orgId: OrgId, learnerId: string, problemId: string, id: string): Promise<boolean> {
    return learnScoped(this.#sql, { orgId, actor: "staff" }, async (tx) => {
      const mine = await tx.query(`SELECT 1 FROM prep_code_shares WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND id = $4 AND listed`, [orgId, learnerId, problemId, id]);
      return mine.length > 0 && takeDownShare(tx, orgId, learnerId, id);
    });
  }

  /** One listed solution, hidden or not (staff's answer after hiding it); null for none. */
  async byId(orgId: OrgId, id: string): Promise<PeerSolution | null> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) => tx.query<Row>(`SELECT ${COLUMNS} FROM prep_code_shares WHERE org_id = $1 AND id = $2 AND listed`, [orgId, id]));
    return rows[0] === undefined ? null : toSolution(rows[0]);
  }

  /** How many shares, listed or not, a learner made since a moment: they count against one day's limit (prep.ts SHARES_PER_DAY). */
  async sharesSince(orgId: OrgId, learnerId: string, since: Date): Promise<number> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM prep_code_shares WHERE org_id = $1 AND learner_id = $2 AND created_at >= $3`, [orgId, learnerId, since]),
    );
    return rows[0]?.n ?? 0;
  }
  // ---- end L4a ----
}
