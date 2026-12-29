import type { OrgId } from "@parikshaa/core";
import type { BillingMode } from "./billing-store.js";
import { hireOperator, hireScoped, hireStaff } from "./candidate-store.js";
import { lifecycleSql } from "./ledger-store.js";
import type { CompanyPlace } from "./hire-place-store.js";
import { enqueue } from "./outbox-store.js";
import { NO_SEAL, type RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * What Parikshaa's operators see of Hire (docs/HIRE-V2.md §8, §10 F1, S11,
 * S18, B40–B42; H7, migration 0132): whether a company is real, reports about
 * its jobs, jobs held for their wording, and counts. An organisation's own
 * rows are read as its staff, one organisation at a time, as the operator's
 * pages always have (G1); no applicant's row is among them.
 */

export type JobReportReason = "asks_for_money" | "not_real" | "not_as_said" | "offensive" | "other";
export const JOB_REPORT_REASONS: readonly JobReportReason[] = ["asks_for_money", "not_real", "not_as_said", "offensive", "other"];

/** What Parikshaa looked at before it said a company is real (S18). */
export interface Verification {
  readonly website: string;
  /** The owner's address is on the website's own domain. */
  readonly workEmailMatches: boolean;
  /** GSTIN or CIN, found, under the company's name. */
  readonly registration: string;
  readonly linkedin: string | null;
  readonly spokeToOwner: boolean;
  readonly note: string;
}

export interface JobReports {
  readonly orgId: OrgId;
  readonly jobId: string;
  readonly people: number;
  readonly firstAt: string;
  readonly reports: readonly { readonly id: string; readonly reason: JobReportReason; readonly note: string; readonly at: string }[];
}

export interface JobFacts {
  readonly id: string;
  readonly title: string;
  readonly status: string;
  readonly publicCode: string | null;
  readonly description: string;
  readonly heldReason: string | null;
  readonly applicants: number;
}

export interface HireFacts {
  /** Jobs of any kind, drafts too. */
  readonly jobs: number;
  readonly openJobs: number;
  readonly heldJobs: number;
  readonly applications30d: number;
  /** Tests handed in. */
  readonly tests30d: number;
  /** Applicants in a test, and in an AI interview, whose time has not run out. */
  readonly inTests: number;
  readonly inAiInterviews: number;
  /** How they pay for tests; null: not billed. `testsLeft`: of a prepaid plan. */
  readonly plan: { readonly mode: BillingMode; readonly pricePaise: number; readonly testsLeft: number | null } | null;
  /** The most the company lets the AI cost it in a month, in millionths of a dollar: its owner's own setting. */
  readonly aiCapMicroUsd: number | null;
  readonly hired: number;
  /** What the AI cost this month, in millionths of a dollar. */
  readonly modelCostMicroUsd: number;
  readonly verification: Verification | null;
  /** What the company says of itself, and its careers page's own address if it has one. */
  /** `older`: addresses it had before, which open its page still. */
  readonly place: CompanyPlace & { readonly older: readonly string[] };
}

export interface HireWeek {
  /** The Monday it began, in India. */
  readonly week: string;
  readonly companies: number;
  readonly candidates: number;
  readonly jobs: number;
  readonly applications: number;
  readonly tests: number;
  readonly offers: number;
  readonly hires: number;
}

const iso = (d: string | Date) => new Date(d).toISOString();
const json = <T>(value: T | string): T => (typeof value === "string" ? (JSON.parse(value) as T) : value);
/** Minutes past its time that a test still counts as running: more time given to someone, or a page slow to hand in. */
const SLACK = 30;
const noteAad = (id: string) => `hire-job-report/${id}/note`;
const WEEK = (column: string) => `to_char(date_trunc('week', ${column} AT TIME ZONE 'Asia/Kolkata'), 'YYYY-MM-DD')`;

export class HireOperatorStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, seal: RecordSeal = NO_SEAL, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#seal = seal;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  // --- reports ---------------------------------------------------------------------------------

  /** False: this person's report about the job is waiting already, or the job has no page. */
  async file(orgId: OrgId, jobId: string, r: { readonly reason: JobReportReason; readonly note: string; readonly reporter: string }, now: Date): Promise<boolean> {
    const id = this.#newId();
    const rows = await this.#sql.query<{ filed: boolean }>(`SELECT hire_file_job_report($1, $2, $3, $4, $5, $6, $7) AS filed`, [
      id,
      orgId,
      jobId,
      r.reason,
      r.note === "" ? null : this.#seal.text(r.note, noteAad(id)),
      r.reporter,
      now,
    ]);
    return rows[0]?.filed === true;
  }

  /** Jobs with reports nobody has decided, the longest waiting first. */
  async waiting(): Promise<readonly JobReports[]> {
    const rows = await hireScoped(this.#sql, hireOperator, (tx) =>
      tx.query<{ id: string; org_id: string; job_id: string; reason: JobReportReason; note: string | null; reporter: string; created_at: string | Date }>(
        `SELECT id, org_id, job_id, reason, note, reporter, created_at FROM hire_job_reports WHERE outcome IS NULL ORDER BY created_at, id LIMIT 1000`,
      ),
    );
    const byJob = new Map<string, typeof rows>();
    for (const r of rows) byJob.set(`${r.org_id}/${r.job_id}`, [...(byJob.get(`${r.org_id}/${r.job_id}`) ?? []), r]);
    return [...byJob.values()].map((list) => ({
      orgId: list[0]!.org_id as OrgId,
      jobId: list[0]!.job_id,
      people: new Set(list.map((r) => r.reporter)).size,
      firstAt: iso(list[0]!.created_at),
      reports: list.map((r) => ({ id: r.id, reason: r.reason, note: this.#seal.open(r.note, noteAad(r.id)) ?? "", at: iso(r.created_at) })),
    }));
  }

  /** Decide every report waiting about a job. Returns how many there were. */
  async resolve(orgId: OrgId, jobId: string, outcome: "kept" | "taken_down", by: string, now: Date): Promise<number> {
    return (
      await hireScoped(this.#sql, hireOperator, (tx) =>
        tx.query(`UPDATE hire_job_reports SET outcome = $3, resolved_by = $4, resolved_at = $5 WHERE org_id = $1 AND job_id = $2 AND outcome IS NULL RETURNING id`, [orgId, jobId, outcome, by, now]),
      )
    ).length;
  }

  /** Decided reports older than `before` go. */
  async sweep(before: Date): Promise<number> {
    return (await hireScoped(this.#sql, hireOperator, (tx) => tx.query(`DELETE FROM hire_job_reports WHERE resolved_at < $1 RETURNING id`, [before]))).length;
  }

  // --- jobs -------------------------------------------------------------------------------------

  async job(orgId: OrgId, jobId: string): Promise<JobFacts | null> {
    return (await this.#jobs(orgId, `j.id = $2`, [jobId]))[0] ?? null;
  }

  /** Jobs held for their wording (S18). */
  async held(orgId: OrgId): Promise<readonly JobFacts[]> {
    return this.#jobs(orgId, `j.status = 'held'`, []);
  }

  async #jobs(orgId: OrgId, where: string, params: readonly unknown[]): Promise<readonly JobFacts[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) =>
      (
        await tx.query<{ id: string; title: string; status: string; public_code: string | null; description: string; held_reason: string | null; applicants: number }>(
          `SELECT j.id, j.title, j.status, j.public_code, j.description, j.held_reason,
                  (SELECT count(*)::int FROM hire_applications a WHERE a.org_id = j.org_id AND a.job_id = j.id AND a.status = 'active') AS applicants
             FROM hire_jobs j WHERE j.org_id = $1 AND ${where} ORDER BY j.updated_at`,
          [orgId, ...params],
        )
      ).map((j) => ({ id: j.id, title: j.title, status: j.status, publicCode: j.public_code, description: j.description, heldReason: j.held_reason, applicants: j.applicants })),
    );
  }

  /** Close a job for good, off its public page, and tell those who are still in it. False if it is down already, or gone. */
  async takeDown(orgId: OrgId, jobId: string, reason: string, now: Date): Promise<boolean> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query(
        `UPDATE hire_jobs SET status = 'closed', closed_at = coalesce(closed_at, $4), taken_down_at = $4, taken_down_reason = $3, updated_at = $4 WHERE org_id = $1 AND id = $2 AND taken_down_at IS NULL RETURNING id`,
        [orgId, jobId, reason, now],
      );
      if (rows.length === 0) return false;
      const people = await tx.query<{ id: string }>(`SELECT id FROM hire_applications WHERE org_id = $1 AND job_id = $2 AND status = 'active' AND erased_at IS NULL`, [orgId, jobId]);
      await enqueue(tx, orgId, people.map(({ id }) => ({ kind: "hire" as const, purpose: "mail_job_taken_down", subject: { applicationId: id }, id: `hire:${id}:taken-down`, sendAfter: now })), this.#newId);
      return true;
    });
  }

  // --- companies --------------------------------------------------------------------------------

  /** Say a company is real, with what was looked at; or, with null, take that back. */
  async verify(orgId: OrgId, by: string, verification: Verification | null, now: Date): Promise<void> {
    await this.#sql.query(`UPDATE organisations SET verified_at = $2, verified_by = $3, verification = $4 WHERE id = $1`, [
      orgId,
      verification === null ? null : now,
      verification === null ? null : by,
      verification === null ? null : JSON.stringify(verification),
    ]);
  }

  async facts(orgId: OrgId, now: Date): Promise<HireFacts> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const [r] = await tx.query<{ jobs: number; open: number; held: number; applied: number; hired: number; cost: string | number; tests: number; in_tests: number; in_ai: number; mode: BillingMode | null; price: number | null; credits: number | null; cap: string | number | null; city: string | null; people: number | null; address: string | null; older: string[]; verification: Verification | string | null }>(
        `SELECT (SELECT count(*)::int FROM hire_jobs WHERE org_id = $1) AS jobs,
                (SELECT count(*)::int FROM hire_jobs WHERE org_id = $1 AND status = 'open') AS open,
                (SELECT count(*)::int FROM hire_jobs WHERE org_id = $1 AND status = 'held') AS held,
                (SELECT count(*)::int FROM hire_applications WHERE org_id = $1 AND status NOT IN ('invited', 'not_claimed') AND created_at > $2::timestamptz - interval '30 days') AS applied,
                (SELECT count(*)::int FROM hire_applications WHERE org_id = $1 AND status IN ('hired', 'joined')) AS hired,
                (SELECT coalesce(sum(cost_micro_usd), 0) FROM model_usage WHERE org_id = $1 AND at >= date_trunc('month', $2::timestamptz AT TIME ZONE 'Asia/Kolkata') AT TIME ZONE 'Asia/Kolkata') AS cost,
                (SELECT count(*)::int FROM hire_events WHERE org_id = $1 AND kind = 'test_done' AND at > $2::timestamptz - interval '30 days') AS tests,
                (SELECT count(*)::int FROM hire_round_results x
                  WHERE x.org_id = $1 AND x.status = 'in_progress'
                    -- By the attempt itself: one handed in is over before its round has been told.
                    AND coalesce(${lifecycleSql("x.org_id", "x.attempt_id")}, '') NOT IN ('attempt_submitted', 'attempt_graded', 'attempt_voided')
                    AND (x.detail ->> 'startedAt')::timestamptz > $2::timestamptz - make_interval(mins => coalesce((x.detail ->> 'minutes')::int, 180) + ${SLACK})) AS in_tests,
                (SELECT count(*)::int FROM ai_interviews WHERE org_id = $1 AND hire_application IS NOT NULL AND status = 'in_progress' AND started_at > $2::timestamptz - make_interval(mins => minutes + ${SLACK})) AS in_ai,
                b.mode, b.price_paise::int AS price, b.credits::int AS credits, o.monthly_spend_cap_micro_usd AS cap, o.verification, p.city, p.people, c.address,
                ARRAY(SELECT address FROM hire_addresses WHERE org_id = $1 AND NOT current ORDER BY chosen_at, address) AS older
           FROM organisations o LEFT JOIN billing_accounts b ON b.org_id = o.id LEFT JOIN hire_company_place p ON p.org_id = o.id
           LEFT JOIN hire_addresses c ON c.org_id = o.id AND c.current WHERE o.id = $1`,
        [orgId, now],
      );
      return {
        jobs: r!.jobs,
        openJobs: r!.open,
        heldJobs: r!.held,
        applications30d: r!.applied,
        tests30d: r!.tests,
        inTests: r!.in_tests,
        inAiInterviews: r!.in_ai,
        plan: r!.mode === null ? null : { mode: r!.mode, pricePaise: r!.price ?? 0, testsLeft: r!.mode === "prepaid" ? (r!.credits ?? 0) : null },
        aiCapMicroUsd: r!.cap === null ? null : Number(r!.cap),
        hired: r!.hired,
        modelCostMicroUsd: Number(r!.cost),
        verification: r!.verification === null ? null : json(r!.verification),
        place: { city: r!.city ?? "", people: r!.people, address: r!.address, older: r!.older },
      };
    });
  }

  /** One organisation's counts by week, for the figures over all of them. */
  async weeks(orgId: OrgId, since: Date): Promise<readonly { readonly week: string; readonly what: "jobs" | "applications" | "tests" | "offers" | "hires"; readonly n: number }[]> {
    return hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query(
        `SELECT ${WEEK("published_at")} AS week, 'jobs' AS what, count(*)::int AS n FROM hire_jobs WHERE org_id = $1 AND published_at >= $2 GROUP BY 1
         UNION ALL
         SELECT ${WEEK("at")}, CASE kind WHEN 'applied' THEN 'applications' WHEN 'test_done' THEN 'tests' WHEN 'offer_sent' THEN 'offers' ELSE 'hires' END, count(*)::int
           FROM hire_events WHERE org_id = $1 AND at >= $2 AND kind IN ('applied', 'test_done', 'offer_sent', 'hired') GROUP BY 1, 2`,
        [orgId, since],
      ),
    );
  }

  /** Companies and candidates that joined, by week. */
  async joined(since: Date): Promise<readonly { readonly week: string; readonly what: "companies" | "candidates"; readonly n: number }[]> {
    return this.#sql.query(
      `SELECT ${WEEK("created_at")} AS week, 'companies' AS what, count(*)::int AS n FROM organisations WHERE kind = 'company' AND created_at >= $1 GROUP BY 1
       UNION ALL
       SELECT ${WEEK("created_at")}, 'candidates', count(*)::int FROM candidate_accounts WHERE created_at >= $1 GROUP BY 1`,
      [since],
    );
  }
}
