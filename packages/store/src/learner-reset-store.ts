import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { enqueue } from "./outbox-store.js";
import { practiceStaff, type Learner } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A practice learner's forgotten password (migration 0113; api learner-reset.ts). Every write that touches the learner
 * and their links locks the learner's row first, so asking, using a link and changing the password take turns.
 */

const iso = (at: string | Date): string => new Date(at).toISOString();

/** End every open link of the learner, in the caller's transaction (staff scope). */
export async function endLearnerResets(tx: SqlExecutor, orgId: OrgId, learnerId: string, by: "newer" | "password_changed", at: Date): Promise<void> {
  await tx.query(`UPDATE learn_password_resets SET ended_at = $3, ended_by = $4 WHERE org_id = $1 AND learner_id = $2 AND ended_at IS NULL`, [orgId, learnerId, at, by]);
}

export interface ResetToMail {
  readonly learnerId: string;
  readonly requestedAt: string;
}

export interface CompletedReset {
  readonly learner: Learner;
  /** The address was not confirmed until this link, sent to it, was used. */
  readonly newlyVerified: boolean;
  /** Token hashes of the sessions that ended. */
  readonly ended: readonly string[];
}

export class LearnerResetStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /**
   * Ask for a link by address: its row and its mail in one transaction, the learner's earlier links ended. False when
   * there is no such account, or it asked `most` times since `since` (and, when `spaced` is given, once since then: past
   * `most`, links go that far apart). The open link then stays. The caller says neither.
   */
  async request(orgId: OrgId, email: string, at: Date, since: Date, most: number, spaced?: Date): Promise<boolean> {
    return learnScoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const [learner] = await tx.query<{ id: string }>(`SELECT id FROM learners WHERE org_id = $1 AND lower(email) = lower($2) AND erased_at IS NULL FOR UPDATE`, [orgId, email.trim()]);
      if (learner === undefined) return false;
      const [asked] = await tx.query<{ n: number | string; last: string | Date | null }>(`SELECT count(*) AS n, max(requested_at) AS last FROM learn_password_resets WHERE org_id = $1 AND learner_id = $2 AND requested_at > $3`, [orgId, learner.id, since]);
      const last = asked?.last ?? null;
      if (Number(asked?.n ?? 0) >= most && (spaced === undefined || (last !== null && new Date(last) > spaced))) return false;
      await endLearnerResets(tx, orgId, learner.id, "newer", at);
      const id = this.#newId();
      await tx.query(`INSERT INTO learn_password_resets (org_id, id, learner_id, requested_at) VALUES ($1, $2, $3, $4)`, [orgId, id, learner.id, at]);
      await enqueue(tx, orgId, [{ kind: "learner_email", subject: { resetId: id }, purpose: "password_reset", id: `learner-reset:${id}`, sendAfter: at }], this.#newId);
      return true;
    });
  }

  /** The request a mail is about; null when it is gone or its link has ended. */
  async pending(orgId: OrgId, id: string): Promise<ResetToMail | null> {
    const rows = await learnScoped(this.#sql, practiceStaff(orgId), (tx) =>
      tx.query<{ learner_id: string; requested_at: string | Date }>(`SELECT learner_id, requested_at FROM learn_password_resets WHERE org_id = $1 AND id = $2 AND ended_at IS NULL`, [orgId, id]),
    );
    return rows[0] === undefined ? null : { learnerId: rows[0].learner_id, requestedAt: iso(rows[0].requested_at) };
  }

  /** Give the request the link its mail carries, over any an earlier try of the mail carried. False: it ended meanwhile. */
  async issue(orgId: OrgId, id: string, tokenHash: string, expiresAt: Date): Promise<boolean> {
    const rows = await learnScoped(this.#sql, practiceStaff(orgId), (tx) =>
      tx.query<{ id: string }>(`UPDATE learn_password_resets SET token_hash = $3, expires_at = $4 WHERE org_id = $1 AND id = $2 AND ended_at IS NULL RETURNING id`, [orgId, id, tokenHash, expiresAt]),
    );
    return rows.length > 0;
  }

  /** Whether a link would work now, before anything is spent on hashing a password for it. */
  async usable(orgId: OrgId, tokenHash: string, at: Date): Promise<boolean> {
    const rows = await learnScoped(this.#sql, practiceStaff(orgId), (tx) =>
      tx.query<{ id: string }>(`SELECT id FROM learn_password_resets WHERE org_id = $1 AND token_hash = $2 AND ended_at IS NULL AND expires_at > $3`, [orgId, tokenHash, at]),
    );
    return rows.length > 0;
  }

  /**
   * Use a link: the new password, the address confirmed (the link was sent to it), every session ended and the "your
   * password was changed" mail queued, all or nothing. Null when the link was used, ended or expired: of two uses at
   * once the second waits for the first's lock and finds it used.
   */
  async complete(orgId: OrgId, tokenHash: string, passwordHash: string, at: Date): Promise<CompletedReset | null> {
    return learnScoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const [named] = await tx.query<{ learner_id: string }>(`SELECT learner_id FROM learn_password_resets WHERE org_id = $1 AND token_hash = $2`, [orgId, tokenHash]);
      if (named === undefined) return null;
      const [learner] = await tx.query<{ id: string; email: string; name: string; created_at: string | Date; email_verified_at: string | Date | null }>(
        `SELECT id, email, name, created_at, email_verified_at FROM learners WHERE org_id = $1 AND id = $2 AND erased_at IS NULL FOR UPDATE`,
        [orgId, named.learner_id],
      );
      if (learner === undefined) return null;
      const [used] = await tx.query<{ id: string }>(
        `UPDATE learn_password_resets SET ended_at = $3, ended_by = 'used' WHERE org_id = $1 AND token_hash = $2 AND ended_at IS NULL AND expires_at > $3 RETURNING id`,
        [orgId, tokenHash, at],
      );
      if (used === undefined) return null;
      await tx.query(`UPDATE learners SET password_hash = $3, email_verified_at = coalesce(email_verified_at, $4) WHERE org_id = $1 AND id = $2`, [orgId, learner.id, passwordHash, at]);
      const ended = await tx.query<{ token_hash: string }>(`UPDATE learner_sessions SET revoked_at = now() WHERE learner_id = $1 AND revoked_at IS NULL RETURNING token_hash`, [learner.id]);
      // Until now the address was nobody's: a browser that asked for this account's notices may be someone else's.
      if (learner.email_verified_at === null) await tx.query(`DELETE FROM prep_push_subscriptions WHERE org_id = $1 AND learner_id = $2`, [orgId, learner.id]);
      await enqueue(tx, orgId, [{ kind: "learner_email", subject: { learnerId: learner.id }, purpose: "password_changed", id: `learner-reset-done:${used.id}`, sendAfter: at }], this.#newId);
      return {
        learner: { id: learner.id, orgId, email: learner.email, name: learner.name, createdAt: iso(learner.created_at), erased: false, emailVerified: true },
        newlyVerified: learner.email_verified_at === null,
        ended: ended.map((s) => s.token_hash),
      };
    });
  }

  /** Forget the requests from before `before`; how many went. */
  async forget(orgId: OrgId, before: Date): Promise<number> {
    const rows = await learnScoped(this.#sql, practiceStaff(orgId), (tx) => tx.query<{ id: string }>(`DELETE FROM learn_password_resets WHERE org_id = $1 AND requested_at < $2 RETURNING id`, [orgId, before]));
    return rows.length;
  }
}

/** What the table keeps of a learner, for the day it does (learner-data.ts). Never the link, nor its hash. */
export const LEARNER_RESET_DATA: LearnerDataPart = {
  key: "passwordResets",
  erase: (tx, orgId, learnerId) => tx.query(`DELETE FROM learn_password_resets WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
  read: async (tx, orgId, learnerId) => {
    const rows = await tx.query<{ requested_at: string | Date; ended_at: string | Date | null; ended_by: string | null }>(
      `SELECT requested_at, ended_at, ended_by FROM learn_password_resets WHERE org_id = $1 AND learner_id = $2 ORDER BY requested_at`,
      [orgId, learnerId],
    );
    return rows.length === 0 ? null : rows.map((r) => ({ askedAt: iso(r.requested_at), usedAt: r.ended_by === "used" && r.ended_at !== null ? iso(r.ended_at) : null }));
  },
};
