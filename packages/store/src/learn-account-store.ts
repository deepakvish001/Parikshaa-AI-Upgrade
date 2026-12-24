import { normalizePreferences, type LearnerPreferences, type OrgId, type SignInMethod } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import { endLearnerResets } from "./learner-reset-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The account area (TP5): its tables (migration 0104). Lane E's own file (docs/learn/launch/tp-all/SEAM.md). Every read and write runs in
 * `learnScoped` (learn-catalog-store.ts): the learner's own scope, or the staff scope for what a site keeps. Sessions and
 * passwords are in tables of 0013 outside row-level security (signing in reads them before a scope exists), so each
 * statement on them names the learner it was signed in as.
 */

const iso = (at: string | Date): string => new Date(at).toISOString();

/** Why a session ended, when that was not the learner signing out there. */
export type SignInEndReason = "removed" | "password_changed" | "new_sign_in";

export interface SessionRow {
  readonly tokenHash: string;
  readonly createdAt: string;
  readonly expiresAt: string;
  readonly revokedAt: string | null;
}

export interface SignInRow {
  readonly id: string;
  readonly method: SignInMethod;
  readonly device: string;
  readonly networkHash: string;
  readonly endedReason: SignInEndReason | null;
  readonly createdAt: string;
}

export interface PreferencesRow {
  readonly preferences: LearnerPreferences;
  readonly updatedAt: string;
}

export class LearnAccountStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.sql = sql;
  }

  /** What was saved, or null for a learner who saved none. */
  async preferences(orgId: OrgId, learnerId: string): Promise<PreferencesRow | null> {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query<{ prefs: unknown; updated_at: string | Date }>(`SELECT prefs, updated_at FROM learn_preferences WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
    );
    const row = rows[0];
    return row === undefined ? null : { preferences: normalizePreferences(typeof row.prefs === "string" ? JSON.parse(row.prefs) : row.prefs), updatedAt: iso(row.updated_at) };
  }

  async savePreferences(orgId: OrgId, learnerId: string, preferences: LearnerPreferences, at: Date): Promise<PreferencesRow> {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query<{ updated_at: string | Date }>(
        `INSERT INTO learn_preferences (org_id, learner_id, prefs, updated_at) VALUES ($1, $2, $3::jsonb, $4)
         ON CONFLICT (org_id, learner_id) DO UPDATE SET prefs = excluded.prefs, updated_at = excluded.updated_at
         RETURNING updated_at`,
        [orgId, learnerId, JSON.stringify(preferences), at],
      ),
    );
    return { preferences, updatedAt: iso(rows[0]!.updated_at) };
  }

  /** The learner's sessions started since `since`, and any still open, newest first. */
  async sessions(orgId: OrgId, learnerId: string, since: Date, now: Date): Promise<readonly SessionRow[]> {
    const rows = await this.sql.query<{ token_hash: string; created_at: string | Date; expires_at: string | Date; revoked_at: string | Date | null }>(
      `SELECT s.token_hash, s.created_at, s.expires_at, s.revoked_at
         FROM learner_sessions s JOIN learners l ON l.id = s.learner_id
        WHERE l.org_id = $1 AND s.learner_id = $2 AND (s.created_at >= $3 OR (s.revoked_at IS NULL AND s.expires_at > $4))
        ORDER BY (s.revoked_at IS NULL AND s.expires_at > $4) DESC, s.created_at DESC LIMIT 200`,
      [orgId, learnerId, since, now],
    );
    return rows.map((r) => ({ tokenHash: r.token_hash, createdAt: iso(r.created_at), expiresAt: iso(r.expires_at), revokedAt: r.revoked_at === null ? null : iso(r.revoked_at) }));
  }

  /** End these sessions of the learner; the hashes of those that were open. */
  async endSessions(learnerId: string, tokenHashes: readonly string[]): Promise<readonly string[]> {
    if (tokenHashes.length === 0) return [];
    const rows = await this.sql.query<{ token_hash: string }>(
      `UPDATE learner_sessions SET revoked_at = now() WHERE learner_id = $1 AND token_hash = ANY($2::text[]) AND revoked_at IS NULL RETURNING token_hash`,
      [learnerId, [...tokenHashes]],
    );
    return rows.map((r) => r.token_hash);
  }

  /** End every session of the learner but one; the hashes of those that were open. */
  async endOtherSessions(learnerId: string, keep: string): Promise<readonly string[]> {
    return (await this.sql.query<{ token_hash: string }>(`UPDATE learner_sessions SET revoked_at = now() WHERE learner_id = $1 AND token_hash <> $2 AND revoked_at IS NULL RETURNING token_hash`, [learnerId, keep])).map(
      (r) => r.token_hash,
    );
  }

  /**
   * End the learner's sessions older than this one; the hashes of those that were open. Older, not other: of two
   * sign-ins at once each would end the other, and leave the learner with none.
   */
  async endOlderSessions(learnerId: string, than: string): Promise<readonly string[]> {
    const rows = await this.sql.query<{ token_hash: string }>(
      `UPDATE learner_sessions s SET revoked_at = now() FROM learner_sessions k
        WHERE k.token_hash = $2 AND k.learner_id = $1 AND s.learner_id = $1 AND s.revoked_at IS NULL AND (s.created_at, s.token_hash) < (k.created_at, k.token_hash)
        RETURNING s.token_hash`,
      [learnerId, than],
    );
    return rows.map((r) => r.token_hash);
  }

  /** The stored hash; "!" for an account that has no password (made with Google). */
  async passwordHash(orgId: OrgId, learnerId: string): Promise<{ readonly hash: string; readonly createdAt: string } | null> {
    const rows = await this.sql.query<{ password_hash: string; created_at: string | Date }>(`SELECT password_hash, created_at FROM learners WHERE org_id = $1 AND id = $2 AND erased_at IS NULL`, [orgId, learnerId]);
    return rows[0] === undefined ? null : { hash: rows[0].password_hash, createdAt: iso(rows[0].created_at) };
  }

  /**
   * A new password, only over the one that was checked (`from`), and every other session ended with it. Null when the
   * password was changed in between; else the hashes of the sessions that ended.
   */
  async changePassword(orgId: OrgId, learnerId: string, from: string, to: string, keep: string): Promise<readonly string[] | null> {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      const changed = await tx.query<{ id: string }>(`UPDATE learners SET password_hash = $4 WHERE org_id = $1 AND id = $2 AND password_hash = $3 AND erased_at IS NULL RETURNING id`, [orgId, learnerId, from, to]);
      if (changed.length === 0) return null;
      // A reset link asked for before no longer opens the account (0113).
      await endLearnerResets(tx, orgId, learnerId, "password_changed", new Date());
      return (await tx.query<{ token_hash: string }>(`UPDATE learner_sessions SET revoked_at = now() WHERE learner_id = $1 AND token_hash <> $2 AND revoked_at IS NULL RETURNING token_hash`, [learnerId, keep])).map((r) => r.token_hash);
    });
  }

  /* ---------------- sign-ins (only while the site's `loginHistory` is on) ---------------- */

  async recordSignIn(orgId: OrgId, learnerId: string, signIn: { readonly id: string; readonly method: SignInMethod; readonly device: string; readonly networkHash: string; readonly at: Date }): Promise<void> {
    await learnScoped(this.sql, practiceStaff(orgId), (tx) =>
      tx.query(
        `INSERT INTO learn_sign_ins (org_id, id, learner_id, method, device, network_hash, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (org_id, id) DO NOTHING`,
        [orgId, signIn.id, learnerId, signIn.method, signIn.device, signIn.networkHash, signIn.at],
      ),
    );
  }

  async signIns(orgId: OrgId, learnerId: string, since: Date): Promise<readonly SignInRow[]> {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query<{ id: string; method: SignInMethod; device: string; network_hash: string; ended_reason: SignInEndReason | null; created_at: string | Date }>(
        `SELECT id, method, device, network_hash, ended_reason, created_at FROM learn_sign_ins WHERE org_id = $1 AND learner_id = $2 AND created_at >= $3 ORDER BY created_at DESC LIMIT 200`,
        [orgId, learnerId, since],
      ),
    );
    return rows.map((r) => ({ id: r.id, method: r.method, device: r.device, networkHash: r.network_hash, endedReason: r.ended_reason, createdAt: iso(r.created_at) }));
  }

  async endSignIns(orgId: OrgId, learnerId: string, ids: readonly string[], reason: SignInEndReason): Promise<void> {
    if (ids.length === 0) return;
    await learnScoped(this.sql, practiceStaff(orgId), (tx) => tx.query(`UPDATE learn_sign_ins SET ended_reason = $4 WHERE org_id = $1 AND learner_id = $2 AND id = ANY($3::text[]) AND ended_reason IS NULL`, [orgId, learnerId, [...ids], reason]));
  }

  /** Every organisation with a practice site (practice_sites is read before a scope exists, as signing in does). */
  async siteOrgs(): Promise<readonly OrgId[]> {
    return (await this.sql.query<{ org_id: string }>(`SELECT DISTINCT org_id FROM practice_sites`)).map((r) => r.org_id as OrgId);
  }

  /** Forget the sign-ins from before `before`; null: every one. How many went. */
  async forgetSignIns(orgId: OrgId, before: Date | null): Promise<number> {
    const rows = await learnScoped(this.sql, practiceStaff(orgId), (tx) =>
      tx.query<{ id: string }>(`DELETE FROM learn_sign_ins WHERE org_id = $1 AND ($2::timestamptz IS NULL OR created_at < $2) RETURNING id`, [orgId, before]),
    );
    return rows.length;
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_ACCOUNT_DATA: LearnerDataPart = {
  key: "account",
  erase: async (tx, orgId, learnerId) => {
    await tx.query(`DELETE FROM learn_preferences WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM learn_sign_ins WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  read: async (tx, orgId, learnerId) => {
    const [preferences] = await tx.query<{ prefs: unknown; updated_at: string | Date }>(`SELECT prefs, updated_at FROM learn_preferences WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    const signIns = await tx.query<{ method: string; device: string; created_at: string | Date; ended_reason: string | null }>(
      `SELECT method, device, created_at, ended_reason FROM learn_sign_ins WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at`,
      [orgId, learnerId],
    );
    if (preferences === undefined && signIns.length === 0) return null;
    return {
      preferences: preferences === undefined ? null : { ...normalizePreferences(typeof preferences.prefs === "string" ? JSON.parse(preferences.prefs) : preferences.prefs), updatedAt: iso(preferences.updated_at) },
      signIns: signIns.map((s) => ({ method: s.method, device: s.device, at: iso(s.created_at), endedReason: s.ended_reason })),
    };
  },
};
