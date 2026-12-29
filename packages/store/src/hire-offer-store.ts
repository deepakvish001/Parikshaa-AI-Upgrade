import type { OrgId } from "@parikshaa/core";
import { hireScoped, hireStaff } from "./candidate-store.js";
import { HireApplicationStore, type ApplicationStatus } from "./hire-application-store.js";
import type { RoundKind } from "./hire-store.js";
import { enqueue, type OutboxDraft } from "./outbox-store.js";
import { NO_SEAL, type RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Offers, and what follows one (docs/HIRE-V2.md §10 S13, P13, P17, B30–B33;
 * H4c, migration 0130): sent once at a time, answered once, over at the end of
 * its last day in India; then hired, and joined or not.
 */

export type OfferStatus = "sent" | "accepted" | "declined" | "withdrawn" | "expired";
export type DeclineReason = "ctc" | "another_offer" | "location" | "joining_date" | "personal" | "other";
export const DECLINE_REASONS: readonly DeclineReason[] = ["ctc", "another_offer", "location", "joining_date", "personal", "other"];

export interface OfferTerms {
  readonly title: string;
  readonly ctcLpa: number;
  readonly fixedLpa: number | null;
  readonly variableLpa: number | null;
  /** Dates as YYYY-MM-DD, in India. */
  readonly joiningDate: string | null;
  readonly location: string;
  readonly expiresOn: string;
  readonly note: string;
}

export interface HireOffer extends OfferTerms {
  readonly id: string;
  readonly applicationId: string;
  readonly status: OfferStatus;
  readonly declineReason: DeclineReason | null;
  readonly createdBy: string;
  readonly createdAt: string;
  readonly respondedAt: string | null;
}

/** The latest offer of an application, with who it is to and where the application stands. */
export interface OfferOf {
  readonly offer: HireOffer;
  readonly name: string;
  readonly ref: string;
  readonly jobId: string;
  readonly status: ApplicationStatus;
}

/** `final_check_needed`: the job has a final check, and nobody has said this is who sat the test (M2). */
export type SendOfferOutcome = "sent" | "not_found" | "not_active" | "not_in_offer_round" | "final_check_needed" | "standing";
export type AnswerOutcome = "answered" | "nothing" | "expired";
export type HiredOutcome = "done" | "not_found" | "not_accepted" | "not_hired" | "too_early";

/** What one job has for its team this morning (P13). */
export interface JobMorning {
  readonly jobId: string;
  readonly title: string;
  readonly people: readonly string[];
  readonly applied: number;
  readonly toDecide: number;
  readonly pastSla: number;
  readonly offersOut: number;
  readonly joiningDue: number;
}
/** What the panel a member of staff is on has for them. */
export interface PanelMorning {
  readonly userId: string;
  readonly today: number;
  readonly unscored: number;
}

interface OfferRow {
  id: string;
  application_id: string;
  title: string;
  ctc_lpa: string | number;
  fixed_lpa: string | number | null;
  variable_lpa: string | number | null;
  joining_date: string | null;
  location: string | null;
  expires_on: string;
  note: string | null;
  status: OfferStatus;
  decline_reason: DeclineReason | null;
  created_by: string;
  created_at: string | Date;
  responded_at: string | Date | null;
}

const COLUMNS = `o.id, o.application_id, o.title, o.ctc_lpa, o.fixed_lpa, o.variable_lpa, o.joining_date::text AS joining_date, o.location, o.expires_on::text AS expires_on,
  o.note, o.status, o.decline_reason, o.created_by, o.created_at, o.responded_at`;
/** The day it is in India at a moment. */
const DAY_IN_INDIA = (param: string) => `(${param}::timestamptz AT TIME ZONE 'Asia/Kolkata')::date`;
const iso = (d: string | Date) => new Date(d).toISOString();
const num = (v: string | number | null) => (v === null ? null : Number(v));

export class HireOfferStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, seal: RecordSeal = NO_SEAL, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#seal = seal;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  #offer(orgId: string, r: OfferRow): HireOffer {
    return {
      id: r.id,
      applicationId: r.application_id,
      title: r.title,
      ctcLpa: Number(r.ctc_lpa),
      fixedLpa: num(r.fixed_lpa),
      variableLpa: num(r.variable_lpa),
      joiningDate: r.joining_date,
      location: r.location ?? "",
      expiresOn: r.expires_on,
      note: this.#seal.open(r.note, HireApplicationStore.aad(orgId, r.application_id, `offer:${r.id}`)) ?? "",
      status: r.status,
      declineReason: r.decline_reason,
      createdBy: r.created_by,
      createdAt: iso(r.created_at),
      respondedAt: r.responded_at === null ? null : iso(r.responded_at),
    };
  }

  async #event(tx: SqlExecutor, orgId: OrgId, e: { readonly applicationId: string; readonly candidateId: string | null; readonly kind: string; readonly roundId: string | null; readonly by: string; readonly text?: string; readonly visible?: boolean }, at: Date) {
    const id = this.#newId();
    const detail = (e.text ?? "") === "" ? {} : { text: this.#seal.text(e.text!, HireApplicationStore.aad(orgId, e.applicationId, `event:${id}`)) };
    await tx.query(
      `INSERT INTO hire_events (org_id, id, application_id, candidate_id, at, kind, round_id, by, detail, candidate_visible) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [orgId, id, e.applicationId, e.candidateId, at, e.kind, e.roundId, e.by, JSON.stringify(detail), e.visible ?? true],
    );
  }

  /** The offer round's result follows the offer. `detail` is what the candidate's portal and mails read. */
  async #round(tx: SqlExecutor, orgId: OrgId, applicationId: string, status: string, detail: object, decided: { readonly by: string; readonly at: Date } | null) {
    await tx.query(
      `UPDATE hire_round_results x SET status = $3, detail = $4, decided_by = $5, decided_at = $6
         FROM hire_applications a WHERE x.org_id = $1 AND x.application_id = $2 AND a.org_id = x.org_id AND a.id = x.application_id AND x.round_id = a.round_id`,
      [orgId, applicationId, status, JSON.stringify(detail), decided?.by ?? null, decided?.at ?? null],
    );
  }

  /** Make an offer to someone standing in the offer round, with its mails, in one change. */
  async send(orgId: OrgId, applicationId: string, terms: OfferTerms, by: string, now: Date, outbox: (offerId: string) => readonly OutboxDraft[]): Promise<{ readonly outcome: SendOfferOutcome; readonly offerId?: string }> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ status: ApplicationStatus; candidate_id: string | null; round_id: string | null; kind: RoundKind | null; unchecked: boolean; standing: boolean }>(
        `SELECT a.status, a.candidate_id, a.round_id, r.kind,
                EXISTS (SELECT 1 FROM hire_rounds f WHERE f.org_id = a.org_id AND f.job_id = a.job_id AND f.kind = 'final_check')
                  AND NOT EXISTS (SELECT 1 FROM hire_round_results x JOIN hire_rounds f ON f.org_id = x.org_id AND f.id = x.round_id
                                   WHERE x.org_id = a.org_id AND x.application_id = a.id AND f.kind = 'final_check' AND x.detail ? 'samePerson') AS unchecked,
                EXISTS (SELECT 1 FROM hire_offers o WHERE o.org_id = a.org_id AND o.application_id = a.id AND o.status IN ('sent', 'accepted')) AS standing
           FROM hire_applications a LEFT JOIN hire_rounds r ON r.org_id = a.org_id AND r.id = a.round_id
          WHERE a.org_id = $1 AND a.id = $2 AND a.erased_at IS NULL FOR UPDATE OF a`,
        [orgId, applicationId],
      );
      const a = rows[0];
      if (a === undefined) return { outcome: "not_found" };
      if (a.status !== "active") return { outcome: "not_active" };
      if (a.kind !== "offer") return { outcome: "not_in_offer_round" };
      if (a.unchecked) return { outcome: "final_check_needed" };
      if (a.standing) return { outcome: "standing" };
      const id = this.#newId();
      await tx.query(
        `INSERT INTO hire_offers (org_id, id, application_id, candidate_id, title, ctc_lpa, fixed_lpa, variable_lpa, joining_date, location, expires_on, note, created_by, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`,
        [
          orgId, id, applicationId, a.candidate_id, terms.title, terms.ctcLpa, terms.fixedLpa, terms.variableLpa, terms.joiningDate, terms.location, terms.expiresOn,
          terms.note === "" ? null : this.#seal.text(terms.note, HireApplicationStore.aad(orgId, applicationId, `offer:${id}`)), by, now,
        ],
      );
      await this.#round(tx, orgId, applicationId, "invited", { offerId: id, expiresOn: terms.expiresOn }, null);
      await this.#event(tx, orgId, { applicationId, candidateId: a.candidate_id, kind: "offer_sent", roundId: a.round_id, by }, now);
      await enqueue(tx, orgId, outbox(id), this.#newId);
      return { outcome: "sent", offerId: id };
    });
  }

  /** The name an application is under; null when there is no such application. */
  async nameOf(orgId: OrgId, applicationId: string): Promise<string | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => (await tx.query<{ name: string }>(`SELECT name FROM hire_applications WHERE org_id = $1 AND id = $2`, [orgId, applicationId]))[0]?.name ?? null);
  }

  /** An application's latest offer; with `candidateId`, only if it is theirs. */
  async latest(orgId: OrgId, applicationId: string, candidateId: string | null = null): Promise<OfferOf | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<OfferRow & { name: string; ref: string; job_id: string; application_status: ApplicationStatus }>(
        `SELECT ${COLUMNS}, a.name, a.ref, a.job_id, a.status AS application_status FROM hire_offers o JOIN hire_applications a ON a.org_id = o.org_id AND a.id = o.application_id
          WHERE o.org_id = $1 AND o.application_id = $2 AND ($3::text IS NULL OR (a.candidate_id = $3 AND a.erased_at IS NULL)) ORDER BY o.status IN ('sent', 'accepted') DESC, o.created_at DESC, o.id LIMIT 1`,
        [orgId, applicationId, candidateId],
      );
      const r = rows[0];
      return r === undefined ? null : { offer: this.#offer(orgId, r), name: r.name, ref: r.ref, jobId: r.job_id, status: r.application_status };
    });
  }

  /** The candidate's answer, once. */
  async answer(orgId: OrgId, candidateId: string, applicationId: string, offerId: string, answer: { readonly accept: true } | { readonly accept: false; readonly reason: DeclineReason }, now: Date, outbox: readonly OutboxDraft[]): Promise<AnswerOutcome> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ round_id: string | null; joining_date: string | null; expires_on: string; over: boolean }>(
        `SELECT a.round_id, o.joining_date::text AS joining_date, o.expires_on::text AS expires_on, o.expires_on < ${DAY_IN_INDIA("$5")} AS over
           FROM hire_offers o JOIN hire_applications a ON a.org_id = o.org_id AND a.id = o.application_id
          WHERE o.org_id = $1 AND o.application_id = $2 AND o.id = $4 AND o.status = 'sent' AND a.candidate_id = $3 AND a.status = 'active' AND a.erased_at IS NULL FOR UPDATE OF a, o`,
        [orgId, applicationId, candidateId, offerId, now],
      );
      const o = rows[0];
      if (o === undefined) return "nothing";
      if (o.over) return "expired";
      await tx.query(`UPDATE hire_offers SET status = $3, decline_reason = $4, responded_at = $5 WHERE org_id = $1 AND id = $2`, [orgId, offerId, answer.accept ? "accepted" : "declined", answer.accept ? null : answer.reason, now]);
      await this.#round(tx, orgId, applicationId, answer.accept ? "passed" : "done", { offerId, expiresOn: o.expires_on, joiningDate: o.joining_date, answer: answer.accept ? "accepted" : "declined" }, answer.accept ? { by: "candidate", at: now } : null);
      await this.#event(tx, orgId, { applicationId, candidateId, kind: answer.accept ? "offer_accepted" : "offer_declined", roundId: o.round_id, by: "candidate" }, now);
      await enqueue(tx, orgId, outbox, this.#newId);
      return "answered";
    });
  }

  /** Take back an offer nobody has answered. The round waits as before it. */
  async withdraw(orgId: OrgId, applicationId: string, by: string, now: Date, outbox: (offerId: string) => readonly OutboxDraft[]): Promise<boolean> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      await tx.query(`SELECT 1 FROM hire_applications WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, applicationId]);
      const rows = await tx.query<{ id: string; candidate_id: string | null }>(`UPDATE hire_offers SET status = 'withdrawn' WHERE org_id = $1 AND application_id = $2 AND status = 'sent' RETURNING id, candidate_id`, [orgId, applicationId]);
      const o = rows[0];
      if (o === undefined) return false;
      await this.#round(tx, orgId, applicationId, "pending", {}, null);
      await this.#event(tx, orgId, { applicationId, candidateId: o.candidate_id, kind: "offer_withdrawn", roundId: null, by }, now);
      await enqueue(tx, orgId, outbox(o.id), this.#newId);
      return true;
    });
  }

  /** Offers whose last day is over. Returns how many. */
  async expire(orgId: OrgId, now: Date): Promise<number> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ application_id: string; candidate_id: string | null; id: string; expires_on: string }>(
        `UPDATE hire_offers SET status = 'expired' WHERE org_id = $1 AND status = 'sent' AND expires_on < ${DAY_IN_INDIA("$2")} RETURNING application_id, candidate_id, id, expires_on::text AS expires_on`,
        [orgId, now],
      );
      for (const o of rows) {
        await this.#round(tx, orgId, o.application_id, "expired", { offerId: o.id, expiresOn: o.expires_on }, null);
        await this.#event(tx, orgId, { applicationId: o.application_id, candidateId: o.candidate_id, kind: "offer_expired", roundId: null, by: "system" }, now);
      }
      return rows.length;
    });
  }

  /** After an accepted offer: the company marks them hired; then, from the joining date on, joined or not. */
  async mark(orgId: OrgId, applicationId: string, to: "hired" | "joined" | "did_not_join", by: string, now: Date, text = ""): Promise<HiredOutcome> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ status: ApplicationStatus; candidate_id: string | null; round_id: string | null; accepted: boolean; early: boolean }>(
        `SELECT a.status, a.candidate_id, a.round_id, o.id IS NOT NULL AS accepted, coalesce(o.joining_date > ${DAY_IN_INDIA("$3")}, false) AS early
           FROM hire_applications a LEFT JOIN hire_offers o ON o.org_id = a.org_id AND o.application_id = a.id AND o.status = 'accepted'
          WHERE a.org_id = $1 AND a.id = $2 AND (a.erased_at IS NULL OR a.ref NOT LIKE 'erased:%') FOR UPDATE OF a`,
        [orgId, applicationId, now],
      );
      const a = rows[0];
      if (a === undefined) return "not_found";
      if (!a.accepted) return "not_accepted";
      if (a.status !== (to === "hired" ? "active" : "hired")) return to === "hired" ? "not_accepted" : "not_hired";
      // Someone who says early that they will not come has not come: only joining waits for its day.
      if (to === "joined" && a.early) return "too_early";
      await tx.query(`UPDATE hire_applications SET status = $3, decided_at = $4, updated_at = $4 WHERE org_id = $1 AND id = $2`, [orgId, applicationId, to, now]);
      await this.#event(tx, orgId, { applicationId, candidateId: a.candidate_id, kind: to, roundId: a.round_id, by, text }, now);
      return "done";
    });
  }

  /** The candidate, before they join: still coming, or something to talk about (P17). False if they have accepted nothing, or have joined or not since. */
  async joining(orgId: OrgId, candidateId: string, applicationId: string, coming: boolean, text: string, now: Date, outbox: readonly OutboxDraft[]): Promise<boolean> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ round_id: string | null }>(
        `SELECT a.round_id FROM hire_applications a JOIN hire_offers o ON o.org_id = a.org_id AND o.application_id = a.id AND o.status = 'accepted'
          WHERE a.org_id = $1 AND a.id = $2 AND a.candidate_id = $3 AND a.status IN ('active', 'hired') AND a.erased_at IS NULL FOR UPDATE OF a`,
        [orgId, applicationId, candidateId],
      );
      if (rows[0] === undefined) return false;
      await this.#event(tx, orgId, { applicationId, candidateId, kind: coming ? "joining_confirmed" : "joining_question", roundId: rows[0].round_id, by: "candidate", text }, now);
      await enqueue(tx, orgId, outbox, this.#newId);
      return true;
    });
  }

  /** How many of the job's openings are taken: hired, and not gone since. */
  async filled(orgId: OrgId, jobId: string): Promise<number> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM hire_applications WHERE org_id = $1 AND job_id = $2 AND status IN ('hired', 'joined')`, [orgId, jobId]);
      return rows[0]!.n;
    });
  }

  /** The job's applications still going, but for those with an offer standing: whom "close and tell the rest" tells. */
  async rest(orgId: OrgId, jobId: string): Promise<{ readonly ids: readonly string[]; readonly offered: number }> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string; offered: boolean }>(
        `SELECT a.id, EXISTS (SELECT 1 FROM hire_offers o WHERE o.org_id = a.org_id AND o.application_id = a.id AND o.status IN ('sent', 'accepted')) AS offered
           FROM hire_applications a WHERE a.org_id = $1 AND a.job_id = $2 AND a.status = 'active' AND a.erased_at IS NULL ORDER BY a.created_at, a.id`,
        [orgId, jobId],
      );
      return { ids: rows.filter((r) => !r.offered).map((r) => r.id), offered: rows.filter((r) => r.offered).length };
    });
  }

  // --- the morning mail (P13) ---------------------------------------------------------------

  /** What each job, and each panel, has waiting now. Jobs and people with nothing are left out. */
  async morning(orgId: OrgId, now: Date): Promise<{ readonly jobs: readonly JobMorning[]; readonly panels: readonly PanelMorning[] }> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const jobs = await tx.query<{ id: string; title: string; managers: string[]; created_by: string | null; applied: number; to_decide: number; past_sla: number; offers_out: number; joining_due: number }>(
        `SELECT j.id, j.title, j.managers, j.created_by,
                count(*) FILTER (WHERE a.status = 'active' AND a.created_at > $2::timestamptz - interval '1 day')::int AS applied,
                count(*) FILTER (WHERE a.status = 'active' AND x.status IN ('done', 'expired', 'abandoned'))::int AS to_decide,
                count(*) FILTER (WHERE a.status = 'active' AND a.round_since < $2::timestamptz - make_interval(days => j.review_sla_days))::int AS past_sla,
                count(*) FILTER (WHERE o.status = 'sent')::int AS offers_out,
                count(*) FILTER (WHERE o.status = 'accepted' AND a.status IN ('active', 'hired') AND o.joining_date <= ${DAY_IN_INDIA("$2")})::int AS joining_due
           FROM hire_jobs j JOIN hire_applications a ON a.org_id = j.org_id AND a.job_id = j.id
           LEFT JOIN hire_round_results x ON x.org_id = a.org_id AND x.application_id = a.id AND x.round_id = a.round_id
           LEFT JOIN hire_offers o ON o.org_id = a.org_id AND o.application_id = a.id AND o.status IN ('sent', 'accepted')
          WHERE j.org_id = $1 AND a.status IN ('active', 'hired')
          GROUP BY j.id, j.title, j.managers, j.created_by, j.created_at ORDER BY j.created_at`,
        [orgId, now],
      );
      const panels = await tx.query<{ user_id: string; today: number; unscored: number }>(
        `SELECT p.user_id, count(*) FILTER (WHERE ${DAY_IN_INDIA("i.scheduled_at")} = ${DAY_IN_INDIA("$2")})::int AS today,
                count(*) FILTER (WHERE i.scheduled_at + make_interval(mins => i.minutes) < $2::timestamptz - interval '4 hours'
                                   AND NOT EXISTS (SELECT 1 FROM interview_scores s WHERE s.org_id = i.org_id AND s.interview_id = i.id AND s.user_id = p.user_id))::int AS unscored
           FROM interviews i CROSS JOIN LATERAL unnest(i.panel) AS p(user_id)
          WHERE i.org_id = $1 AND i.status = 'scheduled' AND i.hire_application IS NOT NULL GROUP BY p.user_id`,
        [orgId, now],
      );
      return {
        jobs: jobs
          .map((j) => ({
            jobId: j.id,
            title: j.title,
            people: [...new Set([...(j.managers ?? []), ...(j.created_by === null ? [] : [j.created_by])])],
            applied: j.applied,
            toDecide: j.to_decide,
            pastSla: j.past_sla,
            offersOut: j.offers_out,
            joiningDue: j.joining_due,
          }))
          .filter((j) => j.applied + j.toDecide + j.pastSla + j.offersOut + j.joiningDue > 0),
        panels: panels.map((p) => ({ userId: p.user_id, today: p.today, unscored: p.unscored })).filter((p) => p.today + p.unscored > 0),
      };
    });
  }

  /** Who of the staff wants the morning mail. */
  async wantsMorning(orgId: OrgId): Promise<ReadonlySet<string>> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => new Set((await tx.query<{ id: string }>(`SELECT id FROM staff_users WHERE org_id = $1 AND hire_digest AND disabled_at IS NULL`, [orgId])).map((r) => r.id)));
  }

  async setMorning(orgId: OrgId, userId: string, on: boolean): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) => tx.query(`UPDATE staff_users SET hire_digest = $3 WHERE org_id = $1 AND id = $2`, [orgId, userId, on]));
  }

  /** Put mails for the staff in the outbox; one queued already is left as it is. */
  async queue(orgId: OrgId, drafts: readonly OutboxDraft[]): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) => enqueue(tx, orgId, drafts, this.#newId));
  }
}
