import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A learner's like (1) or dislike (-1) of a problem or a lesson (migration 0100, TUF-PARITY-PLAN §2 items 40 and 48).
 * Written and read in the learner's own scope; counted in the staff scope, for the API to show through the site's
 * floor (learn-config `socialProof`): a dislike count is never shown.
 *
 * Seam (S0b): the whole store is here; the routes that use it are lane L4a's.
 */

export type ReactionKind = "problem" | "lesson";
export type ReactionValue = -1 | 0 | 1;

export class LearnReactionStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  /** The learner's own: 1, -1, or 0 for none. */
  async mine(orgId: OrgId, learnerId: string, kind: ReactionKind, refId: string): Promise<ReactionValue> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "learner", learnerId }, (tx) =>
      tx.query<{ value: number }>(`SELECT value FROM learn_reactions WHERE org_id = $1 AND learner_id = $2 AND kind = $3 AND ref_id = $4`, [orgId, learnerId, kind, refId]),
    );
    return (rows[0]?.value ?? 0) as ReactionValue;
  }

  /** Sets the learner's own; 0 takes it back. */
  async set(orgId: OrgId, learnerId: string, kind: ReactionKind, refId: string, value: ReactionValue): Promise<void> {
    await learnScoped(this.#sql, { orgId, actor: "learner", learnerId }, (tx) =>
      value === 0
        ? tx.query(`DELETE FROM learn_reactions WHERE org_id = $1 AND learner_id = $2 AND kind = $3 AND ref_id = $4`, [orgId, learnerId, kind, refId])
        : tx.query(
            `INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (org_id, learner_id, kind, ref_id) DO UPDATE SET value = EXCLUDED.value, created_at = now()`,
            [orgId, learnerId, kind, refId, value],
          ),
    );
  }

  /**
   * A published problem's or lesson's id by its slug, as a visitor may read it (row-level security: published only);
   * null when there is none (TP1 L4a: a like is only for what a learner can open).
   */
  async refOf(orgId: OrgId, kind: ReactionKind, slug: string): Promise<string | null> {
    const table = kind === "problem" ? "practice_problems" : "prep_lessons";
    const rows = await learnScoped(this.#sql, { orgId, actor: "learner", learnerId: null }, (tx) =>
      tx.query<{ id: string }>(`SELECT id FROM ${table} WHERE org_id = $1 AND slug = $2 AND published`, [orgId, slug]),
    );
    return rows[0]?.id ?? null;
  }

  /** Everyone's likes of one problem or lesson (staff scope). */
  async likes(orgId: OrgId, kind: ReactionKind, refId: string): Promise<number> {
    const rows = await learnScoped(this.#sql, { orgId, actor: "staff" }, (tx) =>
      tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM learn_reactions WHERE org_id = $1 AND kind = $2 AND ref_id = $3 AND value = 1`, [orgId, kind, refId]),
    );
    return rows[0]?.n ?? 0;
  }
}
