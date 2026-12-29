import type { OrgId } from "@parikshaa/core";
import { hireScoped, hireStaff } from "./candidate-store.js";
import { HireApplicationStore, type ApplicationStatus, type RoundResultStatus } from "./hire-application-store.js";
import type { RoundKind } from "./hire-store.js";
import { enqueue, type OutboxDraft } from "./outbox-store.js";
import { NO_SEAL, type RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The online test as a round of a job (docs/HIRE-V2.md §5, §10 P5, P6, P15,
 * F9, F21, B23, B24; H4a): which invitation and attempt an application's
 * round stands on, and what came of it. The test itself is an exam like any
 * other; this only ties it to the application.
 */

/** An application as sending a test needs it. */
export interface TestCandidate {
  readonly id: string;
  readonly status: ApplicationStatus;
  readonly ref: string;
  readonly name: string;
  readonly email: string;
  readonly phone: string | null;
  readonly round: { readonly id: string; readonly kind: RoundKind; readonly config: Readonly<Record<string, unknown>> } | null;
  readonly result: { readonly status: RoundResultStatus; readonly invitationId: string | null; readonly attemptId: string | null } | null;
}

/** The invitation a round now stands on. */
export interface TestSent {
  readonly applicationId: string;
  readonly roundId: string;
  readonly examId: string;
  readonly invitationId: string;
  /** Set when an earlier attempt is taken as this round's (P5). */
  readonly attemptId?: string | null | undefined;
  readonly opensAt: string;
  readonly closesAt: string;
  readonly minutes: number;
  /** How strictly it is watched, for the candidate to know what they will need. */
  readonly level?: string | null | undefined;
  readonly event: "test_sent" | "test_done";
  readonly outbox: readonly OutboxDraft[];
}

/** What the candidate's portal needs of a test that is theirs to take. */
export interface OpenTest {
  readonly orgId: OrgId;
  readonly applicationId: string;
  readonly roundId: string;
  readonly invitationId: string;
  readonly status: RoundResultStatus;
  /** What the round asked as the test was sent (M3, M4), kept on the invitation. */
  readonly level: string | null;
  readonly aiRule: string | null;
  /** They asked that no AI be used on their application (S8), and which notice they applied under. */
  readonly aiOptOut: boolean;
  readonly noticeVersion: string | null;
}

/** What came of an attempt, for the rounds that stand on it. */
export interface TestOutcome {
  readonly status: Extract<RoundResultStatus, "in_progress" | "done">;
  readonly score: number | null;
  readonly detail: Readonly<Record<string, unknown>>;
}

const json = <T>(value: T | string): T => (typeof value === "string" ? (JSON.parse(value) as T) : value);

export class HireTestStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, seal: RecordSeal = NO_SEAL, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#seal = seal;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  async candidates(orgId: OrgId, jobId: string, ids: readonly string[]): Promise<ReadonlyMap<string, TestCandidate>> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{
        id: string;
        status: ApplicationStatus;
        ref: string;
        name: string;
        email: string;
        phone: string | null;
        round_id: string | null;
        kind: RoundKind | null;
        config: Record<string, unknown> | string | null;
        result: RoundResultStatus | null;
        invitation_id: string | null;
        attempt_id: string | null;
      }>(
        `SELECT a.id, a.status, a.ref, a.name, a.email, a.phone, r.id AS round_id, r.kind, r.config, x.status AS result, x.invitation_id, x.attempt_id
           FROM hire_applications a
           LEFT JOIN hire_rounds r ON r.org_id = a.org_id AND r.id = a.round_id
           LEFT JOIN hire_round_results x ON x.org_id = a.org_id AND x.application_id = a.id AND x.round_id = a.round_id
          WHERE a.org_id = $1 AND a.job_id = $2 AND a.id = ANY($3) AND a.erased_at IS NULL`,
        [orgId, jobId, [...ids]],
      );
      const aad = (id: string, field: string) => HireApplicationStore.aad(orgId, id, field);
      return new Map(
        rows.map((r) => [
          r.id,
          {
            id: r.id,
            status: r.status,
            ref: r.ref,
            name: r.name,
            email: this.#seal.open(r.email, aad(r.id, "email")),
            phone: this.#seal.open(r.phone, aad(r.id, "phone")),
            round: r.round_id === null ? null : { id: r.round_id, kind: r.kind!, config: json(r.config ?? {}) },
            result: r.result === null ? null : { status: r.result, invitationId: r.invitation_id, attemptId: r.attempt_id },
          },
        ]),
      );
    });
  }

  /** Tests the company has out that nobody has opened: each will take a credit (P4). */
  async unopened(orgId: OrgId, now: Date): Promise<number> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ n: number }>(
        `SELECT count(*)::int AS n FROM invitations WHERE org_id = $1 AND attempt_id IS NULL AND revoked_at IS NULL AND closes_at > $2`,
        [orgId, now],
      );
      return rows[0]!.n;
    });
  }

  /** Whose test an invitation is, among this company's applications: for saying where a result came from (P5). */
  async heldBy(orgId: OrgId, invitationId: string): Promise<{ readonly applicationId: string; readonly jobTitle: string } | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ application_id: string; title: string }>(
        `SELECT x.application_id, j.title FROM hire_round_results x
           JOIN hire_applications a ON a.org_id = x.org_id AND a.id = x.application_id
           JOIN hire_jobs j ON j.org_id = a.org_id AND j.id = a.job_id
          WHERE x.org_id = $1 AND x.invitation_id = $2 ORDER BY x.invited_at LIMIT 1`,
        [orgId, invitationId],
      );
      return rows[0] === undefined ? null : { applicationId: rows[0].application_id, jobTitle: rows[0].title };
    });
  }

  /** Stand each application's round on its invitation, with its event and mail. One that has moved on since is left out. */
  async sent(orgId: OrgId, tests: readonly TestSent[], by: string, now: Date): Promise<readonly string[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const done: string[] = [];
      for (const t of tests) {
        const rows = await tx.query<{ candidate_id: string | null }>(
          `SELECT candidate_id FROM hire_applications WHERE org_id = $1 AND id = $2 AND round_id = $3 AND status = 'active' AND erased_at IS NULL FOR UPDATE`,
          [orgId, t.applicationId, t.roundId],
        );
        if (rows[0] === undefined) continue;
        const detail = { opensAt: t.opensAt, closesAt: t.closesAt, minutes: t.minutes, ...(t.level == null ? {} : { level: t.level }) };
        await tx.query(
          `INSERT INTO hire_round_results (org_id, application_id, round_id, status, exam_id, invitation_id, attempt_id, invited_at, detail)
           VALUES ($1, $2, $3, 'invited', $4, $5, $6, $7, $8)
           ON CONFLICT (org_id, application_id, round_id) DO UPDATE
              SET status = 'invited', score = NULL, completed_at = NULL, exam_id = $4, invitation_id = $5, attempt_id = $6, invited_at = $7, detail = $8`,
          [orgId, t.applicationId, t.roundId, t.examId, t.invitationId, t.attemptId ?? null, now, JSON.stringify(detail)],
        );
        await this.#event(tx, orgId, t.applicationId, rows[0].candidate_id, t.event, by, t.roundId, now);
        await enqueue(tx, orgId, t.outbox, this.#newId);
        done.push(t.applicationId);
      }
      return done;
    });
  }

  async #event(tx: SqlExecutor, orgId: OrgId, applicationId: string, candidateId: string | null, kind: string, by: string, roundId: string, at: Date): Promise<void> {
    await tx.query(
      `INSERT INTO hire_events (org_id, id, application_id, candidate_id, at, kind, round_id, by, detail, candidate_visible)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, '{}', true)`,
      [orgId, this.#newId(), applicationId, candidateId, at, kind, roundId, by],
    );
  }

  /**
   * Bring every round that stands on an attempt up to date with it. A round a
   * person has decided keeps the decision and takes the marks. Told twice, it
   * changes nothing the second time. Returns the applications they are of.
   */
  async settle(orgId: OrgId, invitationId: string, attemptId: string, o: TestOutcome, now: Date): Promise<readonly string[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const before = await tx.query<{ application_id: string; round_id: string; status: RoundResultStatus; candidate_id: string | null }>(
        `SELECT x.application_id, x.round_id, x.status, a.candidate_id FROM hire_round_results x
           JOIN hire_applications a ON a.org_id = x.org_id AND a.id = x.application_id
          WHERE x.org_id = $1 AND x.invitation_id = $2 AND a.erased_at IS NULL FOR UPDATE OF x`,
        [orgId, invitationId],
      );
      for (const r of before) {
        const decided = r.status === "passed" || r.status === "failed" || r.status === "skipped";
        // Events can come out of order: a finished test does not go back to being under way.
        const status = decided || (r.status === "done" && o.status === "in_progress") ? r.status : o.status;
        await tx.query(
          `UPDATE hire_round_results
              SET status = $4, attempt_id = $5, score = CASE WHEN $6::numeric IS NULL AND $9 THEN score ELSE $6::numeric END,
                  completed_at = CASE WHEN $7 THEN coalesce(completed_at, $8) ELSE completed_at END, detail = detail || $10::jsonb
            WHERE org_id = $1 AND application_id = $2 AND round_id = $3`,
          [orgId, r.application_id, r.round_id, status, attemptId, o.score, o.status === "done", now, o.status === "in_progress", JSON.stringify(o.detail)],
        );
        if (o.status === "done" && !decided && r.status !== "done") await this.#event(tx, orgId, r.application_id, r.candidate_id, "test_done", "candidate", r.round_id, now);
      }
      return before.map((r) => r.application_id);
    });
  }

  /** The test a candidate may open for an application of theirs: its current round's, sent and not finished. */
  async open(orgId: OrgId, candidateId: string, applicationId: string): Promise<OpenTest | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ round_id: string; invitation_id: string; status: RoundResultStatus; level: string | null; ai_rule: string | null; ai_opt_out: boolean; consent_version: string | null }>(
        `SELECT x.round_id, x.invitation_id, x.status, i.source ->> 'level' AS level, i.source ->> 'aiRule' AS ai_rule, a.ai_opt_out, a.consent_version FROM hire_applications a
           JOIN hire_round_results x ON x.org_id = a.org_id AND x.application_id = a.id AND x.round_id = a.round_id
           LEFT JOIN invitations i ON i.org_id = x.org_id AND i.id = x.invitation_id
          WHERE a.org_id = $1 AND a.id = $2 AND a.candidate_id = $3 AND a.status = 'active' AND a.erased_at IS NULL
            AND x.invitation_id IS NOT NULL AND x.status IN ('invited', 'in_progress')`,
        [orgId, applicationId, candidateId],
      );
      const r = rows[0];
      return r === undefined ? null : { orgId, applicationId, roundId: r.round_id, invitationId: r.invitation_id, status: r.status, level: r.level, aiRule: r.ai_rule, aiOptOut: r.ai_opt_out, noticeVersion: r.consent_version };
    });
  }

  /** A candidate could not start: the company's credits had run out (P4). Written once until it is sent again. */
  async blocked(orgId: OrgId, applicationId: string, roundId: string, now: Date): Promise<boolean> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query(
        `INSERT INTO hire_events (org_id, id, application_id, candidate_id, at, kind, round_id, by, detail, candidate_visible)
         SELECT $1, $3, $2, NULL, $5, 'test_blocked', $4, 'system', '{}', false
          WHERE NOT EXISTS (SELECT 1 FROM hire_events WHERE org_id = $1 AND application_id = $2 AND round_id = $4 AND kind = 'test_blocked' AND at > $5::timestamptz - interval '1 day')
         RETURNING id`,
        [orgId, applicationId, this.#newId(), roundId, now],
      );
      return rows.length > 0;
    });
  }

  /** Give unopened tests until `closesAt`, bring back those that had run out, and queue what tells the candidates. */
  async extend(orgId: OrgId, roundId: string, ids: readonly string[], closesAt: Date, messages: (applicationId: string) => readonly OutboxDraft[]): Promise<readonly string[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ application_id: string }>(
        `UPDATE hire_round_results x SET status = 'invited', detail = x.detail || jsonb_build_object('closesAt', $4::text)
           FROM hire_applications a, invitations i
          WHERE x.org_id = $1 AND x.round_id = $2 AND x.application_id = ANY($3) AND x.status IN ('invited', 'expired')
            AND a.org_id = x.org_id AND a.id = x.application_id AND a.status = 'active' AND a.round_id = x.round_id
            AND i.org_id = x.org_id AND i.id = x.invitation_id AND i.attempt_id IS NULL AND i.revoked_at IS NULL AND i.closes_at < $5
         RETURNING x.application_id`,
        [orgId, roundId, [...ids], closesAt.toISOString(), closesAt],
      );
      const done = rows.map((r) => r.application_id);
      await tx.query(
        `UPDATE invitations i SET closes_at = $4 FROM hire_round_results x
          WHERE x.org_id = $1 AND x.round_id = $2 AND x.application_id = ANY($3) AND i.org_id = x.org_id AND i.id = x.invitation_id AND i.attempt_id IS NULL`,
        [orgId, roundId, done, closesAt],
      );
      for (const id of done) await enqueue(tx, orgId, messages(id), this.#newId);
      return done;
    });
  }

  /** Tell those who have not opened their test about it again. Returns who was told. */
  async nudge(orgId: OrgId, roundId: string, ids: readonly string[], now: Date, message: (applicationId: string) => OutboxDraft): Promise<readonly string[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ application_id: string }>(
        `SELECT x.application_id FROM hire_round_results x JOIN invitations i ON i.org_id = x.org_id AND i.id = x.invitation_id
           JOIN hire_applications a ON a.org_id = x.org_id AND a.id = x.application_id
          WHERE x.org_id = $1 AND x.round_id = $2 AND x.application_id = ANY($3) AND x.status = 'invited' AND a.status = 'active'
            AND i.attempt_id IS NULL AND i.revoked_at IS NULL AND i.closes_at > $4`,
        [orgId, roundId, [...ids], now],
      );
      const told: string[] = [];
      // A message has one id an hour: asked twice in the hour, it goes once.
      for (const r of rows) if ((await enqueue(tx, orgId, [message(r.application_id)], this.#newId)).length > 0) told.push(r.application_id);
      return told;
    });
  }

  /** Tests nobody opened before they closed (P6). */
  async expire(orgId: OrgId, now: Date): Promise<number> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query(
        `UPDATE hire_round_results x SET status = 'expired' FROM invitations i
          WHERE x.org_id = $1 AND x.status = 'invited' AND i.org_id = x.org_id AND i.id = x.invitation_id AND i.attempt_id IS NULL AND i.closes_at <= $2
          RETURNING x.application_id`,
        [orgId, now],
      );
      return rows.length;
    });
  }

  /** Tests handed in before then and not marked, that nobody is asked to mark: the longest waiting first. */
  async unmarked(orgId: OrgId, before: Date, limit: number): Promise<readonly { readonly applicationId: string; readonly roundId: string; readonly attemptId: string }[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ application_id: string; round_id: string; attempt_id: string }>(
        `SELECT x.application_id, x.round_id, x.attempt_id FROM hire_round_results x
           JOIN hire_applications a ON a.org_id = x.org_id AND a.id = x.application_id
          WHERE x.org_id = $1 AND x.attempt_id IS NOT NULL AND x.status NOT IN ('pending', 'invited', 'in_progress') AND x.completed_at <= $2
            AND x.detail ->> 'graded' = 'false' AND coalesce(x.detail ->> 'voided', 'false') = 'false' AND x.detail ->> 'marking' IS NULL AND a.erased_at IS NULL
          ORDER BY x.completed_at LIMIT $3`,
        [orgId, before, limit],
      );
      return rows.map((r) => ({ applicationId: r.application_id, roundId: r.round_id, attemptId: r.attempt_id }));
    });
  }

  /** Some answer in it needs a reader: marking it waits for a person to ask. */
  async marksWait(orgId: OrgId, applicationId: string, roundId: string): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query(`UPDATE hire_round_results SET detail = detail || '{"marking": "person"}'::jsonb WHERE org_id = $1 AND application_id = $2 AND round_id = $3`, [orgId, applicationId, roundId]),
    );
  }

  /**
   * What an attempt's applicant said of an AI (S8): that they want people instead, and under which notice they applied.
   * One attempt can stand for several of their applications (P5): any that asked for people counts. Null: no job's test.
   */
  async aiTerms(orgId: OrgId, attemptId: string): Promise<{ readonly peopleOnly: boolean; readonly notices: readonly string[] } | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const rows = await tx.query<{ ai_opt_out: boolean; consent_version: string | null }>(
        `SELECT a.ai_opt_out, a.consent_version FROM invitations i
           JOIN hire_round_results x ON x.org_id = i.org_id AND x.invitation_id = i.id
           JOIN hire_applications a ON a.org_id = x.org_id AND a.id = x.application_id
          WHERE i.org_id = $1 AND i.attempt_id = $2 AND i.source ? 'hire'`,
        [orgId, attemptId],
      );
      return rows.length === 0 ? null : { peopleOnly: rows.some((r) => r.ai_opt_out), notices: rows.map((r) => r.consent_version ?? "") };
    });
  }

  // --- erasing (S3) -----------------------------------------------------------------------

  /**
   * After applications are erased: blank and end the invitations made for
   * them, a retaken test's earlier ones too, and say which attempts are left
   * to erase. One another application still stands on (P5) waits for it.
   */
  async forgetInvitations(orgId: OrgId): Promise<readonly { readonly invitationId: string; readonly attemptId: string }[]> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const theirs = await tx.query<{ id: string; attempt_id: string | null }>(
        `SELECT i.id, i.attempt_id FROM invitations i JOIN hire_applications a ON a.org_id = i.org_id AND a.id = i.source ->> 'hire'
          WHERE i.org_id = $1 AND i.source ? 'hire' AND a.erased_at IS NOT NULL
            AND NOT EXISTS (SELECT 1 FROM hire_round_results x JOIN hire_applications b ON b.org_id = x.org_id AND b.id = x.application_id
                             WHERE x.org_id = i.org_id AND x.invitation_id = i.id AND b.erased_at IS NULL)
          LIMIT 500`,
        [orgId],
      );
      if (theirs.length === 0) return [];
      await tx.query(
        `UPDATE invitations SET candidate_ref = 'erased:' || id, name = '', email = NULL, phone = NULL, revoked_at = coalesce(revoked_at, now()),
                source = CASE WHEN attempt_id IS NULL THEN NULL ELSE source END
          WHERE org_id = $1 AND id = ANY($2)`,
        [orgId, theirs.map((t) => t.id)],
      );
      const unopened = theirs.filter((t) => t.attempt_id === null).map((t) => t.id);
      await tx.query(`UPDATE hire_round_results SET invitation_id = NULL WHERE org_id = $1 AND invitation_id = ANY($2)`, [orgId, unopened]);
      return theirs.filter((t) => t.attempt_id !== null).map((t) => ({ invitationId: t.id, attemptId: t.attempt_id! }));
    });
  }

  /** The attempt is erased: nothing of the application points to it any more. */
  async forgotten(orgId: OrgId, invitationId: string): Promise<void> {
    await hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      await tx.query(`UPDATE invitations SET source = NULL WHERE org_id = $1 AND id = $2`, [orgId, invitationId]);
      await tx.query(`UPDATE hire_round_results SET invitation_id = NULL, attempt_id = NULL WHERE org_id = $1 AND invitation_id = $2`, [orgId, invitationId]);
    });
  }
}
