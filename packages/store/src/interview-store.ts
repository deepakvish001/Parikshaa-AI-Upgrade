import { staffScope, withScope } from "./ledger-store.js";
import { NO_SEAL, type RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";
import type { OrgId } from "@parikshaa/core";

/** Interviews: the room, the candidate's code, the notes and the scorecard (migration 0036). */

export type Recommendation = "strong_yes" | "yes" | "no" | "strong_no";

export interface Scorecard {
  readonly criteria: readonly { readonly name: string; readonly score: number }[];
  readonly recommendation: Recommendation;
  readonly summary: string;
  /** Whether the person interviewed is the one in the test's photos; asked where `checkPerson` is set (M2). */
  readonly samePerson?: SamePerson | undefined;
}

export type SamePerson = "yes" | "no" | "unsure";

/** Someone on the panel has another interview at that time. */
export class PanelBusy extends Error {
  constructor() {
    super("Someone on the panel has another interview at that time");
    this.name = "PanelBusy";
  }
}

export interface Interview {
  readonly id: string;
  readonly title: string;
  readonly candidateRef: string;
  readonly candidateName: string;
  readonly candidateEmail: string | null;
  readonly interviewer: string;
  readonly scheduledAt: string;
  readonly minutes: number;
  readonly meetingUrl: string;
  readonly problem: string;
  readonly language: string;
  readonly code: string;
  readonly codeUpdatedAt: string | null;
  readonly notes: string;
  readonly scorecard: Scorecard | null;
  readonly status: "scheduled" | "done" | "cancelled" | "no_show";
  readonly driveId: string | null;
  readonly createdAt: string;
  /** The staff on its panel, by id; the one who set it up first. Empty for an interview from before panels. */
  readonly panel: readonly string[];
  /** How many times it has been moved: its calendar invite's SEQUENCE (P10). */
  readonly sequence: number;
  /** What the panel scores, when it was set up so; empty: each names their own. */
  readonly criteria: readonly string[];
  readonly checkPerson: boolean;
  /** The Hire application it is for, whose applicant alone opens its room; null for any other interview. */
  readonly hireApplication: string | null;
}

/** One panel member's own scorecard (CO41). */
export interface PanelScore {
  readonly userId: string;
  readonly name: string;
  readonly scorecard: Scorecard;
  readonly scoredAt: string;
}

interface Row {
  id: string;
  title: string;
  candidate_ref: string;
  candidate_name: string;
  candidate_email: string | null;
  interviewer: string;
  scheduled_at: string | Date;
  minutes: number;
  meeting_url: string;
  problem: string;
  language: string;
  code: string;
  code_updated_at: string | Date | null;
  notes: string;
  scorecard: Scorecard | string | null;
  status: Interview["status"];
  drive_id: string | null;
  created_at: string | Date;
  panel: string[] | string | null;
  sequence: number;
  criteria: string[] | null;
  check_person: boolean;
  hire_application: string | null;
}

const iso = (v: string | Date) => new Date(v).toISOString();
const COLUMNS = `id, title, candidate_ref, candidate_name, candidate_email, interviewer, scheduled_at, minutes, meeting_url, problem, language, code, code_updated_at, notes, scorecard, status, drive_id, created_at, panel, sequence, criteria, check_person, hire_application`;
const toInterview = (r: Row): Interview => ({
  id: r.id,
  title: r.title,
  candidateRef: r.candidate_ref,
  candidateName: r.candidate_name,
  candidateEmail: r.candidate_email,
  interviewer: r.interviewer,
  scheduledAt: iso(r.scheduled_at),
  minutes: r.minutes,
  meetingUrl: r.meeting_url,
  problem: r.problem,
  language: r.language,
  code: r.code,
  codeUpdatedAt: r.code_updated_at === null ? null : iso(r.code_updated_at),
  notes: r.notes,
  scorecard: r.scorecard === null ? null : typeof r.scorecard === "string" ? (JSON.parse(r.scorecard) as Scorecard) : r.scorecard,
  status: r.status,
  driveId: r.drive_id,
  createdAt: iso(r.created_at),
  panel: Array.isArray(r.panel) ? r.panel : [],
  sequence: r.sequence,
  criteria: Array.isArray(r.criteria) ? r.criteria : [],
  checkPerson: r.check_person,
  hireApplication: r.hire_application,
});

const aad = (orgId: string, id: string, field: "email" | "code" | "notes") => `interviews/${orgId}/${id}/${field}`;

export class InterviewStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;

  /** `seal`: the candidate's email, their code and the interviewer's notes are kept sealed (T1). */
  constructor(sql: SqlExecutor, seal: RecordSeal = NO_SEAL) {
    this.#sql = sql;
    this.#seal = seal;
  }

  #open(orgId: string, r: Row): Interview {
    const i = toInterview(r);
    return { ...i, candidateEmail: this.#seal.open(i.candidateEmail, aad(orgId, i.id, "email")), code: this.#seal.open(i.code, aad(orgId, i.id, "code")), notes: this.#seal.open(i.notes, aad(orgId, i.id, "notes")) };
  }

  /** `unlessBusy`: refused with {@link PanelBusy} when someone on the panel has another interview then. */
  async create(
    orgId: OrgId,
    i: Omit<Interview, "code" | "codeUpdatedAt" | "notes" | "scorecard" | "status" | "language" | "panel" | "sequence" | "criteria" | "checkPerson" | "hireApplication"> & {
      readonly language: string;
      readonly panel?: readonly string[];
      readonly criteria?: readonly string[] | undefined;
      readonly checkPerson?: boolean | undefined;
      readonly hireApplication?: string | null | undefined;
    },
    options: { readonly unlessBusy?: boolean | undefined } = {},
  ): Promise<Interview> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      if (options.unlessBusy === true) await this.#refuseBusy(tx, orgId, i.panel ?? [], i.scheduledAt, i.minutes, null);
      const rows = await tx.query<Row>(
        `INSERT INTO interviews (org_id, id, title, candidate_ref, candidate_name, candidate_email, interviewer, scheduled_at, minutes, meeting_url, problem, language, drive_id, created_at, panel,
                                 criteria, check_person, hire_application)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18) RETURNING ${COLUMNS}`,
        [
          orgId, i.id, i.title, i.candidateRef, i.candidateName, this.#seal.text(i.candidateEmail, aad(orgId, i.id, "email")), i.interviewer, i.scheduledAt, i.minutes, i.meetingUrl, i.problem, i.language,
          i.driveId, i.createdAt, [...(i.panel ?? [])], [...(i.criteria ?? [])], i.checkPerson ?? false, i.hireApplication ?? null,
        ],
      );
      return this.#open(orgId, rows[0]!);
    });
  }

  async #refuseBusy(tx: SqlExecutor, orgId: OrgId, panel: readonly string[], at: string, minutes: number, except: string | null): Promise<void> {
    if (panel.length === 0) return;
    // One booking of an organisation at a time, so two candidates who choose the same time at once do not both get it.
    await tx.query(`SELECT pg_advisory_xact_lock(hashtextextended('interviews:' || $1, 0))`, [orgId]);
    const busy = await tx.query(
      `SELECT 1 FROM interviews WHERE org_id = $1 AND status = 'scheduled' AND panel && $2::text[] AND id IS DISTINCT FROM $5
          AND scheduled_at < $3::timestamptz + make_interval(mins => $4) AND scheduled_at + make_interval(mins => minutes) > $3::timestamptz LIMIT 1`,
      [orgId, [...panel], at, minutes, except],
    );
    if (busy.length > 0) throw new PanelBusy();
  }

  /** When these staff have interviews from now on, one of them or another. */
  async busy(orgId: OrgId, panel: readonly string[], from: Date, except: string | null = null): Promise<readonly { readonly at: string; readonly minutes: number }[]> {
    if (panel.length === 0) return [];
    return withScope(this.#sql, staffScope(orgId), async (tx) =>
      (
        await tx.query<{ scheduled_at: string | Date; minutes: number }>(
          `SELECT scheduled_at, minutes FROM interviews WHERE org_id = $1 AND status = 'scheduled' AND panel && $2::text[] AND id IS DISTINCT FROM $4
              AND scheduled_at + make_interval(mins => minutes) > $3 ORDER BY scheduled_at LIMIT 1000`,
          [orgId, [...panel], from, except],
        )
      ).map((r) => ({ at: iso(r.scheduled_at), minutes: r.minutes })),
    );
  }

  /** Hold it at another time: the same interview, its invite one version on. Null unless it is still to be held. */
  async reschedule(orgId: OrgId, id: string, to: { readonly scheduledAt: string; readonly minutes: number }, options: { readonly unlessBusy?: boolean | undefined } = {}): Promise<Interview | null> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const now = await tx.query<{ panel: string[] | null }>(`SELECT panel FROM interviews WHERE org_id = $1 AND id = $2 AND status = 'scheduled' FOR UPDATE`, [orgId, id]);
      if (now[0] === undefined) return null;
      if (options.unlessBusy === true) await this.#refuseBusy(tx, orgId, now[0].panel ?? [], to.scheduledAt, to.minutes, id);
      const rows = await tx.query<Row>(
        `UPDATE interviews SET scheduled_at = $3, minutes = $4, sequence = sequence + 1 WHERE org_id = $1 AND id = $2 RETURNING ${COLUMNS}`,
        [orgId, id, to.scheduledAt, to.minutes],
      );
      return this.#open(orgId, rows[0]!);
    });
  }

  /** Change where it stands, only from `scheduled`: of two at once, one finds null. */
  /** Take someone off the panel of an interview still to be held, never its last. Whom the candidate meets is then the first of those left. */
  async leavePanel(orgId: OrgId, id: string, userId: string, meets: string): Promise<Interview | null> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query<Row>(
        `UPDATE interviews SET panel = array_remove(panel, $3), interviewer = $4
          WHERE org_id = $1 AND id = $2 AND status = 'scheduled' AND $3 = ANY(panel) AND cardinality(panel) > 1 RETURNING ${COLUMNS}`,
        [orgId, id, userId, meets],
      );
      return rows[0] === undefined ? null : this.#open(orgId, rows[0]);
    });
  }

  async end(orgId: OrgId, id: string, status: "cancelled" | "no_show"): Promise<Interview | null> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query<Row>(`UPDATE interviews SET status = $3 WHERE org_id = $1 AND id = $2 AND status = 'scheduled' RETURNING ${COLUMNS}`, [orgId, id, status]);
      return rows[0] === undefined ? null : this.#open(orgId, rows[0]);
    });
  }

  /**
   * After applications are erased (S3): their interviews go, but for ones
   * still to be held, which are cancelled with nothing of the person left in
   * them, and returned so that the panel can be told.
   */
  async eraseHire(orgId: OrgId, now: Date): Promise<readonly Interview[]> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const erased = `EXISTS (SELECT 1 FROM hire_applications a WHERE a.org_id = i.org_id AND a.id = i.hire_application AND a.erased_at IS NOT NULL)`;
      const cancelled = await tx.query<Row>(
        `UPDATE interviews i SET status = 'cancelled', candidate_name = 'Erased', candidate_ref = '', candidate_email = NULL, code = '', notes = '', scorecard = NULL
          WHERE i.org_id = $1 AND i.status = 'scheduled' AND i.scheduled_at > $2 AND ${erased} RETURNING ${COLUMNS}`,
        [orgId, now],
      );
      await tx.query(`DELETE FROM interview_scores s USING interviews i WHERE s.org_id = $1 AND i.org_id = s.org_id AND i.id = s.interview_id AND ${erased}`, [orgId]);
      await tx.query(`DELETE FROM interviews i WHERE i.org_id = $1 AND NOT (i.status = 'cancelled' AND i.scheduled_at > $2) AND ${erased}`, [orgId, now]);
      // One cancelled earlier and still ahead keeps its row for the invite's cancellation, blank.
      await tx.query(`UPDATE interviews i SET candidate_name = 'Erased', candidate_ref = '', candidate_email = NULL, code = '', notes = '', scorecard = NULL WHERE i.org_id = $1 AND ${erased}`, [orgId]);
      return cancelled.map((r) => ({ ...toInterview(r), code: "", notes: "" }));
    });
  }

  async get(orgId: OrgId, id: string): Promise<Interview | null> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query<Row>(`SELECT ${COLUMNS} FROM interviews WHERE org_id = $1 AND id = $2`, [orgId, id]);
      return rows[0] === undefined ? null : this.#open(orgId, rows[0]);
    });
  }

  /** Latest first, five hundred at most; `applications`: only the interviews of these. */
  async list(orgId: OrgId, applications: readonly string[] | null = null): Promise<readonly Interview[]> {
    return withScope(this.#sql, staffScope(orgId), async (tx) =>
      (await tx.query<Row>(`SELECT ${COLUMNS} FROM interviews WHERE org_id = $1 AND ($2::text[] IS NULL OR hire_application = ANY($2)) ORDER BY scheduled_at DESC LIMIT 500`, [orgId, applications === null ? null : [...applications]])).map((r) => this.#open(orgId, r)),
    );
  }

  async update(orgId: OrgId, id: string, patch: { readonly problem?: string; readonly notes?: string; readonly language?: string; readonly code?: string; readonly codeAt?: Date; readonly scorecard?: Scorecard; readonly status?: Interview["status"] }): Promise<Interview | null> {
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query<Row>(
        `UPDATE interviews SET
           problem = coalesce($3, problem), notes = coalesce($4, notes), language = coalesce($5, language),
           code = coalesce($6, code), code_updated_at = coalesce($7, code_updated_at),
           scorecard = coalesce($8::jsonb, scorecard), status = coalesce($9, status)
         WHERE org_id = $1 AND id = $2 RETURNING ${COLUMNS}`,
        [
          orgId,
          id,
          patch.problem ?? null,
          patch.notes === undefined ? null : this.#seal.text(patch.notes, aad(orgId, id, "notes")),
          patch.language ?? null,
          patch.code === undefined ? null : this.#seal.text(patch.code, aad(orgId, id, "code")),
          patch.codeAt?.toISOString() ?? null,
          patch.scorecard === undefined ? null : JSON.stringify(patch.scorecard),
          patch.status ?? null,
        ],
      );
      return rows[0] === undefined ? null : this.#open(orgId, rows[0]);
    });
  }

  /** The panel's own scorecards, for these interviews. */
  async scores(orgId: OrgId, ids: readonly string[]): Promise<ReadonlyMap<string, readonly PanelScore[]>> {
    if (ids.length === 0) return new Map();
    return withScope(this.#sql, staffScope(orgId), async (tx) => {
      const rows = await tx.query<{ interview_id: string; user_id: string; name: string; scorecard: Scorecard | string; scored_at: string | Date }>(
        `SELECT interview_id, user_id, name, scorecard, scored_at FROM interview_scores WHERE org_id = $1 AND interview_id = ANY($2) ORDER BY scored_at`,
        [orgId, [...ids]],
      );
      const out = new Map<string, PanelScore[]>();
      for (const r of rows) {
        const list = out.get(r.interview_id) ?? [];
        list.push({ userId: r.user_id, name: r.name, scorecard: typeof r.scorecard === "string" ? (JSON.parse(r.scorecard) as Scorecard) : r.scorecard, scoredAt: iso(r.scored_at) });
        out.set(r.interview_id, list);
      }
      return out;
    });
  }

  /** A panel member's scorecard; a second one from them replaces the first. */
  async putScore(orgId: OrgId, id: string, score: PanelScore): Promise<void> {
    await withScope(this.#sql, staffScope(orgId), async (tx) => {
      await tx.query(
        `INSERT INTO interview_scores (org_id, interview_id, user_id, name, scorecard, scored_at) VALUES ($1, $2, $3, $4, $5::jsonb, $6)
         ON CONFLICT (org_id, interview_id, user_id) DO UPDATE SET name = EXCLUDED.name, scorecard = EXCLUDED.scorecard, scored_at = EXCLUDED.scored_at`,
        [orgId, id, score.userId, score.name, JSON.stringify(score.scorecard), score.scoredAt],
      );
    });
  }

  /** Interviews done or cancelled before `before`: removed by the retention sweep (T1). Returns how many. */
  async sweep(orgId: OrgId, before: Date): Promise<number> {
    return withScope(this.#sql, staffScope(orgId), async (tx) =>
      (await tx.query(`DELETE FROM interviews WHERE org_id = $1 AND status <> 'scheduled' AND scheduled_at < $2 RETURNING id`, [orgId, before.toISOString()])).length,
    );
  }
}
