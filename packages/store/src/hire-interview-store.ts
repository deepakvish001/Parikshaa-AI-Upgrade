import type { OrgId } from "@parikshaa/core";
import { hireScoped, hireStaff } from "./candidate-store.js";
import { HireApplicationStore, type ApplicationStatus, type RoundResultStatus } from "./hire-application-store.js";
import type { RoundKind } from "./hire-store.js";
import { enqueue, type OutboxDraft } from "./outbox-store.js";
import { NO_SEAL, type RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * A job's interview rounds (docs/HIRE-V2.md §5, §10 P10, B25–B28, M2; H4b,
 * migration 0129): which AI interview, or which interview with people, an
 * application's round stands on, the times it was offered, and what came of
 * it. The interviews themselves are records like any other; this only ties
 * them to the application.
 */

/** The rounds that are held with people. */
export const LIVE_ROUNDS: readonly RoundKind[] = ["interview", "final_check"];

/** Times the company offers, one of which the candidate chooses (P10). */
export interface SlotOffer {
  readonly slots: readonly string[];
  readonly minutes: number;
  readonly panel: readonly string[];
  readonly meetingUrl: string | null;
  readonly problem: string;
  readonly language: string;
  readonly by: { readonly id: string; readonly name: string };
  readonly at: string;
}

/** What a round's result says of an interview with people while it is being arranged and held. */
export interface LiveDetail {
  readonly offer?: SlotOffer | undefined;
  /** When the candidate asked for another time, until they get one. Their words are the event's. */
  readonly askedAt?: string | undefined;
  readonly scheduledAt?: string | undefined;
  readonly minutes?: number | undefined;
}

/** An application as arranging an interview needs it. */
export interface Interviewee {
  readonly id: string;
  readonly jobId: string;
  readonly status: ApplicationStatus;
  readonly ref: string;
  readonly name: string;
  readonly email: string;
  readonly resumeText: string | null;
  /** Asked that no AI read what they send (S8). */
  readonly aiOptOut: boolean;
  readonly round: { readonly id: string; readonly kind: RoundKind; readonly title: string; readonly config: Readonly<Record<string, unknown>> } | null;
  readonly result: {
    readonly status: RoundResultStatus;
    readonly detail: Readonly<Record<string, unknown>>;
    readonly aiInterviewId: string | null;
    readonly interviewId: string | null;
  } | null;
}

/** Where a round now stands, with its event and the mails that tell of it. */
export interface Standing {
  readonly applicationId: string;
  readonly roundId: string;
  readonly status: Extract<RoundResultStatus, "pending" | "invited">;
  readonly aiInterviewId?: string | null | undefined;
  readonly interviewId?: string | null | undefined;
  readonly detail: Readonly<Record<string, unknown>>;
  readonly event: string;
  readonly by: string;
  readonly outbox: readonly OutboxDraft[];
}

/** What came of an interview, for the round that stands on it. `detail` replaces what it said while it was arranged only key by key. */
export interface InterviewOutcome {
  readonly status: Extract<RoundResultStatus, "pending" | "in_progress" | "done" | "abandoned">;
  readonly score: number | null;
  readonly detail: Readonly<Record<string, unknown>>;
  readonly event: string | null;
  readonly by: string;
  /** Someone on the panel said this is not the person who sat the test (M2): a person must look before they go on. */
  readonly notSamePerson?: boolean | undefined;
  /** What tells the candidate, queued when the round changes. */
  readonly outbox?: ((applicationId: string, roundId: string) => readonly OutboxDraft[]) | undefined;
}

const json = <T>(value: T | string): T => (typeof value === "string" ? (JSON.parse(value) as T) : value);
const DECIDED: readonly RoundResultStatus[] = ["passed", "failed", "skipped"];

export class HireInterviewStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, seal: RecordSeal = NO_SEAL, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#seal = seal;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /** Applications of a job, or one of a candidate's own, with the round each stands in and its result there. */
  async interviewees(orgId: OrgId, of: { readonly jobId?: string; readonly candidateId?: string }, ids: readonly string[]): Promise<ReadonlyMap<string, Interviewee>> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{
        id: string;
        job_id: string;
        status: ApplicationStatus;
        ref: string;
        name: string;
        email: string;
        resume_text: string | null;
        ai_opt_out: boolean;
        round_id: string | null;
        kind: RoundKind | null;
        title: string | null;
        config: Record<string, unknown> | string | null;
        result: RoundResultStatus | null;
        detail: Record<string, unknown> | string | null;
        ai_interview_id: string | null;
        interview_id: string | null;
      }>(
        `SELECT a.id, a.job_id, a.status, a.ref, a.name, a.email, a.resume_text, a.ai_opt_out, r.id AS round_id, r.kind, r.title, r.config,
                x.status AS result, x.detail, x.ai_interview_id, x.interview_id
           FROM hire_applications a
           LEFT JOIN hire_rounds r ON r.org_id = a.org_id AND r.id = a.round_id
           LEFT JOIN hire_round_results x ON x.org_id = a.org_id AND x.application_id = a.id AND x.round_id = a.round_id
          WHERE a.org_id = $1 AND a.id = ANY($2) AND a.erased_at IS NULL
            AND ($3::text IS NULL OR a.job_id = $3) AND ($4::text IS NULL OR a.candidate_id = $4)`,
        [orgId, [...ids], of.jobId ?? null, of.candidateId ?? null],
      );
      const aad = (id: string, field: string) => HireApplicationStore.aad(orgId, id, field);
      return new Map(
        rows.map((r) => [
          r.id,
          {
            id: r.id,
            jobId: r.job_id,
            status: r.status,
            ref: r.ref,
            name: r.name,
            email: this.#seal.open(r.email, aad(r.id, "email")),
            resumeText: this.#seal.open(r.resume_text, aad(r.id, "resume_text")),
            aiOptOut: r.ai_opt_out,
            round: r.round_id === null ? null : { id: r.round_id, kind: r.kind!, title: r.title!, config: json(r.config ?? {}) },
            result: r.result === null ? null : { status: r.result, detail: json(r.detail ?? {}), aiInterviewId: r.ai_interview_id, interviewId: r.interview_id },
          },
        ]),
      );
    });
  }

  /**
   * Stand a round on what has been arranged. False, with nothing written, if
   * the application has moved on, or a person has decided the round, since.
   */
  async stand(orgId: OrgId, s: Standing, now: Date): Promise<boolean> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ candidate_id: string | null }>(
        `SELECT candidate_id FROM hire_applications WHERE org_id = $1 AND id = $2 AND round_id = $3 AND status = 'active' AND erased_at IS NULL FOR UPDATE`,
        [orgId, s.applicationId, s.roundId],
      );
      if (rows[0] === undefined) return false;
      const put = await tx.query(
        `INSERT INTO hire_round_results AS x (org_id, application_id, round_id, status, ai_interview_id, interview_id, invited_at, detail)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (org_id, application_id, round_id) DO UPDATE
            SET status = $4, score = NULL, completed_at = NULL, ai_interview_id = $5, interview_id = $6, invited_at = $7, detail = $8
          WHERE x.status NOT IN ('passed', 'failed', 'skipped')
         RETURNING application_id`,
        [orgId, s.applicationId, s.roundId, s.status, s.aiInterviewId ?? null, s.interviewId ?? null, now, JSON.stringify(s.detail)],
      );
      if (put.length === 0) return false;
      await this.#event(tx, orgId, { applicationId: s.applicationId, candidateId: rows[0].candidate_id, kind: s.event, roundId: s.roundId, by: s.by }, now);
      await enqueue(tx, orgId, s.outbox, this.#newId);
      return true;
    });
  }

  async #event(tx: SqlExecutor, orgId: OrgId, e: { readonly applicationId: string; readonly candidateId: string | null; readonly kind: string; readonly roundId: string; readonly by: string; readonly text?: string }, at: Date): Promise<void> {
    const id = this.#newId();
    const detail = e.text === undefined ? {} : { text: this.#seal.text(e.text, HireApplicationStore.aad(orgId, e.applicationId, `event:${id}`)) };
    await tx.query(
      `INSERT INTO hire_events (org_id, id, application_id, candidate_id, at, kind, round_id, by, detail, candidate_visible)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, true)`,
      [orgId, id, e.applicationId, e.candidateId, at, e.kind, e.roundId, e.by, JSON.stringify(detail)],
    );
  }

  /** The candidate's current round, its result locked, if they may still act on an offer there. */
  async #own(tx: SqlExecutor, orgId: OrgId, candidateId: string, applicationId: string): Promise<{ readonly roundId: string; readonly interviewId: string | null; readonly detail: LiveDetail } | null> {
    const rows = await tx.query<{ round_id: string; interview_id: string | null; detail: LiveDetail | string }>(
      `SELECT x.round_id, x.interview_id, x.detail FROM hire_applications a
         JOIN hire_round_results x ON x.org_id = a.org_id AND x.application_id = a.id AND x.round_id = a.round_id
         JOIN hire_rounds r ON r.org_id = x.org_id AND r.id = x.round_id
        WHERE a.org_id = $1 AND a.id = $2 AND a.candidate_id = $3 AND a.status = 'active' AND a.erased_at IS NULL
          AND x.status = 'invited' AND r.kind = ANY($4) FOR UPDATE OF x`,
      [orgId, applicationId, candidateId, [...LIVE_ROUNDS]],
    );
    return rows[0] === undefined ? null : { roundId: rows[0].round_id, interviewId: rows[0].interview_id, detail: json(rows[0].detail) };
  }

  /** Take the offer that has this time in it, so that it is booked once. Null if there is none, or it has been taken. */
  async takeOffer(orgId: OrgId, candidateId: string, applicationId: string, slot: string): Promise<{ readonly roundId: string; readonly offer: SlotOffer; readonly interviewId: string | null } | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const own = await this.#own(tx, orgId, candidateId, applicationId);
      if (own?.detail.offer === undefined || !own.detail.offer.slots.includes(slot)) return null;
      await tx.query(`UPDATE hire_round_results SET detail = detail - 'offer' WHERE org_id = $1 AND application_id = $2 AND round_id = $3`, [orgId, applicationId, own.roundId]);
      return { roundId: own.roundId, offer: own.detail.offer, interviewId: own.interviewId };
    });
  }

  /** The booking did not go through: the offer stands again. */
  async returnOffer(orgId: OrgId, applicationId: string, roundId: string, offer: SlotOffer): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query(
        `UPDATE hire_round_results SET detail = detail || jsonb_build_object('offer', $4::jsonb)
          WHERE org_id = $1 AND application_id = $2 AND round_id = $3 AND status = 'invited' AND NOT detail ? 'offer'`,
        [orgId, applicationId, roundId, JSON.stringify(offer)],
      ),
    );
  }

  /** The candidate can come at none of the times, or no longer at the one they have. Asked again, it changes nothing until the company answers. */
  async ask(orgId: OrgId, candidateId: string, applicationId: string, text: string, now: Date): Promise<"asked" | "already_asked" | "nothing"> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const own = await this.#own(tx, orgId, candidateId, applicationId);
      if (own === null) return "nothing";
      if (own.detail.askedAt !== undefined) return "already_asked";
      await tx.query(`UPDATE hire_round_results SET detail = detail || jsonb_build_object('askedAt', $4::text) WHERE org_id = $1 AND application_id = $2 AND round_id = $3`, [
        orgId,
        applicationId,
        own.roundId,
        now.toISOString(),
      ]);
      await this.#event(tx, orgId, { applicationId, candidateId, kind: "interview_asked", roundId: own.roundId, by: "candidate", ...(text === "" ? {} : { text }) }, now);
      return "asked";
    });
  }

  /**
   * Bring the round that stands on an interview up to date with it. A round a
   * person has decided keeps the decision and takes the marks; told twice, it
   * changes nothing the second time. Returns the application, if there is one.
   */
  async settle(orgId: OrgId, on: { readonly aiInterviewId: string } | { readonly interviewId: string }, o: InterviewOutcome, now: Date): Promise<string | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const [column, id] = "aiInterviewId" in on ? ["ai_interview_id", on.aiInterviewId] : ["interview_id", on.interviewId];
      const rows = await tx.query<{ application_id: string; round_id: string; status: RoundResultStatus; candidate_id: string | null }>(
        `SELECT x.application_id, x.round_id, x.status, a.candidate_id FROM hire_round_results x
           JOIN hire_applications a ON a.org_id = x.org_id AND a.id = x.application_id
          WHERE x.org_id = $1 AND x.${column} = $2 AND a.erased_at IS NULL FOR UPDATE OF x`,
        [orgId, id],
      );
      const r = rows[0];
      if (r === undefined) return null;
      const decided = DECIDED.includes(r.status);
      const changed = r.status !== o.status;
      const ended = o.status === "done" || o.status === "abandoned";
      if (o.status === "pending") {
        // Called off: the round is as it was before anything was arranged.
        if (r.status !== "invited" && r.status !== "in_progress") return r.application_id;
        await tx.query(
          `UPDATE hire_round_results SET status = 'pending', score = NULL, completed_at = NULL, ai_interview_id = NULL, interview_id = NULL, invited_at = NULL, detail = '{}'
            WHERE org_id = $1 AND application_id = $2 AND round_id = $3`,
          [orgId, r.application_id, r.round_id],
        );
      } else {
        await tx.query(
          `UPDATE hire_round_results
              SET status = $4, score = $5, completed_at = CASE WHEN $6 THEN coalesce(completed_at, $7) ELSE completed_at END, detail = (detail - 'offer' - 'askedAt') || $8::jsonb
            WHERE org_id = $1 AND application_id = $2 AND round_id = $3`,
          [orgId, r.application_id, r.round_id, decided ? r.status : o.status, o.score, ended, now, JSON.stringify(o.detail)],
        );
      }
      if (changed && !decided && o.event !== null) await this.#event(tx, orgId, { applicationId: r.application_id, candidateId: r.candidate_id, kind: o.event, roundId: r.round_id, by: o.by }, now);
      if (changed && !decided && o.outbox !== undefined) await enqueue(tx, orgId, o.outbox(r.application_id, r.round_id), this.#newId);
      if (o.notSamePerson === true) {
        await tx.query(
          `INSERT INTO hire_integrity AS i (org_id, application_id, computed_at, level, reasons) VALUES ($1, $2, $3, 'high', $4)
           ON CONFLICT (org_id, application_id) DO UPDATE SET level = 'high', computed_at = $3, reasons = i.reasons || $4::jsonb, verdict = NULL, reviewed_by = NULL, reviewed_at = NULL
            WHERE NOT i.reasons @> '[{"code": "not_same_person"}]'`,
          [orgId, r.application_id, now, JSON.stringify([{ code: "not_same_person", severity: "high", source: "person", detail: "An interviewer said this is not the person who sat the test" }])],
        );
      }
      return r.application_id;
    });
  }

  /** The interview is at another time now (P10). Told of the same time twice, it changes nothing. */
  async moved(orgId: OrgId, interviewId: string, to: { readonly scheduledAt: string; readonly minutes: number }, by: string, outbox: (applicationId: string, roundId: string) => readonly OutboxDraft[], now: Date): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ application_id: string; round_id: string; candidate_id: string | null }>(
        `UPDATE hire_round_results x SET detail = (x.detail - 'offer' - 'askedAt') || $3::jsonb FROM hire_applications a
          WHERE x.org_id = $1 AND x.interview_id = $2 AND x.status = 'invited' AND a.org_id = x.org_id AND a.id = x.application_id AND a.erased_at IS NULL AND NOT x.detail @> $3::jsonb
          RETURNING x.application_id, x.round_id, a.candidate_id`,
        [orgId, interviewId, JSON.stringify(to)],
      );
      for (const r of rows) {
        await this.#event(tx, orgId, { applicationId: r.application_id, candidateId: r.candidate_id, kind: "interview_moved", roundId: r.round_id, by }, now);
        await enqueue(tx, orgId, outbox(r.application_id, r.round_id), this.#newId);
      }
    });
  }

  // --- the timer --------------------------------------------------------------------------

  /** AI interviews nobody began before they closed: their rounds are over, and the interviews to be called off. */
  async expireAi(orgId: OrgId, now: Date): Promise<readonly string[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) =>
      (
        await tx.query<{ id: string }>(
          `UPDATE hire_round_results x SET status = 'expired' FROM ai_interviews i
            WHERE x.org_id = $1 AND x.status = 'invited' AND i.org_id = x.org_id AND i.id = x.ai_interview_id AND i.status = 'invited'
              AND (x.detail ->> 'closesAt')::timestamptz <= $2
            RETURNING x.ai_interview_id AS id`,
          [orgId, now],
        )
      ).map((r) => r.id),
    );
  }

  /** Give unopened AI interviews until `closesAt`. One that has closed already is sent afresh instead. */
  async extendAi(orgId: OrgId, roundId: string, ids: readonly string[], closesAt: Date, now: Date, messages: (applicationId: string) => readonly OutboxDraft[]): Promise<readonly string[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ application_id: string }>(
        `UPDATE hire_round_results x SET detail = x.detail || jsonb_build_object('closesAt', $4::text) FROM hire_applications a
          WHERE x.org_id = $1 AND x.round_id = $2 AND x.application_id = ANY($3) AND x.status = 'invited' AND x.ai_interview_id IS NOT NULL
            AND a.org_id = x.org_id AND a.id = x.application_id AND a.status = 'active' AND a.round_id = x.round_id
            AND (x.detail ->> 'closesAt')::timestamptz > $5 AND (x.detail ->> 'closesAt')::timestamptz < $6
          RETURNING x.application_id`,
        [orgId, roundId, [...ids], closesAt.toISOString(), now, closesAt],
      );
      for (const r of rows) await enqueue(tx, orgId, messages(r.application_id), this.#newId);
      return rows.map((r) => r.application_id);
    });
  }

  /** Interviews that are over, or have begun, whose rounds have not heard of it: the telling failed. */
  async unheard(orgId: OrgId): Promise<{ readonly ai: readonly string[]; readonly live: readonly string[] }> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => ({
      ai: (
        await tx.query<{ id: string }>(
          `SELECT i.id FROM hire_round_results x JOIN ai_interviews i ON i.org_id = x.org_id AND i.id = x.ai_interview_id
            WHERE x.org_id = $1 AND x.status IN ('invited', 'in_progress') AND (i.status IN ('done', 'cancelled') OR (i.status = 'in_progress' AND x.status = 'invited')) LIMIT 100`,
          [orgId],
        )
      ).map((r) => r.id),
      live: (
        await tx.query<{ id: string }>(
          `SELECT i.id FROM hire_round_results x JOIN interviews i ON i.org_id = x.org_id AND i.id = x.interview_id
            WHERE x.org_id = $1 AND x.status = 'invited' AND (i.status <> 'scheduled' OR (x.detail ->> 'scheduledAt')::timestamptz <> i.scheduled_at) LIMIT 100`,
          [orgId],
        )
      ).map((r) => r.id),
    }));
  }

  /**
   * Interviews still to be held whose application no longer waits for them:
   * it ended, or stands in another round, or its round stands on another
   * interview. A company's rejection counts only once the candidate has been
   * told, `delayMs` after it, or when the interview would come before that. One
   * made in the last minutes may not have been written on its round yet.
   */
  async stray(orgId: OrgId, now: Date, delayMs: number): Promise<{ readonly ai: readonly string[]; readonly live: readonly string[] }> {
    const left = (at: string, column: string) =>
      `a.erased_at IS NULL AND (a.status NOT IN ('active', 'rejected')
         OR (a.status = 'rejected' AND (a.decided_at + $3 * interval '1 millisecond' <= $2 OR ${at} < a.decided_at + $3 * interval '1 millisecond'))
         OR (a.status = 'active' AND NOT EXISTS (SELECT 1 FROM hire_round_results x WHERE x.org_id = i.org_id AND x.application_id = a.id AND x.round_id = a.round_id AND x.${column} = i.id)))`;
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => ({
      ai: (
        await tx.query<{ id: string }>(
          `SELECT i.id FROM ai_interviews i JOIN hire_applications a ON a.org_id = i.org_id AND a.id = i.hire_application
            WHERE i.org_id = $1 AND i.status = 'invited' AND i.created_at < $2::timestamptz - interval '5 minutes' AND ${left("'infinity'::timestamptz", "ai_interview_id")} LIMIT 100`,
          [orgId, now, delayMs],
        )
      ).map((r) => r.id),
      live: (
        await tx.query<{ id: string }>(
          `SELECT i.id FROM interviews i JOIN hire_applications a ON a.org_id = i.org_id AND a.id = i.hire_application
            WHERE i.org_id = $1 AND i.status = 'scheduled' AND i.created_at < $2::timestamptz - interval '5 minutes' AND ${left("i.scheduled_at", "interview_id")} LIMIT 100`,
          [orgId, now, delayMs],
        )
      ).map((r) => r.id),
    }));
  }
}
