import type { OrgId } from "@parikshaa/core";
import { hireScoped, hireStaff } from "./candidate-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A live interview's video in our own room (row 106; docs/HIRE-V2.md §10 M5;
 * migration 0136): whether a job's interviews may be recorded, what the
 * candidate said to it, the recordings, the phone that joined as a second
 * camera, and a call that moved to its outside link. Who may read or write
 * any of it is the service's to say (api live-video.ts).
 */

/** The longest a recording may be kept, and how long when the company has not said. */
export const RECORDING_KEEP = { min: 1, max: 180, usual: 30 } as const;

export interface JobRecording {
  readonly record: boolean;
  readonly keepDays: number;
}

export type RecordingAnswer = "agreed" | "declined" | "withdrawn";

export interface AnswerRecord {
  readonly answer: RecordingAnswer;
  readonly noticeHash: string;
  readonly keepDays: number;
  readonly at: string;
}

export type RecordingStatus = "going" | "saving" | "ready" | "failed" | "gone";

export interface RecordingRow {
  readonly id: string;
  readonly interviewId: string;
  readonly applicationId: string;
  readonly status: RecordingStatus;
  readonly job: string | null;
  readonly startedBy: string;
  readonly startedAt: string;
  readonly stoppedAt: string | null;
  readonly keepUntil: string;
  readonly tries: number;
  readonly wrappedKey: string | null;
  readonly bytes: number;
  readonly pieces: number;
}

export interface PhoneRow {
  readonly id: string;
  readonly interviewId: string;
  readonly applicationId: string;
  readonly expiresAt: string;
  readonly label: string | null;
  readonly claimedAt: string | null;
  readonly revoked: boolean;
}

interface RecordingSql {
  id: string;
  interview_id: string;
  application_id: string;
  status: RecordingStatus;
  provider_job: string | null;
  started_by: string;
  started_at: string | Date;
  stopped_at: string | Date | null;
  keep_until: string | Date;
  tries: number;
  wrapped_key: string | null;
  bytes: string | number;
  pieces: number;
}
interface PhoneSql {
  id: string;
  interview_id: string;
  application_id: string;
  expires_at: string | Date;
  label: string | null;
  claimed_at: string | Date | null;
  revoked_at: string | Date | null;
}

const iso = (d: string | Date) => new Date(d).toISOString();
const RECORDING = `id, interview_id, application_id, status, provider_job, started_by, started_at, stopped_at, keep_until, tries, wrapped_key, bytes, pieces`;
const PHONE = `id, interview_id, application_id, expires_at, label, claimed_at, revoked_at`;
const toRecording = (r: RecordingSql): RecordingRow => ({
  id: r.id,
  interviewId: r.interview_id,
  applicationId: r.application_id,
  status: r.status,
  job: r.provider_job,
  startedBy: r.started_by,
  startedAt: iso(r.started_at),
  stoppedAt: r.stopped_at === null ? null : iso(r.stopped_at),
  keepUntil: iso(r.keep_until),
  tries: r.tries,
  wrappedKey: r.wrapped_key,
  bytes: Number(r.bytes),
  pieces: r.pieces,
});
const toPhone = (r: PhoneSql): PhoneRow => ({
  id: r.id,
  interviewId: r.interview_id,
  applicationId: r.application_id,
  expiresAt: iso(r.expires_at),
  label: r.label,
  claimedAt: r.claimed_at === null ? null : iso(r.claimed_at),
  revoked: r.revoked_at !== null,
});

/** Its application was erased, or the interview itself has been swept (privacy settings). */
const LEFT = (t: string) => `(EXISTS (SELECT 1 FROM hire_applications a WHERE a.org_id = ${t}.org_id AND a.id = ${t}.application_id AND a.erased_at IS NOT NULL)
  OR NOT EXISTS (SELECT 1 FROM interviews i WHERE i.org_id = ${t}.org_id AND i.id = ${t}.interview_id))`;

export class LiveVideoStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  #in<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return hireScoped(this.#sql, hireStaff(orgId), fn);
  }

  // --- the job's setting ---------------------------------------------------------------

  async jobRecording(orgId: OrgId, jobId: string): Promise<JobRecording> {
    // Where the job does not say, as the company does for all its jobs.
    const rows = await this.#in(orgId, (tx) => tx.query<{ record: boolean | null; keep_days: number | null }>(
      `SELECT v.record, coalesce(v.keep_days, c.video_days) AS keep_days FROM (SELECT $1::text AS org_id) o
         LEFT JOIN hire_job_video v ON v.org_id = o.org_id AND v.job_id = $2 LEFT JOIN hire_company c ON c.org_id = o.org_id`,
      [orgId, jobId],
    ));
    return rows[0]?.record == null || rows[0].keep_days === null ? { record: false, keepDays: rows[0]?.keep_days ?? RECORDING_KEEP.usual } : { record: rows[0].record, keepDays: rows[0].keep_days };
  }

  /** The job an application is for. */
  async jobOf(orgId: OrgId, applicationId: string): Promise<string | null> {
    const rows = await this.#in(orgId, (tx) => tx.query<{ job_id: string }>(`SELECT job_id FROM hire_applications WHERE org_id = $1 AND id = $2 AND erased_at IS NULL`, [orgId, applicationId]));
    return rows[0]?.job_id ?? null;
  }

  async setJobRecording(orgId: OrgId, jobId: string, to: JobRecording, by: string, now: Date): Promise<void> {
    await this.#in(orgId, (tx) =>
      tx.query(
        `INSERT INTO hire_job_video (org_id, job_id, record, keep_days, set_by, set_at) VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (org_id, job_id) DO UPDATE SET record = $3, keep_days = $4, set_by = $5, set_at = $6`,
        [orgId, jobId, to.record, to.keepDays, by, now],
      ),
    );
    // Kept shorter from now on: what there is already goes sooner too.
    await this.#in(orgId, (tx) =>
      tx.query(
        `UPDATE interview_recordings r SET keep_until = least(r.keep_until, r.started_at + make_interval(days => $3))
           FROM hire_applications a WHERE r.org_id = $1 AND a.org_id = r.org_id AND a.id = r.application_id AND a.job_id = $2`,
        [orgId, jobId, to.keepDays],
      ),
    );
  }

  // --- what the candidate said -----------------------------------------------------------

  async answer(orgId: OrgId, interviewId: string): Promise<AnswerRecord | null> {
    const rows = await this.#in(orgId, (tx) =>
      tx.query<{ answer: RecordingAnswer; notice_hash: string; keep_days: number; answered_at: string | Date }>(
        `SELECT answer, notice_hash, keep_days, answered_at FROM interview_recording_answers WHERE org_id = $1 AND interview_id = $2`,
        [orgId, interviewId],
      ),
    );
    const r = rows[0];
    return r === undefined ? null : { answer: r.answer, noticeHash: r.notice_hash, keepDays: r.keep_days, at: iso(r.answered_at) };
  }

  async saveAnswer(orgId: OrgId, of: { readonly interviewId: string; readonly applicationId: string }, a: Omit<AnswerRecord, "at">, now: Date): Promise<void> {
    await this.#in(orgId, (tx) =>
      tx.query(
        `INSERT INTO interview_recording_answers (org_id, interview_id, application_id, answer, notice_hash, keep_days, answered_at) VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (org_id, interview_id) DO UPDATE SET answer = $4, notice_hash = $5, keep_days = $6, answered_at = $7`,
        [orgId, of.interviewId, of.applicationId, a.answer, a.noticeHash, a.keepDays, now],
      ),
    );
  }

  /** Taken back, for every interview of the application. False: there was nothing to take back. */
  async withdraw(orgId: OrgId, applicationId: string, now: Date): Promise<boolean> {
    const rows = await this.#in(orgId, (tx) =>
      tx.query(`UPDATE interview_recording_answers SET answer = 'withdrawn', answered_at = $3 WHERE org_id = $1 AND application_id = $2 AND answer = 'agreed' RETURNING interview_id`, [orgId, applicationId, now]),
    );
    return rows.length > 0;
  }

  // --- recordings --------------------------------------------------------------------------

  /** A place for one to be made. Null: one is being made in this room, or the candidate's yes was taken back meanwhile. */
  async begin(orgId: OrgId, r: { readonly id: string; readonly interviewId: string; readonly applicationId: string; readonly by: string; readonly keepUntil: Date; readonly wrappedKey: string }, now: Date): Promise<RecordingRow | null> {
    return this.#in(orgId, async (tx) => {
      const yes = await tx.query(`SELECT 1 FROM interview_recording_answers WHERE org_id = $1 AND interview_id = $2 AND answer = 'agreed' FOR UPDATE`, [orgId, r.interviewId]);
      if (yes.length === 0) return null;
      const rows = await tx.query<RecordingSql>(
        `INSERT INTO interview_recordings (org_id, id, interview_id, application_id, status, started_by, started_at, keep_until, wrapped_key)
         VALUES ($1, $2, $3, $4, 'going', $5, $6, $7, $8) ON CONFLICT (org_id, interview_id) WHERE status = 'going' DO NOTHING RETURNING ${RECORDING}`,
        [orgId, r.id, r.interviewId, r.applicationId, r.by, now, r.keepUntil, r.wrappedKey],
      );
      return rows[0] === undefined ? null : toRecording(rows[0]);
    });
  }

  /** The provider has taken the job. False: it was called off in the meantime, and must be stopped. */
  async begun(orgId: OrgId, id: string, job: string): Promise<boolean> {
    const rows = await this.#in(orgId, (tx) => tx.query<{ status: RecordingStatus }>(`UPDATE interview_recordings SET provider_job = $3 WHERE org_id = $1 AND id = $2 RETURNING status`, [orgId, id, job]));
    return rows[0]?.status === "going";
  }

  async going(orgId: OrgId, interviewId: string): Promise<RecordingRow | null> {
    const rows = await this.#in(orgId, (tx) => tx.query<RecordingSql>(`SELECT ${RECORDING} FROM interview_recordings WHERE org_id = $1 AND interview_id = $2 AND status = 'going'`, [orgId, interviewId]));
    return rows[0] === undefined ? null : toRecording(rows[0]);
  }

  async recording(orgId: OrgId, id: string): Promise<RecordingRow | null> {
    const rows = await this.#in(orgId, (tx) => tx.query<RecordingSql>(`SELECT ${RECORDING} FROM interview_recordings WHERE org_id = $1 AND id = $2`, [orgId, id]));
    return rows[0] === undefined ? null : toRecording(rows[0]);
  }

  async recordings(orgId: OrgId, applicationId: string): Promise<readonly RecordingRow[]> {
    return (
      await this.#in(orgId, (tx) =>
        tx.query<RecordingSql>(`SELECT ${RECORDING} FROM interview_recordings WHERE org_id = $1 AND application_id = $2 AND status <> 'gone' ORDER BY started_at, id`, [orgId, applicationId]),
      )
    ).map(toRecording);
  }

  /** Those the timer has work on: being made, to be saved, or to be deleted. */
  async waiting(orgId: OrgId): Promise<readonly RecordingRow[]> {
    return (
      await this.#in(orgId, (tx) => tx.query<RecordingSql>(`SELECT ${RECORDING} FROM interview_recordings WHERE org_id = $1 AND status IN ('going', 'saving', 'gone') ORDER BY started_at LIMIT 100`, [orgId]))
    ).map(toRecording);
  }

  async organisationsWaiting(): Promise<readonly string[]> {
    return (await this.#sql.query<{ org: string }>(`SELECT interview_recordings_waiting() AS org`)).map((r) => r.org);
  }

  /** The room no longer makes it: what there is is to be saved. */
  async stopped(orgId: OrgId, id: string, now: Date): Promise<boolean> {
    const rows = await this.#in(orgId, (tx) =>
      tx.query(`UPDATE interview_recordings SET status = 'saving', stopped_at = $3 WHERE org_id = $1 AND id = $2 AND status = 'going' RETURNING id`, [orgId, id, now]),
    );
    return rows.length > 0;
  }

  /** Take it to save, so that two servers do not; one whose server died is taken again after half an hour. */
  async claim(orgId: OrgId, id: string, now: Date): Promise<RecordingRow | null> {
    const rows = await this.#in(orgId, (tx) =>
      tx.query<RecordingSql>(
        `UPDATE interview_recordings SET claimed_at = $3, tries = tries + 1
          WHERE org_id = $1 AND id = $2 AND status = 'saving' AND (claimed_at IS NULL OR claimed_at < $3::timestamptz - interval '30 minutes') RETURNING ${RECORDING}`,
        [orgId, id, now],
      ),
    );
    return rows[0] === undefined ? null : toRecording(rows[0]);
  }

  async unclaim(orgId: OrgId, id: string): Promise<void> {
    await this.#in(orgId, (tx) => tx.query(`UPDATE interview_recordings SET claimed_at = NULL WHERE org_id = $1 AND id = $2`, [orgId, id]));
  }

  /** Counted before each piece is put, so that every one is found when it is deleted. False: it is not wanted any more. */
  async piece(orgId: OrgId, id: string, pieces: number): Promise<boolean> {
    const rows = await this.#in(orgId, (tx) =>
      tx.query(`UPDATE interview_recordings SET pieces = greatest(pieces, $3) WHERE org_id = $1 AND id = $2 AND status = 'saving' RETURNING id`, [orgId, id, pieces]),
    );
    return rows.length > 0;
  }

  /** All of it is sealed and kept. Not "ready" until the provider's copy is gone. */
  async sealed(orgId: OrgId, id: string, bytes: number): Promise<boolean> {
    const rows = await this.#in(orgId, (tx) => tx.query(`UPDATE interview_recordings SET bytes = $3 WHERE org_id = $1 AND id = $2 AND status = 'saving' RETURNING id`, [orgId, id, bytes]));
    return rows.length > 0;
  }

  async saved(orgId: OrgId, id: string): Promise<void> {
    await this.#in(orgId, (tx) => tx.query(`UPDATE interview_recordings SET status = 'ready', claimed_at = NULL WHERE org_id = $1 AND id = $2 AND status = 'saving'`, [orgId, id]));
  }

  async failed(orgId: OrgId, id: string): Promise<void> {
    await this.#in(orgId, (tx) => tx.query(`UPDATE interview_recordings SET status = 'failed', wrapped_key = NULL WHERE org_id = $1 AND id = $2 AND status IN ('going', 'saving')`, [orgId, id]));
  }

  /** Not wanted any more: its key goes at once, and it is returned for its pieces to be deleted. */
  async discard(orgId: OrgId, which: { readonly id: string } | { readonly applicationId: string }): Promise<readonly RecordingRow[]> {
    const [column, value] = "id" in which ? ["id", which.id] : ["application_id", which.applicationId];
    return (
      await this.#in(orgId, (tx) => tx.query<RecordingSql>(`UPDATE interview_recordings SET status = 'gone', wrapped_key = NULL WHERE org_id = $1 AND ${column} = $2 AND status <> 'gone' RETURNING ${RECORDING}`, [orgId, value]))
    ).map(toRecording);
  }

  /** Nothing of it is left anywhere. */
  async drop(orgId: OrgId, id: string): Promise<void> {
    await this.#in(orgId, (tx) => tx.query(`DELETE FROM interview_recordings WHERE org_id = $1 AND id = $2 AND status = 'gone'`, [orgId, id]));
  }

  /**
   * Recordings past their time, and all that is left of applications erased
   * and interviews removed (S3): the recordings are marked and returned, the
   * rest deleted here.
   */
  async left(orgId: OrgId, now: Date): Promise<readonly RecordingRow[]> {
    return this.#in(orgId, async (tx) => {
      const rows = await tx.query<RecordingSql>(
        `UPDATE interview_recordings r SET status = 'gone', wrapped_key = NULL WHERE r.org_id = $1 AND r.status <> 'gone' AND (r.keep_until <= $2 OR ${LEFT("r")}) RETURNING ${RECORDING}`,
        [orgId, now],
      );
      await tx.query(`DELETE FROM interview_recording_answers x WHERE x.org_id = $1 AND ${LEFT("x")}`, [orgId]);
      await tx.query(`DELETE FROM interview_phones x WHERE x.org_id = $1 AND ${LEFT("x")}`, [orgId]);
      await tx.query(`DELETE FROM interview_calls_outside x WHERE x.org_id = $1 AND NOT EXISTS (SELECT 1 FROM interviews i WHERE i.org_id = x.org_id AND i.id = x.interview_id)`, [orgId]);
      return rows.map(toRecording);
    });
  }

  // --- the phone ---------------------------------------------------------------------------

  /** A new link for a phone; the one before it, if any, is let go. */
  async linkPhone(orgId: OrgId, p: { readonly id: string; readonly interviewId: string; readonly applicationId: string; readonly expiresAt: Date }, now: Date): Promise<void> {
    await this.#in(orgId, async (tx) => {
      await tx.query(`UPDATE interview_phones SET revoked_at = $3 WHERE org_id = $1 AND interview_id = $2 AND revoked_at IS NULL`, [orgId, p.interviewId, now]);
      await tx.query(`INSERT INTO interview_phones (org_id, id, interview_id, application_id, created_at, expires_at) VALUES ($1, $2, $3, $4, $5, $6)`, [orgId, p.id, p.interviewId, p.applicationId, now, p.expiresAt]);
    });
  }

  /** The first phone to ask gets it. The same phone asking again in time, as after a lost answer, gets it again. */
  async claimPhone(orgId: OrgId, id: string, device: { readonly hash: string; readonly label: string }, now: Date): Promise<PhoneRow | null> {
    const rows = await this.#in(orgId, (tx) =>
      tx.query<PhoneSql>(
        `UPDATE interview_phones SET claimed_at = coalesce(claimed_at, $5), device_hash = $3, label = $4
          WHERE org_id = $1 AND id = $2 AND revoked_at IS NULL AND expires_at > $5 AND (device_hash IS NULL OR device_hash = $3) RETURNING ${PHONE}`,
        [orgId, id, device.hash, device.label, now],
      ),
    );
    return rows[0] === undefined ? null : toPhone(rows[0]);
  }

  async phone(orgId: OrgId, which: { readonly id: string } | { readonly interviewId: string }): Promise<PhoneRow | null> {
    const [column, value] = "id" in which ? ["id", which.id] : ["interview_id", which.interviewId];
    const rows = await this.#in(orgId, (tx) => tx.query<PhoneSql>(`SELECT ${PHONE} FROM interview_phones WHERE org_id = $1 AND ${column} = $2 AND revoked_at IS NULL`, [orgId, value]));
    return rows[0] === undefined ? null : toPhone(rows[0]);
  }

  async revokePhone(orgId: OrgId, interviewId: string, now: Date): Promise<boolean> {
    const rows = await this.#in(orgId, (tx) => tx.query(`UPDATE interview_phones SET revoked_at = $3 WHERE org_id = $1 AND interview_id = $2 AND revoked_at IS NULL RETURNING id`, [orgId, interviewId, now]));
    return rows.length > 0;
  }

  // --- the outside link ----------------------------------------------------------------------

  async outside(orgId: OrgId, interviewId: string): Promise<{ readonly since: string; readonly by: string } | null> {
    const rows = await this.#in(orgId, (tx) => tx.query<{ since: string | Date; by: string }>(`SELECT since, by FROM interview_calls_outside WHERE org_id = $1 AND interview_id = $2`, [orgId, interviewId]));
    return rows[0] === undefined ? null : { since: iso(rows[0].since), by: rows[0].by };
  }

  async setOutside(orgId: OrgId, interviewId: string, by: string | null, now: Date): Promise<void> {
    await this.#in(orgId, (tx) =>
      by === null
        ? tx.query(`DELETE FROM interview_calls_outside WHERE org_id = $1 AND interview_id = $2`, [orgId, interviewId])
        : tx.query(`INSERT INTO interview_calls_outside (org_id, interview_id, since, by) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING`, [orgId, interviewId, now, by]),
    );
  }
}
