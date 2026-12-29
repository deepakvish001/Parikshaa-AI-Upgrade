import type { OrgId } from "@parikshaa/core";
import { hireScoped, hireStaff } from "./candidate-store.js";
import type { SqlExecutor } from "./sql.js";

/** How a job's hiring went, in numbers (docs/HIRE-V2.md §3, §10 P17; H5b): counts and medians alone, nobody by name. */

export interface JobReport {
  readonly applied: number;
  readonly byStatus: Readonly<Record<string, number>>;
  readonly rounds: readonly {
    readonly id: string;
    readonly title: string;
    readonly kind: string;
    /** Those who came to this round, not counting ones it was skipped for. */
    readonly reached: number;
    readonly passed: number;
    readonly waiting: number;
    readonly rejected: number;
    /** Days people spent in it before they went on, or out; null while nobody has. */
    readonly medianDays: number | null;
  }[];
  readonly sources: readonly { readonly source: string; readonly tag: string | null; readonly applied: number; readonly offered: number; readonly hired: number }[];
  readonly offers: { readonly made: number; readonly waiting: number; readonly accepted: number; readonly declined: number; readonly expired: number; readonly declineReasons: Readonly<Record<string, number>> };
  readonly hired: number;
  readonly joined: number;
  readonly didNotJoin: number;
  /** From applying to being hired. */
  readonly medianDaysToHire: number | null;
  readonly rejectReasons: Readonly<Record<string, number>>;
}

const days = (seconds: string | number | null | undefined) => (seconds == null ? null : Math.round((Number(seconds) / 86_400) * 10) / 10);

export class HireReportStore {
  readonly #sql: SqlExecutor;
  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  async report(orgId: OrgId, jobId: string): Promise<JobReport> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const counted = (rows: readonly { k: string | null; n: number }[]) => Object.fromEntries(rows.filter((r) => r.k !== null).map((r) => [r.k!, r.n]));
      const byStatus = counted(await tx.query(`SELECT status AS k, count(*)::int AS n FROM hire_applications WHERE org_id = $1 AND job_id = $2 GROUP BY status`, [orgId, jobId]));
      const rejectReasons = counted(
        await tx.query(`SELECT coalesce(reject_reason, status_reason) AS k, count(*)::int AS n FROM hire_applications WHERE org_id = $1 AND job_id = $2 AND status = 'rejected' GROUP BY 1`, [orgId, jobId]),
      );
      const rounds = await tx.query<{ id: string; title: string; kind: string; reached: number; passed: number; waiting: number; rejected: number; median: number | null }>(
        `WITH steps AS (
           SELECT e.application_id, e.kind, e.round_id, extract(epoch FROM lead(e.at) OVER (PARTITION BY e.application_id ORDER BY e.at, e.seq) - e.at)::float8 AS took
             FROM hire_events e JOIN hire_applications a ON a.org_id = e.org_id AND a.id = e.application_id
            WHERE e.org_id = $1 AND a.job_id = $2 AND e.kind IN ('applied', 'moved', 'restored', 'rejected', 'withdrawn', 'hired')
         ), spent AS (
           SELECT round_id, percentile_cont(0.5) WITHIN GROUP (ORDER BY took) AS median FROM steps WHERE kind IN ('applied', 'moved', 'restored') AND took IS NOT NULL GROUP BY round_id
         )
         SELECT r.id, r.title, r.kind, s.median,
                count(x.*) FILTER (WHERE x.status <> 'skipped')::int AS reached, count(x.*) FILTER (WHERE x.status = 'passed')::int AS passed,
                count(a.*) FILTER (WHERE a.status = 'active' AND a.round_id = r.id)::int AS waiting, count(a.*) FILTER (WHERE a.status = 'rejected' AND a.round_id = r.id)::int AS rejected
           FROM hire_rounds r LEFT JOIN hire_round_results x ON x.org_id = r.org_id AND x.round_id = r.id
           LEFT JOIN hire_applications a ON a.org_id = x.org_id AND a.id = x.application_id LEFT JOIN spent s ON s.round_id = r.id
          WHERE r.org_id = $1 AND r.job_id = $2 GROUP BY r.id, r.title, r.kind, r.position, s.median ORDER BY r.position`,
        [orgId, jobId],
      );
      const sources = await tx.query<{ source: string; tag: string | null; applied: number; offered: number; hired: number }>(
        `SELECT a.source, a.source_tag AS tag, count(*)::int AS applied, count(*) FILTER (WHERE a.status IN ('hired', 'joined'))::int AS hired,
                count(*) FILTER (WHERE EXISTS (SELECT 1 FROM hire_offers o WHERE o.org_id = a.org_id AND o.application_id = a.id))::int AS offered
           FROM hire_applications a WHERE a.org_id = $1 AND a.job_id = $2 AND a.status NOT IN ('invited', 'not_claimed') GROUP BY a.source, a.source_tag ORDER BY applied DESC, a.source, a.source_tag`,
        [orgId, jobId],
      );
      const offers = await tx.query<{ status: string; decline_reason: string | null; n: number }>(
        `SELECT o.status, o.decline_reason, count(*)::int AS n FROM hire_offers o JOIN hire_applications a ON a.org_id = o.org_id AND a.id = o.application_id
          WHERE o.org_id = $1 AND a.job_id = $2 GROUP BY o.status, o.decline_reason`,
        [orgId, jobId],
      );
      const made = (status?: string) => offers.filter((o) => status === undefined || o.status === status).reduce((n, o) => n + o.n, 0);
      const [hire] = await tx.query<{ median: number | null }>(
        `SELECT percentile_cont(0.5) WITHIN GROUP (ORDER BY extract(epoch FROM e.at - a.created_at))::float8 AS median
           FROM hire_events e JOIN hire_applications a ON a.org_id = e.org_id AND a.id = e.application_id WHERE e.org_id = $1 AND a.job_id = $2 AND e.kind = 'hired'`,
        [orgId, jobId],
      );
      const of = (status: string) => byStatus[status] ?? 0;
      return {
        applied: Object.entries(byStatus).reduce((n, [status, c]) => (status === "invited" || status === "not_claimed" ? n : n + c), 0),
        byStatus,
        rounds: rounds.map(({ median, ...r }) => ({ ...r, medianDays: days(median) })),
        sources,
        offers: {
          made: made(),
          waiting: made("sent"),
          accepted: made("accepted"),
          declined: made("declined"),
          expired: made("expired"),
          declineReasons: counted(offers.filter((o) => o.status === "declined").map((o) => ({ k: o.decline_reason, n: o.n }))),
        },
        hired: of("hired") + of("joined"),
        joined: of("joined"),
        didNotJoin: of("did_not_join"),
        medianDaysToHire: days(hire?.median),
        rejectReasons,
      };
    });
  }
}
