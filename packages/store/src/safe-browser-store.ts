import type { OrgId } from "@parikshaa/core";
import { staffScope, withScope } from "./ledger-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Safe Exam Browser (row 108; migration 0137): the exams that open only in
 * it, and each opening: a configuration made for one candidate, its
 * Configuration Key, and the attempt it opened. What a key proves is said in
 * api safe-browser.ts.
 */

export interface SafeBrowserEntry {
  readonly id: string;
  readonly examId: string;
  readonly invitationId: string | null;
  readonly attemptId: string | null;
  readonly applicationId: string | null;
  readonly candidateId: string | null;
  readonly configKey: string;
  readonly expiresAt: string;
  readonly opened: boolean;
}

interface Row {
  id: string;
  exam_id: string;
  invitation_id: string | null;
  attempt_id: string | null;
  application_id: string | null;
  candidate_id: string | null;
  config_key: string;
  expires_at: string | Date;
  opened_at: string | Date | null;
}
const COLUMNS = `id, exam_id, invitation_id, attempt_id, application_id, candidate_id, config_key, expires_at, opened_at`;
const toEntry = (r: Row): SafeBrowserEntry => ({
  id: r.id,
  examId: r.exam_id,
  invitationId: r.invitation_id,
  attemptId: r.attempt_id,
  applicationId: r.application_id,
  candidateId: r.candidate_id,
  configKey: r.config_key,
  expiresAt: new Date(r.expires_at).toISOString(),
  opened: r.opened_at !== null,
});

export class SafeBrowserStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  async required(orgId: OrgId, examId: string): Promise<boolean> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => (await tx.query<{ required: boolean }>(`SELECT required FROM exam_safe_browser WHERE org_id = $1 AND exam_id = $2`, [orgId, examId]))[0]?.required ?? false);
  }

  async setRequired(orgId: OrgId, examId: string, required: boolean, by: string, now: Date): Promise<void> {
    await withScope(this.#sql, staffScope(orgId), (tx) =>
      tx.query(
        `INSERT INTO exam_safe_browser (org_id, exam_id, required, set_by, set_at) VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (org_id, exam_id) DO UPDATE SET required = $3, set_by = $4, set_at = $5`,
        [orgId, examId, required, by, now],
      ),
    );
  }

  /** A job whose round watches this exam's test by the candidate's screen, or that has sent one so and still waits; its title. */
  async jobWatching(orgId: OrgId, examId: string, now: Date): Promise<string | null> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query<{ title: string }>(
        `SELECT j.title FROM hire_jobs j WHERE j.org_id = $1 AND (
             (j.status <> 'closed' AND EXISTS (SELECT 1 FROM hire_rounds r WHERE r.org_id = j.org_id AND r.job_id = j.id AND r.kind = 'assessment'
                AND r.config ->> 'examId' = $2 AND r.config ->> 'proctoring' IN ('strict', 'maximum')))
             OR EXISTS (SELECT 1 FROM invitations i JOIN hire_applications a ON a.org_id = i.org_id AND a.id = i.source ->> 'hire'
                WHERE i.org_id = j.org_id AND a.job_id = j.id AND i.exam_id = $2 AND i.source ->> 'level' IN ('strict', 'maximum')
                  AND i.revoked_at IS NULL AND i.attempt_id IS NULL AND i.closes_at > $3))
          ORDER BY j.created_at, j.id LIMIT 1`,
        [orgId, examId, now],
      );
      return rows[0]?.title ?? null;
    });
  }

  async add(orgId: OrgId, e: Omit<SafeBrowserEntry, "opened">, now: Date): Promise<void> {
    await withScope(this.#sql, staffScope(orgId), async (tx) => {
      // Never opened, and a day past its time: of no use to anyone.
      await tx.query(`DELETE FROM safe_browser_entries WHERE org_id = $1 AND opened_at IS NULL AND created_at < $2::timestamptz - interval '1 day'`, [orgId, now]);
      await tx.query(
        `INSERT INTO safe_browser_entries (org_id, id, exam_id, invitation_id, attempt_id, application_id, candidate_id, config_key, created_at, expires_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [orgId, e.id, e.examId, e.invitationId, e.attemptId, e.applicationId, e.candidateId, e.configKey, now, e.expiresAt],
      );
    });
  }

  async entry(orgId: OrgId, id: string): Promise<SafeBrowserEntry | null> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query<Row>(`SELECT ${COLUMNS} FROM safe_browser_entries WHERE org_id = $1 AND id = $2`, [orgId, id]);
      return rows[0] === undefined ? null : toEntry(rows[0]);
    });
  }

  /** It has opened this attempt, and whatever opened it before no longer does. False: it had opened one already. */
  async open(orgId: OrgId, id: string, attemptId: string, now: Date): Promise<boolean> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query(`UPDATE safe_browser_entries SET opened_at = $4, attempt_id = $3 WHERE org_id = $1 AND id = $2 AND opened_at IS NULL RETURNING id`, [orgId, id, attemptId, now]);
      if (rows.length === 0) return false;
      await tx.query(`DELETE FROM safe_browser_entries WHERE org_id = $1 AND attempt_id = $3 AND id <> $2 AND opened_at IS NOT NULL`, [orgId, id, attemptId]);
      return true;
    });
  }

  /** The opening an attempt is being sat in: one, since opening it again ends the one before ({@link open}). */
  async sitting(orgId: OrgId, attemptId: string): Promise<SafeBrowserEntry | null> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query<Row>(`SELECT ${COLUMNS} FROM safe_browser_entries WHERE org_id = $1 AND attempt_id = $2 AND opened_at IS NOT NULL ORDER BY opened_at DESC, id LIMIT 1`, [orgId, attemptId]);
      return rows[0] === undefined ? null : toEntry(rows[0]);
    });
  }

  /** Openings kept for nobody: of applications erased (S3), and any made before `before`. */
  async sweep(orgId: OrgId, before: Date): Promise<number> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query(
        `DELETE FROM safe_browser_entries e WHERE e.org_id = $1
            AND (e.created_at < $2 OR EXISTS (SELECT 1 FROM hire_applications a WHERE a.org_id = e.org_id AND a.id = e.application_id AND a.erased_at IS NOT NULL)) RETURNING e.id`,
        [orgId, before],
      );
      return rows.length;
    });
  }
}
