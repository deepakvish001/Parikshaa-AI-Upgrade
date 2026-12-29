import type { OrgId } from "@parikshaa/core";
import { hireScoped, hireStaff } from "./candidate-store.js";
import { HireApplicationStore } from "./hire-application-store.js";
import { enqueue, type OutboxDraft } from "./outbox-store.js";
import { NO_SEAL, type RecordSeal } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Questions to an applicant about something the company looked at, and their answers in words (docs/hire/lanes/L2.md,
 * section 6; migration 0150). Both are sealed; which sign one was asked about is the company's alone.
 */

export interface HireQuestion {
  readonly id: string;
  /** The sign it was asked about, if it was about one. Never sent to the applicant. */
  readonly code: string | null;
  readonly question: string;
  /** A staff user's id. */
  readonly askedBy: string;
  readonly askedAt: string;
  readonly answerBy: string;
  readonly answer: string | null;
  readonly answeredAt: string | null;
}

export type QuestionOutcome = "asked" | "not_found" | "not_active" | "waiting" | "too_many";

interface Row {
  id: string;
  application_id: string;
  code: string | null;
  question: string;
  asked_by: string;
  asked_at: string | Date;
  answer_by: string | Date;
  answer: string | null;
  answered_at: string | Date | null;
}
const iso = (d: string | Date) => new Date(d).toISOString();
const COLUMNS = "id, application_id, code, question, asked_by, asked_at, answer_by, answer, answered_at";
const aad = (orgId: string, applicationId: string, id: string, what: "question" | "answer") => HireApplicationStore.aad(orgId, applicationId, `${what}:${id}`);

export class HireQuestionStore {
  readonly #sql: SqlExecutor;
  readonly #seal: RecordSeal;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, seal: RecordSeal = NO_SEAL, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#seal = seal;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  #read(orgId: OrgId, r: Row): HireQuestion {
    return {
      id: r.id,
      code: r.code,
      question: this.#seal.open(r.question, aad(orgId, r.application_id, r.id, "question")),
      askedBy: r.asked_by,
      askedAt: iso(r.asked_at),
      answerBy: iso(r.answer_by),
      answer: this.#seal.open(r.answer, aad(orgId, r.application_id, r.id, "answer")),
      answeredAt: r.answered_at === null ? null : iso(r.answered_at),
    };
  }

  /** The questions of these applications, by application, the oldest first. For an applicant's own page, whoever asks has shown they are theirs. */
  async of(orgId: OrgId, applicationIds: readonly string[]): Promise<ReadonlyMap<string, readonly HireQuestion[]>> {
    if (applicationIds.length === 0) return new Map();
    const rows = await hireScoped(this.#sql, hireStaff(orgId), (tx) =>
      tx.query<Row>(`SELECT ${COLUMNS} FROM hire_questions WHERE org_id = $1 AND application_id = ANY($2) ORDER BY asked_at, id`, [orgId, [...applicationIds]]),
    );
    const by = new Map<string, HireQuestion[]>();
    for (const r of rows) by.set(r.application_id, [...(by.get(r.application_id) ?? []), this.#read(orgId, r)]);
    return by;
  }

  /** Ask one, if none waits for its answer and there are not `most` already. */
  async ask(
    orgId: OrgId,
    applicationId: string,
    q: { readonly code: string | null; readonly question: string; readonly by: string; readonly answerBy: Date; readonly most: number },
    now: Date,
    outbox: (questionId: string) => readonly OutboxDraft[],
  ): Promise<QuestionOutcome> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      // The application is locked: asked twice at once, it is one question.
      const [a] = await tx.query<{ status: string; round_id: string | null }>(`SELECT status, round_id FROM hire_applications WHERE org_id = $1 AND id = $2 AND erased_at IS NULL FOR UPDATE`, [orgId, applicationId]);
      if (a === undefined) return "not_found";
      if (a.status !== "active") return "not_active";
      const [had] = await tx.query<{ n: number; open: number }>(
        `SELECT count(*)::int AS n, count(*) FILTER (WHERE answer IS NULL AND answer_by > $3)::int AS open FROM hire_questions WHERE org_id = $1 AND application_id = $2`,
        [orgId, applicationId, now],
      );
      if (had!.open > 0) return "waiting";
      if (had!.n >= q.most) return "too_many";
      const id = this.#newId();
      await tx.query(`INSERT INTO hire_questions (org_id, id, application_id, code, question, asked_by, asked_at, answer_by) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`, [
        orgId, id, applicationId, q.code, this.#seal.text(q.question, aad(orgId, applicationId, id, "question")), q.by, now, q.answerBy,
      ]);
      await this.#event(tx, orgId, applicationId, "question_asked", a.round_id, q.by, now);
      await enqueue(tx, orgId, outbox(id), this.#newId);
      return "asked";
    });
  }

  /** The applicant answers, once and in time. False if it is not there, not theirs, answered already, or its day is over. */
  async answer(orgId: OrgId, candidateId: string, applicationId: string, questionId: string, answer: string, now: Date, outbox: (askedBy: string) => readonly OutboxDraft[]): Promise<boolean> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const [a] = await tx.query<{ round_id: string | null }>(`SELECT round_id FROM hire_applications WHERE org_id = $1 AND id = $2 AND candidate_id = $3 AND erased_at IS NULL FOR UPDATE`, [orgId, applicationId, candidateId]);
      if (a === undefined) return false;
      const rows = await tx.query<{ asked_by: string }>(
        `UPDATE hire_questions SET answer = $4, answered_at = $5 WHERE org_id = $1 AND application_id = $2 AND id = $3 AND answer IS NULL AND answer_by > $5 RETURNING asked_by`,
        [orgId, applicationId, questionId, this.#seal.text(answer, aad(orgId, applicationId, questionId, "answer")), now],
      );
      const asked = rows[0];
      if (asked === undefined) return false;
      await this.#event(tx, orgId, applicationId, "question_answered", a.round_id, "candidate", now);
      await enqueue(tx, orgId, outbox(asked.asked_by), this.#newId);
      return true;
    });
  }

  /** What a mail to whoever asked needs, as things are when it is sent: never the words. Null if it is gone, as when the application was erased. */
  async forMail(orgId: OrgId, applicationId: string, questionId: string): Promise<{ readonly answered: boolean; readonly active: boolean; readonly jobId: string; readonly jobTitle: string } | null> {
    return hireScoped(this.#sql, hireStaff(orgId), async (tx) => {
      const [r] = await tx.query<{ answered: boolean; active: boolean; job_id: string; title: string }>(
        `SELECT q.answer IS NOT NULL AS answered, a.status = 'active' AS active, a.job_id, j.title
           FROM hire_questions q JOIN hire_applications a ON a.org_id = q.org_id AND a.id = q.application_id JOIN hire_jobs j ON j.org_id = a.org_id AND j.id = a.job_id
          WHERE q.org_id = $1 AND q.application_id = $2 AND q.id = $3 AND a.erased_at IS NULL`,
        [orgId, applicationId, questionId],
      );
      return r === undefined ? null : { answered: r.answered, active: r.active, jobId: r.job_id, jobTitle: r.title };
    });
  }

  /** In the company's timeline alone: the application's own page has the question itself. */
  async #event(tx: SqlExecutor, orgId: OrgId, applicationId: string, kind: string, roundId: string | null, by: string, at: Date): Promise<void> {
    await tx.query(`INSERT INTO hire_events (org_id, id, application_id, candidate_id, at, kind, round_id, by, detail, candidate_visible) VALUES ($1, $2, $3, NULL, $4, $5, $6, $7, '{}', false)`, [
      orgId, this.#newId(), applicationId, at, kind, roundId, by,
    ]);
  }
}
