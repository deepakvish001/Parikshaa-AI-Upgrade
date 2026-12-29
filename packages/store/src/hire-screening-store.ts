import type { OrgId } from "@parikshaa/core";
import { hireScoped, hireStaff } from "./candidate-store.js";
import { HireApplicationStore } from "./hire-application-store.js";
import type { ScreenRecommendation } from "./hire-pipeline-store.js";
import type { OutboxDraft } from "./outbox-store.js";
import { NO_SEAL, type RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The AI's reading of applications (docs/HIRE-V2.md §4, §10 S14–S16, F8; H3):
 * the latest one of each, its quotes and summary sealed as the resume they
 * come from is. A reading never moves an application: it is kept beside it,
 * and its score shows in the screening round for a person to act on.
 */

/** Skill by skill, what the resume shows. `quotes` are the resume's own words, checked against it. */
export interface ScreenedSkill {
  readonly skill: string;
  readonly must: boolean;
  readonly level: "strong" | "some" | "none";
  readonly quotes: readonly string[];
  /** The model claimed the skill and none of its quotes were in the resume: counted as none. */
  readonly unverified: boolean;
}

export interface ScreeningResult {
  readonly skills: readonly ScreenedSkill[];
  readonly experienceYears: number | null;
  readonly experienceFit: "below" | "within" | "above" | "unknown";
  readonly answered: { readonly given: number; readonly asked: number };
  readonly flags: readonly { readonly kind: "inconsistency" | "vague" | "other"; readonly detail: string }[];
  /** Patterns found in the text by rule, not by the model: for a person to look at (S14, S16). */
  readonly signs: readonly { readonly code: "resume_injection" | "keyword_stuffing"; readonly detail: string }[];
  readonly summary: string;
}

/** `reason` when not done: why, as a code (`spend_cap`, `no_resume`, `refused`, `model_error`). */
export interface Screening {
  readonly at: string;
  readonly model: string | null;
  readonly status: "done" | "failed" | "skipped";
  readonly reason: string | null;
  readonly score: number | null;
  readonly recommendation: ScreenRecommendation | null;
  readonly result: ScreeningResult | null;
}

/** What the outbox item that asks for a reading is called: the mail worker leaves it to the screening loop (F8). */
export const SCREEN_PURPOSE = "hire_screen";

/** Ask for a reading. `by`: the member of staff who asked, or null when the job screens by itself. */
export const screenDraft = (id: string, applicationId: string, by: string | null, now: Date): OutboxDraft => ({
  kind: "hire",
  purpose: SCREEN_PURPOSE,
  id,
  subject: { applicationId, by },
  sendAfter: now,
});

const iso = (d: string | Date) => new Date(d).toISOString();

export class HireScreeningStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, seal: RecordSeal = NO_SEAL, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#seal = seal;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  #aad(orgId: string, applicationId: string): string {
    return HireApplicationStore.aad(orgId, applicationId, "screening");
  }

  /**
   * Queue readings of a job's active applications. Left out: those not
   * active or not in the job, those whose candidate asked for no AI, and
   * those already waiting for one.
   */
  async queue(orgId: OrgId, jobId: string, ids: readonly string[], by: string, now: Date): Promise<{ readonly queued: readonly string[]; readonly refused: readonly { readonly id: string; readonly reason: "not_found" | "not_active" | "ai_opt_out" | "waiting" }[] }> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string; status: string; ai_opt_out: boolean }>(
        `SELECT id, status, ai_opt_out FROM hire_applications WHERE org_id = $1 AND job_id = $2 AND id = ANY($3) AND erased_at IS NULL ORDER BY id FOR UPDATE`,
        [orgId, jobId, [...ids]],
      );
      // The outbox has no organisation scope for staff to read by: named here as every query is.
      const waiting = new Set(
        (
          await tx.query<{ id: string }>(
            `SELECT subject ->> 'applicationId' AS id FROM outbox WHERE org_id = $1 AND kind = 'hire' AND purpose = $2 AND status IN ('pending', 'sending')`,
            [orgId, SCREEN_PURPOSE],
          )
        ).map((r) => r.id),
      );
      const queued: string[] = [];
      const refused: { id: string; reason: "not_found" | "not_active" | "ai_opt_out" | "waiting" }[] = [];
      for (const id of ids) {
        const a = rows.find((r) => r.id === id);
        const reason = a === undefined ? "not_found" : a.status !== "active" ? "not_active" : a.ai_opt_out ? "ai_opt_out" : waiting.has(id) ? "waiting" : null;
        if (reason !== null) {
          refused.push({ id, reason });
          continue;
        }
        const d = screenDraft(`hire:${id}:screen:${this.#newId()}`, id, by, now);
        await tx.query(`INSERT INTO outbox (id, org_id, kind, subject, purpose, send_after) VALUES ($1, $2, $3, $4, $5, $6)`, [d.id, orgId, d.kind, JSON.stringify(d.subject), d.purpose, now.toISOString()]);
        queued.push(id);
      }
      return { queued, refused };
    });
  }

  /** Readings a job has had since a moment, for its daily limit (S17). */
  async countSince(orgId: OrgId, jobId: string, since: Date): Promise<number> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ n: number }>(
        `SELECT count(*)::int AS n FROM hire_screenings s JOIN hire_applications a ON a.org_id = s.org_id AND a.id = s.application_id
          WHERE s.org_id = $1 AND a.job_id = $2 AND s.status = 'done' AND s.created_at > $3`,
        [orgId, jobId, since],
      );
      return rows[0]!.n;
    });
  }

  /** What the reading needs to know of the application before it reads anything: null if it is gone, erased or ended. */
  async subject(orgId: OrgId, applicationId: string): Promise<{ readonly jobId: string; readonly aiOptOut: boolean } | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ job_id: string; ai_opt_out: boolean }>(
        `SELECT job_id, ai_opt_out FROM hire_applications WHERE org_id = $1 AND id = $2 AND status = 'active' AND erased_at IS NULL`,
        [orgId, applicationId],
      );
      return rows[0] === undefined ? null : { jobId: rows[0].job_id, aiOptOut: rows[0].ai_opt_out };
    });
  }

  /**
   * Keep a reading in place of the one before, with its event. A finished one
   * puts its score in the screening round while the application waits there.
   * One that could not be made leaves an earlier finished one as it is. False
   * if the application has ended or gone since.
   */
  async save(orgId: OrgId, applicationId: string, s: Omit<Screening, "at">, by: string | null, now: Date): Promise<boolean> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ round_id: string | null; kind: string | null }>(
        `SELECT a.round_id, r.kind FROM hire_applications a LEFT JOIN hire_rounds r ON r.org_id = a.org_id AND r.id = a.round_id
          WHERE a.org_id = $1 AND a.id = $2 AND a.status = 'active' AND a.erased_at IS NULL FOR UPDATE OF a`,
        [orgId, applicationId],
      );
      const a = rows[0];
      if (a === undefined) return false;
      const result = s.result === null ? null : JSON.stringify({ sealed: this.#seal.text(JSON.stringify(s.result), this.#aad(orgId, applicationId)) });
      const written = await tx.query(
        `INSERT INTO hire_screenings (org_id, application_id, created_at, model, status, reason, score, recommendation, result)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (org_id, application_id) DO UPDATE
            SET created_at = $3, model = $4, status = $5, reason = $6, score = $7, recommendation = $8, result = $9
          WHERE $5 = 'done' OR hire_screenings.status <> 'done'
         RETURNING application_id`,
        [orgId, applicationId, now, s.model, s.status, s.reason, s.score, s.recommendation, result],
      );
      if (written.length === 0 || s.status !== "done") return true;
      await tx.query(
        `INSERT INTO hire_events (org_id, id, application_id, candidate_id, at, kind, round_id, by, detail, candidate_visible)
         SELECT org_id, $3, id, candidate_id, $4, 'screened', round_id, $5, $6, false FROM hire_applications WHERE org_id = $1 AND id = $2`,
        [orgId, applicationId, this.#newId(), now, by ?? "system", JSON.stringify({ score: s.score, recommendation: s.recommendation })],
      );
      if (a.kind === "screen") {
        await tx.query(
          `UPDATE hire_round_results SET status = 'done', score = $4, completed_at = $5
            WHERE org_id = $1 AND application_id = $2 AND round_id = $3 AND status IN ('pending', 'done')`,
          [orgId, applicationId, a.round_id, s.score, now],
        );
      }
      return true;
    });
  }

  /** The latest reading, opened. */
  async screening(orgId: OrgId, applicationId: string): Promise<Screening | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{
        created_at: string | Date;
        model: string | null;
        status: Screening["status"];
        reason: string | null;
        score: number | null;
        recommendation: ScreenRecommendation | null;
        result: { sealed: string } | string | null;
      }>(`SELECT created_at, model, status, reason, score, recommendation, result FROM hire_screenings WHERE org_id = $1 AND application_id = $2`, [orgId, applicationId]);
      const r = rows[0];
      if (r === undefined) return null;
      const kept = typeof r.result === "string" ? (JSON.parse(r.result) as { sealed: string }) : r.result;
      return {
        at: iso(r.created_at),
        model: r.model,
        status: r.status,
        reason: r.reason,
        score: r.score,
        recommendation: r.recommendation,
        result: kept === null ? null : (JSON.parse(this.#seal.open(kept.sealed, this.#aad(orgId, applicationId))) as ScreeningResult),
      };
    });
  }
}
