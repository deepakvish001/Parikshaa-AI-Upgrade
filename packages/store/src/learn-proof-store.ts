import { proofChange, PROOF_MIN, type OrgId, type ProofCause, type ProofChange, type ProofLevel, type ProofState } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { lifecycleSql } from "./ledger-store.js";
import { practiceStaff } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * "Verified" solves and the Pramaan Score (migration 0126; core proof.ts; docs/learn/PROOF-BUILD.md, P2).
 *
 * Every read and write is in the staff scope, by the service (api learn-proof.ts): the questions' rows hold their
 * answers. Whatever moves the score runs under one lock per learner, and in the transaction that changes what it is made
 * of: the history's last row and the state are never apart.
 */

const iso = (at: string | Date): string => new Date(at).toISOString();
const isoOrNull = (at: string | Date | null): string | null => (at === null ? null : iso(at));

export type ProofCheckKind = "verify" | "recheck";
export type ProofCheckState = "waiting" | "ready" | "open" | "passed" | "failed" | "none";

export interface ProofCheck {
  readonly id: string;
  readonly problemId: string;
  readonly submissionId: string;
  readonly language: string;
  readonly source: string;
  readonly kind: ProofCheckKind;
  readonly state: ProofCheckState;
  /** As they were made, answers and all: read through the API's own checks. */
  readonly questions: unknown;
  readonly answers: unknown;
  readonly rightCount: number | null;
  readonly createdAt: string;
  readonly openedAt: string | null;
  readonly endsAt: string | null;
  readonly finishedAt: string | null;
}

export interface ProofSolveRow {
  readonly problemId: string;
  readonly submissionId: string;
  readonly topic: string;
  readonly level: ProofLevel;
  readonly state: "verified" | "lapsed";
  readonly verifiedAt: string;
  readonly recheckAt: string | null;
  readonly rechecked: boolean;
}

export interface ProofContestRow {
  readonly contestId: string;
  readonly solved: Readonly<Record<ProofLevel, number>>;
  /** A confirmed case stands against it: it gives nothing. */
  readonly setAside: boolean;
}

export interface ProofAppeal {
  readonly id: string;
  readonly body: string;
  readonly filedAt: string;
  readonly outcome: "upheld" | "declined" | null;
  readonly reason: string | null;
  readonly decidedAt: string | null;
}

export interface ProofHistoryRow extends ProofChange {
  readonly seq: number;
  readonly at: string;
  readonly ref: { readonly kind: "problem" | "contest"; readonly id: string; readonly slug: string; readonly title: string };
  readonly sourceId: string | null;
  readonly appeal: ProofAppeal | null;
}

/** An appeal as staff list it. */
export interface StaffProofAppeal extends ProofAppeal {
  readonly learnerId: string;
  readonly learnerName: string;
  readonly decidedBy: string | null;
  readonly row: Omit<ProofHistoryRow, "appeal">;
}

/** What a row of the history came from. */
export interface ProofRef {
  readonly kind: "problem" | "contest";
  readonly id: string;
  readonly sourceId: string | null;
}

interface CheckSql {
  id: string; problem_id: string; submission_id: string; language: string; source: string; kind: ProofCheckKind; state: ProofCheckState; questions: unknown; answers: unknown;
  right_count: number | null; created_at: string | Date; opened_at: string | Date | null; ends_at: string | Date | null; finished_at: string | Date | null;
}
/** So many sets back a question is not asked again: weeks of them, at one a day. */
const ASKED_SETS = 30;
const CHECK = "id, problem_id, submission_id, language, source, kind, state, questions, answers, right_count, created_at, opened_at, ends_at, finished_at";
const toCheck = (r: CheckSql): ProofCheck => ({
  id: r.id,
  problemId: r.problem_id,
  submissionId: r.submission_id,
  language: r.language,
  source: r.source,
  kind: r.kind,
  state: r.state,
  questions: r.questions,
  answers: r.answers,
  rightCount: r.right_count === null ? null : Number(r.right_count),
  createdAt: iso(r.created_at),
  openedAt: isoOrNull(r.opened_at),
  endsAt: isoOrNull(r.ends_at),
  finishedAt: isoOrNull(r.finished_at),
});

interface HistorySql {
  seq: number; at: string | Date; change: number; before: number; after: number; cause: ProofCause; ref_kind: "problem" | "contest"; ref_id: string; ref_slug: string; ref_title: string; source_id: string | null;
  appeal_id: string | null; body: string; filed_at: string | Date; outcome: "upheld" | "declined" | null; reason: string | null; decided_at: string | Date | null;
}
const HISTORY = "h.seq, h.at, h.change, h.before, h.after, h.cause, h.ref_kind, h.ref_id, h.ref_slug, h.ref_title, h.source_id, a.id AS appeal_id, a.body, a.filed_at, a.outcome, a.reason, a.decided_at";
const toRow = (r: HistorySql): Omit<ProofHistoryRow, "appeal"> => ({
  seq: Number(r.seq),
  at: iso(r.at),
  change: Number(r.change),
  before: Number(r.before),
  after: Number(r.after),
  cause: r.cause,
  ref: { kind: r.ref_kind, id: r.ref_id, slug: r.ref_slug, title: r.ref_title },
  sourceId: r.source_id,
});
const toAppeal = (r: HistorySql): ProofAppeal | null => (r.appeal_id === null ? null : { id: r.appeal_id, body: r.body, filedAt: iso(r.filed_at), outcome: r.outcome, reason: r.reason, decidedAt: isoOrNull(r.decided_at) });

/** A person looked at the case and confirmed it, another countersigned it, and the learner was told and heard (core `publicEligible`). */
const STANDS = `i.state IN ('confirmed', 'upheld') AND i.countersigned_at IS NOT NULL AND i.notified_at IS NOT NULL AND i.final_at IS NOT NULL AND i.final_at <= $3`;
/** Its contest was watched: what the exam's rules ask of a candidate is more than nothing. */
const WATCHED = `(coalesce((x.definition #>> '{policy,proctoring,fullscreen,enforce}')::boolean, false) OR x.definition #>> '{policy,proctoring,snapshotEverySeconds}' IS NOT NULL OR coalesce((x.definition #>> '{policy,proctoring,screenShare}')::boolean, false))`;

export class LearnProofStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.sql, practiceStaff(orgId), fn);
  }

  /** One learner's changes one after the other. */
  #locked<T>(orgId: OrgId, learnerId: string, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtextextended($1, 126))`, [`${orgId}/${learnerId}`]);
      return fn(tx);
    });
  }

  /** Every site's organisation, for the hourly sweep. Reads names of nothing. */
  async orgsWithSites(): Promise<readonly OrgId[]> {
    return (await this.sql.query<{ org_id: string }>(`SELECT org_id FROM practice_sites ORDER BY org_id LIMIT 1000`)).map((r) => r.org_id as OrgId);
  }

  // --- the questions ---------------------------------------------------------------------------------------------------

  /** The learner's latest accepted code of a problem, in one of these languages; or one submission of theirs, by its id. */
  async accepted(orgId: OrgId, learnerId: string, problemId: string, options: { readonly languages: readonly string[]; readonly submissionId?: string }): Promise<{ readonly id: string; readonly language: string; readonly answer: string } | null> {
    const [row] = await this.#staff(orgId, (tx) =>
      tx.query<{ id: string; language: string; answer: string }>(
        `SELECT id, language, answer FROM practice_submissions
          WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND status = 'passed' AND language = ANY($4::text[]) AND ($5::text IS NULL OR id = $5) ORDER BY created_at DESC, id DESC LIMIT 1`,
        [orgId, learnerId, problemId, [...options.languages], options.submissionId ?? null],
      ),
    );
    return row ?? null;
  }

  /** The questions under way, on whichever problem: one set at a time. */
  async live(orgId: OrgId, learnerId: string): Promise<ProofCheck | null> {
    const [row] = await this.#staff(orgId, (tx) => tx.query<CheckSql>(`SELECT ${CHECK} FROM learn_proof_checks WHERE org_id = $1 AND learner_id = $2 AND finished_at IS NULL`, [orgId, learnerId]));
    return row === undefined ? null : toCheck(row);
  }

  async check(orgId: OrgId, learnerId: string, id: string): Promise<ProofCheck | null> {
    const [row] = await this.#staff(orgId, (tx) => tx.query<CheckSql>(`SELECT ${CHECK} FROM learn_proof_checks WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [orgId, learnerId, id]));
    return row === undefined ? null : toCheck(row);
  }

  /** The latest set on a problem that is over. */
  async lastOn(orgId: OrgId, learnerId: string, problemId: string): Promise<ProofCheck | null> {
    const [row] = await this.#staff(orgId, (tx) =>
      tx.query<CheckSql>(`SELECT ${CHECK} FROM learn_proof_checks WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND finished_at IS NOT NULL ORDER BY created_at DESC, id DESC LIMIT 1`, [orgId, learnerId, problemId]),
    );
    return row === undefined ? null : toCheck(row);
  }

  /** The questions of the latest sets on a problem that were seen and are over, their answers told; the newest first. */
  async askedOn(orgId: OrgId, learnerId: string, problemId: string): Promise<readonly unknown[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ questions: unknown }>(
        `SELECT questions FROM learn_proof_checks WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND state IN ('passed', 'failed') ORDER BY created_at DESC, id DESC LIMIT ${ASKED_SETS}`,
        [orgId, learnerId, problemId],
      ),
    );
    return rows.map((r) => r.questions);
  }

  /**
   * Ask for a set of questions. One that is there and not seen yet is given up for it when it is about something else;
   * the same one is given back; one being answered stands, and is given back.
   */
  async begin(orgId: OrgId, learnerId: string, draft: Pick<ProofCheck, "problemId" | "submissionId" | "language" | "source" | "kind">, at: Date): Promise<ProofCheck> {
    return this.#locked(orgId, learnerId, async (tx) => {
      const [live] = await tx.query<CheckSql>(`SELECT ${CHECK} FROM learn_proof_checks WHERE org_id = $1 AND learner_id = $2 AND finished_at IS NULL`, [orgId, learnerId]);
      if (live !== undefined && (live.state === "open" || (live.problem_id === draft.problemId && live.submission_id === draft.submissionId && live.kind === draft.kind))) return toCheck(live);
      if (live !== undefined) await tx.query(`DELETE FROM learn_proof_checks WHERE org_id = $1 AND id = $2`, [orgId, live.id]);
      const [row] = await tx.query<CheckSql>(
        `INSERT INTO learn_proof_checks (org_id, id, learner_id, problem_id, submission_id, language, source, kind, state, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'waiting', $9) RETURNING ${CHECK}`,
        [orgId, this.#newId(), learnerId, draft.problemId, draft.submissionId, draft.language, draft.source, draft.kind, at.toISOString()],
      );
      return toCheck(row!);
    });
  }

  /** Put made questions into the set that waits for them; none: it is over, and nobody failed. False when it waits no more. */
  async made(orgId: OrgId, id: string, questions: readonly object[], at: Date): Promise<boolean> {
    const none = questions.length === 0;
    const rows = await this.#staff(orgId, (tx) =>
      tx.query(`UPDATE learn_proof_checks SET state = $3, questions = $4::jsonb, finished_at = CASE WHEN $5 THEN $6::timestamptz END WHERE org_id = $1 AND id = $2 AND state = 'waiting' RETURNING id`, [
        orgId, id, none ? "none" : "ready", JSON.stringify(questions), none, at.toISOString(),
      ]),
    );
    return rows.length > 0;
  }

  /** The learner sees the questions: their time begins. Null when they are not ready, or were opened before. */
  async open(orgId: OrgId, learnerId: string, id: string, at: Date, endsAt: Date): Promise<ProofCheck | null> {
    const [row] = await this.#staff(orgId, (tx) =>
      tx.query<CheckSql>(`UPDATE learn_proof_checks SET state = 'open', opened_at = $4, ends_at = $5 WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND state = 'ready' RETURNING ${CHECK}`, [orgId, learnerId, id, at.toISOString(), endsAt.toISOString()]),
    );
    return row === undefined ? null : toCheck(row);
  }

  /** Sets that wait for the judge, or whose time ran out with nobody there, for the sweep. */
  async leftBehind(orgId: OrgId, now: Date, waitingBefore: Date): Promise<readonly (ProofCheck & { readonly learnerId: string })[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<CheckSql & { learner_id: string }>(
        `SELECT learner_id, ${CHECK} FROM learn_proof_checks WHERE org_id = $1 AND ((state = 'waiting' AND created_at < $3) OR (state = 'open' AND ends_at < $2)) ORDER BY created_at LIMIT 200`,
        [orgId, now.toISOString(), waitingBefore.toISOString()],
      ),
    );
    return rows.map((r) => ({ ...toCheck(r), learnerId: r.learner_id }));
  }

  /**
   * The learner's answers, once: the set is over, and what it says of the solve and the score is written with it. Null
   * when it was over already. `solve`: the problem's topic and level now, kept for a solve that becomes Verified.
   */
  async finish(
    orgId: OrgId,
    learnerId: string,
    id: string,
    result: { readonly passed: boolean; readonly answers: readonly (readonly string[])[]; readonly right: number; readonly at: Date },
    solve: { readonly topic: string; readonly level: ProofLevel; readonly recheckAt: Date },
  ): Promise<{ readonly check: ProofCheck; readonly change: ProofChange | null } | null> {
    return this.#locked(orgId, learnerId, async (tx) => {
      const [row] = await tx.query<CheckSql>(
        `UPDATE learn_proof_checks SET state = $4, answers = $5::jsonb, right_count = $6, finished_at = $7 WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND state = 'open' RETURNING ${CHECK}`,
        [orgId, learnerId, id, result.passed ? "passed" : "failed", JSON.stringify(result.answers), result.right, result.at.toISOString()],
      );
      if (row === undefined) return null;
      const check = toCheck(row);
      const ref: ProofRef = { kind: "problem", id: check.problemId, sourceId: check.id };
      if (check.kind === "verify") {
        if (!result.passed) return { check, change: null };
        await tx.query(
          `INSERT INTO learn_proof_solves (org_id, learner_id, problem_id, submission_id, topic, level, state, verified_at, recheck_at) VALUES ($1, $2, $3, $4, $5, $6, 'verified', $7, $8)
           ON CONFLICT (org_id, learner_id, problem_id) DO UPDATE SET submission_id = excluded.submission_id, topic = excluded.topic, level = excluded.level, state = 'verified', verified_at = excluded.verified_at, recheck_at = excluded.recheck_at, rechecked_at = NULL
           WHERE learn_proof_solves.state = 'lapsed'`,
          [orgId, learnerId, check.problemId, check.submissionId, solve.topic.slice(0, 80), solve.level, result.at.toISOString(), solve.recheckAt.toISOString()],
        );
        return { check, change: await this.#append(tx, orgId, learnerId, "verified", ref, result.at) };
      }
      const moved = await tx.query(
        result.passed
          ? `UPDATE learn_proof_solves SET recheck_at = NULL, rechecked_at = $4 WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND state = 'verified' AND rechecked_at IS NULL RETURNING problem_id`
          : `UPDATE learn_proof_solves SET state = 'lapsed', recheck_at = NULL WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND state = 'verified' AND rechecked_at IS NULL AND $4::timestamptz IS NOT NULL RETURNING problem_id`,
        [orgId, learnerId, check.problemId, result.at.toISOString()],
      );
      return { check, change: moved.length === 0 ? null : await this.#append(tx, orgId, learnerId, result.passed ? "recheck_passed" : "recheck_failed", ref, result.at) };
    });
  }

  /** A re-check no fair question could be made for: asked for again later. */
  async putOff(orgId: OrgId, learnerId: string, problemId: string, until: Date): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE learn_proof_solves SET recheck_at = $4 WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND recheck_at IS NOT NULL`, [orgId, learnerId, problemId, until.toISOString()]));
  }

  // --- what the score is made of, and its history ----------------------------------------------------------------------

  async solves(orgId: OrgId, learnerId: string): Promise<readonly ProofSolveRow[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ problem_id: string; submission_id: string; topic: string; level: ProofLevel; state: "verified" | "lapsed"; verified_at: string | Date; recheck_at: string | Date | null; rechecked_at: string | Date | null }>(
        `SELECT problem_id, submission_id, topic, level, state, verified_at, recheck_at, rechecked_at FROM learn_proof_solves WHERE org_id = $1 AND learner_id = $2 ORDER BY verified_at DESC, problem_id`,
        [orgId, learnerId],
      ),
    );
    return rows.map((r) => ({ problemId: r.problem_id, submissionId: r.submission_id, topic: r.topic, level: r.level, state: r.state, verifiedAt: iso(r.verified_at), recheckAt: isoOrNull(r.recheck_at), rechecked: r.rechecked_at !== null }));
  }

  async contests(orgId: OrgId, learnerId: string): Promise<readonly ProofContestRow[]> {
    return this.#staff(orgId, (tx) => readContests(tx, orgId, learnerId));
  }

  async history(orgId: OrgId, learnerId: string): Promise<readonly ProofHistoryRow[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<HistorySql>(
        `SELECT ${HISTORY} FROM learn_proof_history h LEFT JOIN learn_proof_appeals a ON a.org_id = h.org_id AND a.learner_id = h.learner_id AND a.seq = h.seq WHERE h.org_id = $1 AND h.learner_id = $2 ORDER BY h.seq`,
        [orgId, learnerId],
      ),
    );
    return rows.map((r) => ({ ...toRow(r), appeal: toAppeal(r) }));
  }

  /** What a set of questions did to the score; null when it moved nothing. */
  async changeOf(orgId: OrgId, learnerId: string, checkId: string): Promise<{ readonly change: number; readonly after: number } | null> {
    const [row] = await this.#staff(orgId, (tx) => tx.query<{ change: number; after: number }>(`SELECT change, after FROM learn_proof_history WHERE org_id = $1 AND learner_id = $2 AND ref_kind = 'problem' AND source_id = $3`, [orgId, learnerId, checkId]));
    return row === undefined ? null : { change: Number(row.change), after: Number(row.after) };
  }

  /** The next row, from the last one and the state as it now stands in `tx`. */
  async #append(tx: SqlExecutor, orgId: OrgId, learnerId: string, cause: ProofCause, ref: ProofRef, at: Date): Promise<ProofChange> {
    const [last] = await tx.query<{ seq: number; after: number }>(`SELECT seq, after FROM learn_proof_history WHERE org_id = $1 AND learner_id = $2 ORDER BY seq DESC LIMIT 1`, [orgId, learnerId]);
    const solves = await tx.query<{ topic: string; level: ProofLevel; rechecked: boolean }>(`SELECT topic, level, rechecked_at IS NOT NULL AS rechecked FROM learn_proof_solves WHERE org_id = $1 AND learner_id = $2 AND state = 'verified'`, [orgId, learnerId]);
    const state: ProofState = { solves, contests: (await readContests(tx, orgId, learnerId)).filter((c) => !c.setAside) };
    const row = proofChange(last === undefined ? PROOF_MIN : Number(last.after), state, cause);
    const [named] =
      ref.kind === "problem"
        ? await tx.query<{ slug: string; title: string }>(`SELECT slug, title FROM practice_problems WHERE org_id = $1 AND id = $2`, [orgId, ref.id])
        : await tx.query<{ slug: string; title: string }>(`SELECT slug, title FROM exam_contests WHERE org_id = $1 AND id = $2`, [orgId, ref.id]);
    await tx.query(
      `INSERT INTO learn_proof_history (org_id, learner_id, seq, at, change, before, after, cause, ref_kind, ref_id, ref_slug, ref_title, source_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
      [orgId, learnerId, (last === undefined ? 0 : Number(last.seq)) + 1, at.toISOString(), row.change, row.before, row.after, cause, ref.kind, ref.id, named?.slug ?? ref.id, (named?.title ?? "").slice(0, 300), ref.sourceId],
    );
    return row;
  }

  /**
   * Bring a learner's proctored contests up to date: one whose results are published counts once no case is open on it;
   * one a person's confirmed case stands against gives nothing, and gives again when that case is overturned. An open
   * case alone moves nothing.
   */
  async settleContests(orgId: OrgId, learnerId: string, at: Date): Promise<void> {
    const due = (tx: SqlExecutor) =>
      tx.query<{ contest_id: string; counted: boolean; case_id: string | null; stands: string | null; busy: boolean }>(
        `SELECT c.id AS contest_id, p.contest_id IS NOT NULL AS counted, p.case_id,
                (SELECT i.id FROM integrity_cases i WHERE i.org_id = r.org_id AND i.attempt_id = r.attempt_id AND ${STANDS} ORDER BY i.final_at, i.id LIMIT 1) AS stands,
                EXISTS (SELECT 1 FROM integrity_cases i WHERE i.org_id = r.org_id AND i.attempt_id = r.attempt_id AND i.state IN ('open', 'confirmed', 'appealed') AND NOT (${STANDS})) AS busy
           FROM contest_registrations r
           JOIN exam_contests c ON c.org_id = r.org_id AND c.id = r.contest_id
           JOIN exams x ON x.org_id = c.org_id AND x.id = c.exam_id
           LEFT JOIN learn_proof_contests p ON p.org_id = r.org_id AND p.learner_id = r.learner_id AND p.contest_id = c.id
          WHERE r.org_id = $1 AND r.learner_id = $2 AND r.attempt_id IS NOT NULL
            AND (p.contest_id IS NOT NULL OR (c.state = 'published' AND c.rated AND ${WATCHED} AND r.state = 'registered' AND coalesce(${lifecycleSql("r.org_id", "r.attempt_id")}, '') <> 'attempt_voided'))
          ORDER BY c.results_published_at NULLS FIRST, c.id`,
        [orgId, learnerId, at.toISOString()],
      );
    // Most looks find nothing to do: they take no lock.
    const work = (r: { counted: boolean; case_id: string | null; stands: string | null; busy: boolean }) => (r.counted ? (r.stands !== null) !== (r.case_id !== null) && (r.stands !== null || !r.busy) : r.stands === null && !r.busy);
    if (!(await this.#staff(orgId, due)).some(work)) return;
    await this.#locked(orgId, learnerId, async (tx) => {
      for (const r of (await due(tx)).filter(work)) {
        const ref = { kind: "contest", id: r.contest_id } as const;
        if (r.counted) {
          await tx.query(`UPDATE learn_proof_contests SET case_id = $4 WHERE org_id = $1 AND learner_id = $2 AND contest_id = $3`, [orgId, learnerId, r.contest_id, r.stands]);
          await this.#append(tx, orgId, learnerId, r.stands === null ? "case_overturned" : "case_confirmed", { ...ref, sourceId: r.stands ?? r.case_id }, at);
          continue;
        }
        const [solved] = await tx.query<Record<ProofLevel, string>>(
          `SELECT count(*) FILTER (WHERE level = 'easy') AS easy, count(*) FILTER (WHERE level = 'medium') AS medium, count(*) FILTER (WHERE level = 'hard') AS hard
             FROM (SELECT DISTINCT s.letter, coalesce(q.difficulty, 'medium') AS level
                     FROM contest_submissions s
                     JOIN contest_registrations r ON r.org_id = s.org_id AND r.attempt_id = s.attempt_id
                     LEFT JOIN exam_contest_problems e ON e.org_id = s.org_id AND e.contest_id = s.contest_id AND e.letter = s.letter
                     LEFT JOIN practice_problems q ON q.org_id = s.org_id AND q.id = e.source_problem_id
                    WHERE s.org_id = $1 AND s.contest_id = $3 AND r.learner_id = $2 AND s.verdict = 'accepted' AND s.voided_at IS NULL) one`,
          [orgId, learnerId, r.contest_id],
        );
        const counts = { easy: Number(solved!.easy), medium: Number(solved!.medium), hard: Number(solved!.hard) };
        await tx.query(`INSERT INTO learn_proof_contests (org_id, learner_id, contest_id, easy, medium, hard, counted_at) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [orgId, learnerId, r.contest_id, counts.easy, counts.medium, counts.hard, at.toISOString()]);
        // One nobody solved anything in is kept, so that it is not looked at again, and is no change of the score.
        if (counts.easy + counts.medium + counts.hard > 0) await this.#append(tx, orgId, learnerId, "contest", { ...ref, sourceId: null }, at);
      }
    });
  }

  /** The learners a contest's result or case may have moved, for the sweep. */
  async contestLearners(orgId: OrgId, since: Date): Promise<readonly string[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ learner_id: string }>(
        `SELECT DISTINCT r.learner_id FROM contest_registrations r JOIN exam_contests c ON c.org_id = r.org_id AND c.id = r.contest_id JOIN learners l ON l.org_id = r.org_id AND l.id = r.learner_id
          WHERE r.org_id = $1 AND r.attempt_id IS NOT NULL AND c.state = 'published' AND l.erased_at IS NULL
            AND (c.results_published_at > $2 OR EXISTS (SELECT 1 FROM integrity_cases i WHERE i.org_id = r.org_id AND i.attempt_id = r.attempt_id AND greatest(i.final_at, i.decided_at) > $2))
          ORDER BY 1 LIMIT 5000`,
        [orgId, since.toISOString()],
      ),
    );
    return rows.map((r) => r.learner_id);
  }

  // --- the learner's word, and a person's answer -----------------------------------------------------------------------

  /** File an appeal of a re-check's row. Null: no such row to appeal; false: it has one already. */
  async appeal(orgId: OrgId, learnerId: string, seq: number, body: string, at: Date): Promise<boolean | null> {
    return this.#locked(orgId, learnerId, async (tx) => {
      const [row] = await tx.query<{ cause: ProofCause }>(`SELECT cause FROM learn_proof_history WHERE org_id = $1 AND learner_id = $2 AND seq = $3`, [orgId, learnerId, seq]);
      if (row?.cause !== "recheck_failed") return null;
      const rows = await tx.query(`INSERT INTO learn_proof_appeals (org_id, id, learner_id, seq, body, filed_at) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (org_id, learner_id, seq) DO NOTHING RETURNING id`, [orgId, this.#newId(), learnerId, seq, body, at.toISOString()]);
      return rows.length > 0;
    });
  }

  /** Appeals for staff: those waiting, the oldest first, or the latest answered. */
  async appeals(orgId: OrgId, open: boolean): Promise<readonly StaffProofAppeal[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<HistorySql & { learner_id: string; name: string; decided_by: string | null }>(
        `SELECT ${HISTORY}, a.learner_id, a.decided_by, l.name FROM learn_proof_appeals a
           JOIN learn_proof_history h ON h.org_id = a.org_id AND h.learner_id = a.learner_id AND h.seq = a.seq JOIN learners l ON l.org_id = a.org_id AND l.id = a.learner_id
          WHERE a.org_id = $1 AND (a.outcome IS NULL) = $2 ORDER BY ${open ? "a.filed_at" : "a.decided_at DESC"}, a.id LIMIT 200`,
        [orgId, open],
      ),
    );
    return rows.map((r) => ({ ...toAppeal(r)!, learnerId: r.learner_id, learnerName: r.name, decidedBy: r.decided_by, row: toRow(r) }));
  }

  /**
   * A person's answer to an appeal, once. Upheld: the solve is Verified again (when it is not already) and the history
   * gets a row that gives back what it is worth now; the old row stays as it was. Null when there is none waiting.
   */
  async answerAppeal(orgId: OrgId, id: string, answer: { readonly upheld: boolean; readonly reason: string; readonly by: string; readonly at: Date; readonly recheckAt: Date }): Promise<{ readonly learnerId: string } | null> {
    const [found] = await this.#staff(orgId, (tx) => tx.query<{ learner_id: string }>(`SELECT learner_id FROM learn_proof_appeals WHERE org_id = $1 AND id = $2 AND outcome IS NULL`, [orgId, id]));
    if (found === undefined) return null;
    const learnerId = found.learner_id;
    return this.#locked(orgId, learnerId, async (tx) => {
      const [appeal] = await tx.query<{ seq: number }>(`UPDATE learn_proof_appeals SET outcome = $3, reason = $4, decided_by = $5, decided_at = $6 WHERE org_id = $1 AND id = $2 AND outcome IS NULL RETURNING seq`, [
        orgId, id, answer.upheld ? "upheld" : "declined", answer.reason, answer.by, answer.at.toISOString(),
      ]);
      if (appeal === undefined) return null;
      if (!answer.upheld) return { learnerId };
      const [row] = await tx.query<{ ref_id: string }>(`SELECT ref_id FROM learn_proof_history WHERE org_id = $1 AND learner_id = $2 AND seq = $3`, [orgId, learnerId, appeal.seq]);
      const back = await tx.query(`UPDATE learn_proof_solves SET state = 'verified', recheck_at = $4 WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND state = 'lapsed' RETURNING problem_id`, [orgId, learnerId, row!.ref_id, answer.recheckAt.toISOString()]);
      if (back.length > 0) await this.#append(tx, orgId, learnerId, "appeal_upheld", { kind: "problem", id: row!.ref_id, sourceId: id }, answer.at);
      return { learnerId };
    });
  }

  async companies(orgId: OrgId, learnerId: string): Promise<boolean> {
    const [row] = await this.#staff(orgId, (tx) => tx.query<{ companies: boolean }>(`SELECT companies FROM learn_proof_settings WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]));
    return row?.companies === true;
  }
  async setCompanies(orgId: OrgId, learnerId: string, yes: boolean, at: Date): Promise<void> {
    await this.#staff(orgId, (tx) =>
      tx.query(`INSERT INTO learn_proof_settings (org_id, learner_id, companies, updated_at) VALUES ($1, $2, $3, $4) ON CONFLICT (org_id, learner_id) DO UPDATE SET companies = excluded.companies, updated_at = excluded.updated_at`, [orgId, learnerId, yes, at.toISOString()]),
    );
  }

  /**
   * What says a solve is worth an earlier second look: how soon it came after the learner's answer to another problem
   * (minutes; null for none before), and whether somebody else's accepted code of the problem is the same text. Neither
   * says anything was wrong, and neither moves the score.
   */
  async signals(orgId: OrgId, learnerId: string, submissionId: string): Promise<{ readonly minutes: number | null; readonly same: boolean }> {
    const [row] = await this.#staff(orgId, (tx) =>
      tx.query<{ minutes: string | null; same: boolean }>(
        `SELECT extract(epoch FROM s.created_at - (SELECT max(b.created_at) FROM practice_submissions b WHERE b.org_id = s.org_id AND b.learner_id = s.learner_id AND b.problem_id <> s.problem_id AND b.created_at < s.created_at)) / 60 AS minutes,
                length(s.answer) >= 300 AND EXISTS (SELECT 1 FROM practice_submissions o WHERE o.org_id = s.org_id AND o.problem_id = s.problem_id AND o.learner_id <> s.learner_id AND o.status = 'passed' AND md5(o.answer) = md5(s.answer)) AS same
           FROM practice_submissions s WHERE s.org_id = $1 AND s.learner_id = $2 AND s.id = $3`,
        [orgId, learnerId, submissionId],
      ),
    );
    return { minutes: row?.minutes == null ? null : Number(row.minutes), same: row?.same === true };
  }
}

async function readContests(tx: SqlExecutor, orgId: OrgId, learnerId: string): Promise<readonly ProofContestRow[]> {
  const rows = await tx.query<{ contest_id: string; easy: number; medium: number; hard: number; case_id: string | null }>(`SELECT contest_id, easy, medium, hard, case_id FROM learn_proof_contests WHERE org_id = $1 AND learner_id = $2 ORDER BY counted_at, contest_id`, [orgId, learnerId]);
  return rows.map((r) => ({ contestId: r.contest_id, solved: { easy: Number(r.easy), medium: Number(r.medium), hard: Number(r.hard) }, setAside: r.case_id !== null }));
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_PROOF_DATA: LearnerDataPart = {
  key: "proof",
  erase: async (tx, orgId, learnerId) => {
    await tx.query(`SELECT set_config('parikshaa.proof_erase', $1, true)`, [learnerId]);
    await tx.query(`DELETE FROM learn_proof_appeals WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM learn_proof_history WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM learn_proof_contests WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM learn_proof_solves WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM learn_proof_checks WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM learn_proof_settings WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`SELECT set_config('parikshaa.proof_erase', '', true)`);
  },
  read: async (tx, orgId, learnerId) => {
    const all = (sql: string) => tx.query(sql, [orgId, learnerId]);
    const history = await all(`SELECT seq, at, change, before, after, cause, ref_kind, ref_title FROM learn_proof_history WHERE org_id = $1 AND learner_id = $2 ORDER BY seq`);
    // The questions with their answers only once they are over.
    const checks = await all(
      `SELECT problem_id, language, kind, state, CASE WHEN finished_at IS NULL THEN NULL ELSE questions END AS questions, answers, right_count, created_at, finished_at FROM learn_proof_checks WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at, id`,
    );
    const solves = await all(`SELECT problem_id, topic, level, state, verified_at, recheck_at, rechecked_at FROM learn_proof_solves WHERE org_id = $1 AND learner_id = $2 ORDER BY verified_at, problem_id`);
    const contests = await all(`SELECT contest_id, easy, medium, hard, counted_at FROM learn_proof_contests WHERE org_id = $1 AND learner_id = $2 ORDER BY counted_at, contest_id`);
    const appeals = await all(`SELECT seq, body, filed_at, outcome, reason, decided_at FROM learn_proof_appeals WHERE org_id = $1 AND learner_id = $2 ORDER BY filed_at, seq`);
    const [settings] = await all(`SELECT companies, updated_at FROM learn_proof_settings WHERE org_id = $1 AND learner_id = $2`);
    return history.length + checks.length + solves.length + contests.length + appeals.length === 0 && settings === undefined ? null : { history, checks, solves, contests, appeals, settings: settings ?? null };
  },
};
