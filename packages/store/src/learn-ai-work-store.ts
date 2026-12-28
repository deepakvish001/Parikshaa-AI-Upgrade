import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Work with AI (migration 0121): what a learner has done in it, one row a drill, lesson, lab or code to read. Every read
 * and write runs in the learner's own scope: staff see none of it. What a row's `state` holds is the API's
 * (learn-ai-work.ts); it is read back through its checks.
 */
export type AiWorkKind = "drill" | "read" | "lesson" | "lab";

export interface AiWorkRow {
  readonly kind: AiWorkKind;
  readonly item: string;
  readonly state: unknown;
  readonly doneAt: Date | null;
  readonly updatedAt: Date;
}

/** What a learner did without an AI beside them: problems passed, questions right, stage tests passed. */
export interface AloneCounts {
  readonly problems: number;
  readonly quiz: number;
  readonly stageTests: number;
}

interface Row {
  kind: AiWorkKind; item: string; state: unknown; done_at: string | Date | null; updated_at: string | Date;
}
const COLUMNS = `kind, item, state, done_at, updated_at`;
const toRow = (r: Row): AiWorkRow => ({ kind: r.kind, item: r.item, state: r.state, doneAt: r.done_at === null ? null : new Date(r.done_at), updatedAt: new Date(r.updated_at) });

export class LearnAiWorkStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.sql = sql;
  }

  /** All of it, the newest change first. */
  async all(orgId: OrgId, learnerId: string): Promise<readonly AiWorkRow[]> {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) => tx.query<Row>(`SELECT ${COLUMNS} FROM learn_ai_work WHERE org_id = $1 AND learner_id = $2 ORDER BY updated_at DESC, kind, item`, [orgId, learnerId]));
    return rows.map(toRow);
  }

  async one(orgId: OrgId, learnerId: string, kind: AiWorkKind, item: string): Promise<AiWorkRow | null> {
    const [row] = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) => tx.query<Row>(`SELECT ${COLUMNS} FROM learn_ai_work WHERE org_id = $1 AND learner_id = $2 AND kind = $3 AND item = $4`, [orgId, learnerId, kind, item]));
    return row === undefined ? null : toRow(row);
  }

  /**
   * Move one thing on: `next` is given it as it stands (null before the first time) and answers what it becomes. One
   * learner's changes run one after the other, so two tabs never write over each other's; keep `next` quick.
   */
  async change<S extends object>(orgId: OrgId, learnerId: string, kind: AiWorkKind, item: string, at: Date, next: (now: AiWorkRow | null) => { readonly state: S; readonly done: boolean }): Promise<{ readonly state: S; readonly doneAt: Date | null }> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtextextended($1, 121))`, [`${orgId}/${learnerId}`]);
      const [was] = await tx.query<Row>(`SELECT ${COLUMNS} FROM learn_ai_work WHERE org_id = $1 AND learner_id = $2 AND kind = $3 AND item = $4`, [orgId, learnerId, kind, item]);
      const { state, done } = next(was === undefined ? null : toRow(was));
      const [row] = await tx.query<{ done_at: string | Date | null }>(
        `INSERT INTO learn_ai_work (org_id, learner_id, kind, item, state, done_at, created_at, updated_at) VALUES ($1, $2, $3, $4, $5::jsonb, CASE WHEN $6 THEN $7::timestamptz END, $7, $7)
         ON CONFLICT (org_id, learner_id, kind, item) DO UPDATE SET state = excluded.state, done_at = coalesce(learn_ai_work.done_at, excluded.done_at), updated_at = excluded.updated_at
         RETURNING done_at`,
        [orgId, learnerId, kind, item, JSON.stringify(state), done, at.toISOString()],
      );
      return { state, doneAt: row!.done_at === null ? null : new Date(row!.done_at) };
    });
  }

  async alone(orgId: OrgId, learnerId: string): Promise<AloneCounts> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) => {
      const [solved] = await tx.query<{ problems: string; quiz: string }>(
        `SELECT count(*) FILTER (WHERE p.question->>'kind' = 'code') AS problems, count(*) FILTER (WHERE p.question->>'kind' <> 'code') AS quiz
           FROM (SELECT DISTINCT problem_id FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND status = 'passed') s
           JOIN practice_problems p ON p.org_id = $1 AND p.id = s.problem_id`,
        [orgId, learnerId],
      );
      const [tests] = await tx.query<{ n: string }>(`SELECT count(DISTINCT checkpoint_id) AS n FROM prep_checkpoint_attempts WHERE org_id = $1 AND learner_id = $2 AND passed`, [orgId, learnerId]);
      return { problems: Number(solved?.problems ?? 0), quiz: Number(solved?.quiz ?? 0), stageTests: Number(tests?.n ?? 0) };
    });
  }
}

/** What this table keeps of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_AI_WORK_DATA: LearnerDataPart = {
  key: "aiWork",
  erase: (tx, orgId, learnerId) => tx.query(`DELETE FROM learn_ai_work WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
  read: async (tx, orgId, learnerId) => {
    const rows = await tx.query(`SELECT kind, item, state, done_at, created_at, updated_at FROM learn_ai_work WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at, kind, item`, [orgId, learnerId]);
    return rows.length === 0 ? null : rows;
  },
};
