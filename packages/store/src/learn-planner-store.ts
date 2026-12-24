import { randomUUID } from "node:crypto";
import type { OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { LearnSettingsChanged, type StoredLearnSettings } from "./learn-settings-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceStaff, type PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The planner (TP3): its tables (migration 0103), and its reads of the study plan's (0019: `prep_plans`, `prep_tasks`,
 * `prep_focus`), which it shares with the plan of before. Lane C's own file (docs/learn/launch/tp-all/SEAM.md). Every
 * read and write runs in `learnScoped` (learn-catalog-store.ts): the learner's own scope, or the staff scope for what a
 * site keeps.
 *
 * What changes a plan's days runs under one lock per learner (`#locked`): two tabs that adjust, take a break or create
 * at once do it one after the other, each on what the other left.
 */

/** A session is taken as going on for this long after the task bar last wrote. */
export const TIMER_GRACE_SECONDS = 180;
const SESSION_CAP = 43_200;

export interface StoredPlanDraft {
  readonly id: string;
  readonly step: string;
  readonly draft: unknown;
  readonly updatedAt: string;
}

export interface PlannerPlan {
  readonly id: string;
  readonly mode: "track" | "sprints";
  readonly name: string;
  readonly startsOn: string;
  readonly deadline: string;
  readonly dailyMinutes: number;
  readonly weekendMinutes: number | null;
  readonly offDays: readonly number[];
  /** What it was made from (`setup`, 0103): the code language, the subjects with their levels, and the company problems its learner took out. */
  readonly codeLang: string | null;
  readonly subjects: readonly { readonly subject: string; readonly level: string }[];
  readonly without: readonly string[];
}

export interface PlannerTaskRow {
  readonly id: string;
  readonly day: string;
  readonly sprint: number;
  readonly position: number;
  readonly kind: "learn" | "practice" | "revise" | "custom";
  readonly itemId: string | null;
  readonly title: string;
  readonly topic: string;
  /** The companies it was asked at, when that is why it is in the plan (0114). */
  readonly askedBy: readonly string[];
  readonly quiz: boolean;
  readonly estMinutes: number;
  readonly doneAt: string | null;
  readonly movedFrom: string | null;
  readonly problem: { readonly slug: string; readonly difficulty: "easy" | "medium" | "hard" } | null;
  readonly lesson: { readonly slug: string } | null;
}

export interface PlanBreak {
  readonly id: string;
  readonly from: string;
  readonly to: string;
}

export interface SprintWrap {
  readonly sprint: number;
  readonly tasks: number;
  readonly spentMinutes: number;
  readonly plannedMinutes: number;
  readonly on: string;
}

/** A plan as it stands: its tasks in order, its breaks. */
export interface PlannerState {
  readonly plan: PlannerPlan;
  readonly tasks: readonly PlannerTaskRow[];
  readonly breaks: readonly PlanBreak[];
}

export interface NewTask {
  readonly day: string;
  readonly sprint: number;
  readonly position: number;
  readonly kind: PlannerTaskRow["kind"];
  readonly itemId: string | null;
  readonly title: string;
  readonly topic: string;
  readonly askedBy: readonly string[];
  readonly quiz: boolean;
  readonly estMinutes: number;
}

export interface NewPlannerPlan {
  readonly draftId: string;
  readonly name: string;
  readonly startsOn: string;
  readonly deadline: string;
  readonly dailyMinutes: number;
  readonly weekendMinutes: number | null;
  readonly offDays: readonly number[];
  readonly setup: unknown;
}

/** What a change of a plan's days writes, worked out from the state read under the lock. */
export interface PlanChange {
  readonly settings?: { readonly deadline: string; readonly dailyMinutes: number; readonly weekendMinutes: number | null; readonly offDays: readonly number[] };
  /** `done`: as it was read; a task finished (or opened again) since then stays where it is. */
  readonly moves: readonly { readonly id: string; readonly day: string; readonly sprint: number; readonly position: number; readonly done: boolean; readonly missed: boolean }[];
  readonly drop: readonly string[];
  readonly add: readonly NewTask[];
  readonly startBreak?: { readonly from: string; readonly to: string };
  /** End this break on `to`. */
  readonly endBreak?: { readonly id: string; readonly to: string };
}

interface PlanRow {
  readonly id: string;
  readonly mode: "track" | "sprints";
  readonly name: string;
  readonly starts_on: string;
  readonly deadline: string;
  readonly daily_minutes: number;
  readonly weekend_minutes: number | null;
  readonly off_days: number[];
  readonly code_lang: string | null;
  readonly subjects: unknown;
  readonly without: unknown;
}

interface TaskRow {
  readonly id: string;
  readonly day: string;
  readonly sprint: number;
  readonly position: number;
  readonly kind: PlannerTaskRow["kind"];
  readonly item_id: string | null;
  readonly title: string;
  readonly topic: string;
  readonly asked_by: string[];
  readonly quiz: boolean;
  readonly est_minutes: number;
  readonly done_at: string | Date | null;
  readonly moved_from: string | null;
}

const iso = (v: string | Date): string => new Date(v).toISOString();
const json = (v: unknown): unknown => (typeof v === "string" ? (JSON.parse(v) as unknown) : v);

const PLAN_SQL = `SELECT id, mode, name, to_char(coalesce(starts_on, (created_at AT TIME ZONE 'Asia/Kolkata')::date), 'YYYY-MM-DD') AS starts_on,
                         to_char(deadline, 'YYYY-MM-DD') AS deadline, daily_minutes, weekend_minutes, off_days,
                         setup->>'codeLang' AS code_lang, setup->'subjects' AS subjects, setup->'without' AS without
                    FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND status = 'active'`;

const toPlan = (r: PlanRow): PlannerPlan => ({
  id: r.id,
  mode: r.mode,
  name: r.name,
  startsOn: r.starts_on,
  deadline: r.deadline,
  dailyMinutes: Number(r.daily_minutes),
  weekendMinutes: r.weekend_minutes === null ? null : Number(r.weekend_minutes),
  offDays: r.off_days.map(Number),
  codeLang: r.code_lang,
  subjects: (json(r.subjects) ?? []) as PlannerPlan["subjects"],
  without: (json(r.without) ?? []) as readonly string[],
});

async function readTasks(tx: SqlExecutor, orgId: OrgId, learnerId: string, planId: string): Promise<readonly PlannerTaskRow[]> {
  const rows = await tx.query<TaskRow>(
    `SELECT id, to_char(day, 'YYYY-MM-DD') AS day, sprint, position, kind, item_id, title, topic, asked_by, quiz, est_minutes, done_at, to_char(rescheduled_from, 'YYYY-MM-DD') AS moved_from
       FROM prep_tasks WHERE org_id = $1 AND learner_id = $2 AND plan_id = $3
      ORDER BY prep_tasks.day, position, id`,
    [orgId, learnerId, planId],
  );
  // Each item's own small columns, by id: no question, body or translation is opened. Not a join: right after a big plan
  // is made its rows are in no statistics yet, and the planner then read every lesson once a task (0114, 2,000 items).
  const idsOf = (not: PlannerTaskRow["kind"]) => [...new Set(rows.flatMap((r) => (r.item_id === null || r.kind === not ? [] : [r.item_id])))];
  const problems = new Map((await tx.query<{ id: string; slug: string; difficulty: "easy" | "medium" | "hard" }>(`SELECT id, slug, difficulty FROM practice_problems WHERE org_id = $1 AND id = ANY($2::text[])`, [orgId, idsOf("learn")])).map((p) => [p.id, p]));
  const lessons = new Map((await tx.query<{ id: string; slug: string }>(`SELECT id, slug FROM prep_lessons WHERE org_id = $1 AND id = ANY($2::text[])`, [orgId, idsOf("practice")])).map((l) => [l.id, l]));
  const found = <T>(map: ReadonlyMap<string, T>, r: TaskRow, not: PlannerTaskRow["kind"]): T | undefined => (r.item_id === null || r.kind === not ? undefined : map.get(r.item_id));
  return rows.map((r) => ({
    id: r.id,
    day: r.day,
    sprint: Number(r.sprint),
    position: Number(r.position),
    kind: r.kind,
    itemId: r.item_id,
    title: r.title,
    topic: r.topic,
    askedBy: r.asked_by,
    quiz: r.quiz,
    estMinutes: Number(r.est_minutes),
    doneAt: r.done_at === null ? null : iso(r.done_at),
    movedFrom: r.moved_from,
    problem: found(problems, r, "learn") ?? null,
    lesson: found(lessons, r, "practice") ?? null,
  }));
}

const readBreaks = async (tx: SqlExecutor, orgId: OrgId, planId: string): Promise<readonly PlanBreak[]> =>
  (
    await tx.query<{ id: string; from_day: string; to_day: string }>(
      `SELECT id, to_char(from_day, 'YYYY-MM-DD') AS from_day, to_char(to_day, 'YYYY-MM-DD') AS to_day
         FROM learn_plan_breaks WHERE org_id = $1 AND plan_id = $2 ORDER BY from_day, created_at`,
      [orgId, planId],
    )
  ).map((r) => ({ id: r.id, from: r.from_day, to: r.to_day }));

async function insertTasks(tx: SqlExecutor, orgId: OrgId, learnerId: string, planId: string, tasks: readonly NewTask[]): Promise<void> {
  if (tasks.length === 0) return;
  await tx.query(
    `INSERT INTO prep_tasks (org_id, id, plan_id, learner_id, day, sprint, position, kind, item_id, title, topic, asked_by, quiz, est_minutes)
     SELECT $1, x.id, $2, $3, x.day, x.sprint, x.position, x.kind, x.item_id, x.title, x.topic, x.asked_by, x.quiz, x.est
       FROM jsonb_to_recordset($4::jsonb) AS x(id text, day date, sprint int, position int, kind text, item_id text, title text, topic text, asked_by text[], quiz boolean, est int)`,
    [
      orgId,
      planId,
      learnerId,
      JSON.stringify(
        tasks.map((t) => ({ id: randomUUID(), day: t.day, sprint: t.sprint, position: t.position, kind: t.kind, item_id: t.itemId, title: t.title.slice(0, 200), topic: t.topic.slice(0, 200), asked_by: t.askedBy.slice(0, 10), quiz: t.quiz, est: t.estMinutes })),
      ),
    ],
  );
}

export class LearnPlannerStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.sql = sql;
  }

  /** Under the learner's plan lock, held until the transaction ends. */
  #locked<T>(scope: LearnerScope, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.sql, scope, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtextextended($1, 103))`, [`${scope.orgId}|${scope.learnerId}`]);
      return fn(tx);
    });
  }

  // --- what staff keep ----------------------------------------------------------------------------

  async settings(scope: PracticeScope): Promise<StoredLearnSettings | null> {
    const rows = await learnScoped(this.sql, scope, (tx) =>
      tx.query<{ config: unknown; version: number; updated_by: string; updated_at: string | Date }>(`SELECT config, version, updated_by, updated_at FROM learn_planner_settings WHERE org_id = $1`, [scope.orgId]),
    );
    const r = rows[0];
    return r === undefined ? null : { config: json(r.config), version: Number(r.version), updatedBy: r.updated_by, updatedAt: iso(r.updated_at) };
  }

  /** Save the setting read at `expected` (0: none saved yet); LearnSettingsChanged when someone saved since. */
  async saveSettings(orgId: OrgId, config: unknown, by: string, expected: number): Promise<StoredLearnSettings> {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      // As learn-settings-store.ts `save`: the version is checked by the statement itself, so of two saves at once one wins.
      const rows = await tx.query<{ version: number; updated_by: string; updated_at: string | Date }>(
        expected === 0
          ? `INSERT INTO learn_planner_settings (org_id, config, updated_by) VALUES ($1, $2::jsonb, $3)
               ON CONFLICT (org_id) DO NOTHING RETURNING version, updated_by, updated_at`
          : `UPDATE learn_planner_settings SET config = $2::jsonb, version = version + 1, updated_by = $3, updated_at = now()
              WHERE org_id = $1 AND version = $4 RETURNING version, updated_by, updated_at`,
        expected === 0 ? [orgId, JSON.stringify(config), by] : [orgId, JSON.stringify(config), by, expected],
      );
      const r = rows[0];
      if (r === undefined) {
        const [now] = await tx.query<{ version: number }>(`SELECT version FROM learn_planner_settings WHERE org_id = $1`, [orgId]);
        throw new LearnSettingsChanged(Number(now?.version ?? 0));
      }
      return { config, version: Number(r.version), updatedBy: r.updated_by, updatedAt: iso(r.updated_at) };
    });
  }

  // --- the wizard's draft -------------------------------------------------------------------------

  async draft(scope: LearnerScope): Promise<StoredPlanDraft | null> {
    const rows = await learnScoped(this.sql, scope, (tx) =>
      tx.query<{ id: string; step: string; draft: unknown; updated_at: string | Date }>(`SELECT id, step, draft, updated_at FROM learn_plan_drafts WHERE org_id = $1 AND learner_id = $2`, [scope.orgId, scope.learnerId]),
    );
    const r = rows[0];
    return r === undefined ? null : { id: r.id, step: r.step, draft: json(r.draft), updatedAt: iso(r.updated_at) };
  }

  /** Keep the draft: one a learner, so the last save wins. Its id stays its own from the first save. */
  async saveDraft(scope: LearnerScope, step: string, draft: unknown, at: Date): Promise<StoredPlanDraft> {
    const rows = await learnScoped(this.sql, scope, (tx) =>
      tx.query<{ id: string }>(
        `INSERT INTO learn_plan_drafts (org_id, learner_id, id, step, draft, updated_at) VALUES ($1, $2, $3, $4, $5::jsonb, $6)
         ON CONFLICT (org_id, learner_id) DO UPDATE SET step = EXCLUDED.step, draft = EXCLUDED.draft, updated_at = EXCLUDED.updated_at
         RETURNING id`,
        [scope.orgId, scope.learnerId, randomUUID(), step, JSON.stringify(draft), at],
      ),
    );
    return { id: rows[0]!.id, step, draft, updatedAt: at.toISOString() };
  }

  async dropDraft(scope: LearnerScope): Promise<void> {
    await learnScoped(this.sql, scope, (tx) => tx.query(`DELETE FROM learn_plan_drafts WHERE org_id = $1 AND learner_id = $2`, [scope.orgId, scope.learnerId]));
  }

  /** The ids behind these slugs, published ones only: `lesson:<slug>` and `problem:<slug>` to the id a task keeps. */
  async itemIds(scope: PracticeScope, lessons: readonly string[], problems: readonly string[]): Promise<ReadonlyMap<string, string>> {
    return learnScoped(this.sql, scope, async (tx) => {
      const [l, p] = [
        lessons.length === 0 ? [] : await tx.query<{ id: string; slug: string }>(`SELECT id, slug FROM prep_lessons WHERE org_id = $1 AND slug = ANY($2::text[])`, [scope.orgId, [...lessons]]),
        problems.length === 0 ? [] : await tx.query<{ id: string; slug: string }>(`SELECT id, slug FROM practice_problems WHERE org_id = $1 AND slug = ANY($2::text[])`, [scope.orgId, [...problems]]),
      ];
      return new Map([...l.map((r) => [`lesson:${r.slug}`, r.id] as const), ...p.map((r) => [`problem:${r.slug}`, r.id] as const)]);
    });
  }

  // --- the plan -----------------------------------------------------------------------------------

  /**
   * Start a plan from a draft, setting aside one already active (its tasks are kept). The draft goes with it. Sent
   * twice, at once or later, the draft makes one plan: the second finds the first by `draftId`.
   */
  async create(scope: LearnerScope, plan: NewPlannerPlan, tasks: readonly NewTask[]): Promise<{ readonly id: string; readonly created: boolean }> {
    return this.#locked(scope, async (tx) => {
      const [made] = await tx.query<{ id: string }>(`SELECT id FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND draft_id = $3`, [scope.orgId, scope.learnerId, plan.draftId]);
      if (made !== undefined) return { id: made.id, created: false };
      await tx.query(`UPDATE prep_plans SET status = 'archived' WHERE org_id = $1 AND learner_id = $2 AND status = 'active'`, [scope.orgId, scope.learnerId]);
      const id = randomUUID();
      await tx.query(
        `INSERT INTO prep_plans (org_id, id, learner_id, track_id, level, deadline, daily_minutes, weekend_minutes, off_days, mode, name, starts_on, setup, draft_id)
         VALUES ($1, $2, $3, NULL, 'intermediate', $4, $5, $6, $7, 'sprints', $8, $9, $10::jsonb, $11)`,
        [scope.orgId, id, scope.learnerId, plan.deadline, plan.dailyMinutes, plan.weekendMinutes, [...plan.offDays], plan.name, plan.startsOn, JSON.stringify(plan.setup), plan.draftId],
      );
      await insertTasks(tx, scope.orgId, scope.learnerId, id, tasks);
      await tx.query(`DELETE FROM learn_plan_drafts WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [scope.orgId, scope.learnerId, plan.draftId]);
      return { id, created: true };
    });
  }

  /** Whether a plan was made from this draft. */
  async madeFrom(scope: LearnerScope, draftId: string): Promise<boolean> {
    return (await learnScoped(this.sql, scope, (tx) => tx.query(`SELECT 1 FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND draft_id = $3 AND status = 'active'`, [scope.orgId, scope.learnerId, draftId]))).length > 0;
  }

  async plan(scope: LearnerScope): Promise<PlannerPlan | null> {
    const rows = await learnScoped(this.sql, scope, (tx) => tx.query<PlanRow>(PLAN_SQL, [scope.orgId, scope.learnerId]));
    return rows[0] === undefined ? null : toPlan(rows[0]);
  }

  /** The active plan with its tasks, breaks, wrapped sprints and the time spent on each task; null when there is none. */
  async read(scope: LearnerScope, now: Date): Promise<(PlannerState & { readonly wraps: readonly SprintWrap[]; readonly spent: ReadonlyMap<string, number>; readonly running: string | null }) | null> {
    return learnScoped(this.sql, scope, async (tx) => {
      const [r] = await tx.query<PlanRow>(PLAN_SQL, [scope.orgId, scope.learnerId]);
      if (r === undefined) return null;
      const wraps = await tx.query<{ sprint: number; tasks: number; spent_minutes: number; planned_minutes: number; on: string }>(
        `SELECT sprint, tasks, spent_minutes, planned_minutes, to_char(wrapped_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD') AS on
           FROM learn_plan_sprints WHERE org_id = $1 AND plan_id = $2 ORDER BY sprint`,
        [scope.orgId, r.id],
      );
      const spent = await tx.query<{ task_id: string; seconds: string | number; open: boolean }>(
        `SELECT f.task_id, bool_or(f.ended_at IS NULL AND f.seen_at IS NOT NULL AND f.seen_at > $4::timestamptz - make_interval(secs => ${TIMER_GRACE_SECONDS})) AS open,
                sum(CASE WHEN f.ended_at IS NOT NULL THEN coalesce(f.seconds, 0)
                         WHEN f.seen_at IS NULL THEN 0
                         ELSE greatest(0, least(${SESSION_CAP}, extract(epoch FROM (least($4::timestamptz, f.seen_at + make_interval(secs => 60)) - f.started_at)))) END)::int AS seconds
           FROM prep_focus f JOIN prep_tasks t ON t.org_id = f.org_id AND t.id = f.task_id AND t.plan_id = $3
          WHERE f.org_id = $1 AND f.learner_id = $2 AND f.task_id IS NOT NULL
          GROUP BY f.task_id`,
        [scope.orgId, scope.learnerId, r.id, now],
      );
      return {
        plan: toPlan(r),
        tasks: await readTasks(tx, scope.orgId, scope.learnerId, r.id),
        breaks: await readBreaks(tx, scope.orgId, r.id),
        wraps: wraps.map((w) => ({ sprint: Number(w.sprint), tasks: Number(w.tasks), spentMinutes: Number(w.spent_minutes), plannedMinutes: Number(w.planned_minutes), on: w.on })),
        spent: new Map(spent.map((s) => [s.task_id, Number(s.seconds)])),
        running: spent.find((s) => s.open)?.task_id ?? null,
      };
    });
  }

  /** Change the active plan's days: `change` works out what to write from the plan as it stands under the lock. Null: no such plan. */
  async change<T>(scope: LearnerScope, change: (state: PlannerState) => { readonly write: PlanChange | null; readonly result: T }): Promise<T | null> {
    return this.#locked(scope, async (tx) => {
      const [r] = await tx.query<PlanRow>(PLAN_SQL, [scope.orgId, scope.learnerId]);
      if (r === undefined || r.mode !== "sprints") return null;
      const { write, result } = change({ plan: toPlan(r), tasks: await readTasks(tx, scope.orgId, scope.learnerId, r.id), breaks: await readBreaks(tx, scope.orgId, r.id) });
      if (write === null) return result;
      if (write.settings !== undefined) {
        const s = write.settings;
        await tx.query(`UPDATE prep_plans SET deadline = $3, daily_minutes = $4, weekend_minutes = $5, off_days = $6, late_notified_on = NULL WHERE org_id = $1 AND id = $2`, [
          scope.orgId,
          r.id,
          s.deadline,
          s.dailyMinutes,
          s.weekendMinutes,
          [...s.offDays],
        ]);
      }
      if (write.drop.length > 0) await tx.query(`DELETE FROM prep_tasks WHERE org_id = $1 AND learner_id = $2 AND plan_id = $3 AND id = ANY($4::text[]) AND done_at IS NULL`, [scope.orgId, scope.learnerId, r.id, [...write.drop]]);
      if (write.moves.length > 0) {
        await tx.query(
          `UPDATE prep_tasks t SET rescheduled_from = CASE WHEN x.missed THEN coalesce(t.rescheduled_from, t.day) ELSE t.rescheduled_from END, day = x.day, sprint = x.sprint, position = x.position
             FROM jsonb_to_recordset($4::jsonb) AS x(id text, day date, sprint int, position int, done boolean, missed boolean)
            WHERE t.org_id = $1 AND t.learner_id = $2 AND t.plan_id = $3 AND t.id = x.id AND (t.done_at IS NOT NULL) = x.done`,
          [scope.orgId, scope.learnerId, r.id, JSON.stringify(write.moves)],
        );
      }
      await insertTasks(tx, scope.orgId, scope.learnerId, r.id, write.add);
      if (write.endBreak !== undefined) await tx.query(`UPDATE learn_plan_breaks SET to_day = $4 WHERE org_id = $1 AND plan_id = $2 AND id = $3`, [scope.orgId, r.id, write.endBreak.id, write.endBreak.to]);
      if (write.startBreak !== undefined) {
        await tx.query(`INSERT INTO learn_plan_breaks (org_id, id, learner_id, plan_id, from_day, to_day) VALUES ($1, $2, $3, $4, $5, $6)`, [scope.orgId, randomUUID(), scope.learnerId, r.id, write.startBreak.from, write.startBreak.to]);
      }
      return result;
    });
  }

  /** Keep a sprint's numbers as its learner wraps it up. Wrapped already, the first stands, unless the sprint has other tasks since. */
  async wrapSprint(scope: LearnerScope, planId: string, wrap: Omit<SprintWrap, "on">, at: Date): Promise<void> {
    await learnScoped(this.sql, scope, (tx) =>
      tx.query(
        `INSERT INTO learn_plan_sprints (org_id, plan_id, sprint, learner_id, tasks, spent_minutes, planned_minutes, wrapped_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (org_id, plan_id, sprint) DO UPDATE
           SET tasks = EXCLUDED.tasks, spent_minutes = EXCLUDED.spent_minutes, planned_minutes = EXCLUDED.planned_minutes, wrapped_at = EXCLUDED.wrapped_at
         WHERE learn_plan_sprints.tasks <> EXCLUDED.tasks`,
        [scope.orgId, planId, wrap.sprint, scope.learnerId, wrap.tasks, wrap.spentMinutes, wrap.plannedMinutes, at],
      ),
    );
  }

  // --- the task bar's clock -----------------------------------------------------------------------

  /**
   * The clock of one of the active plan's tasks. `start` goes on with a session heard from lately, else opens one (and
   * ends any other: one clock at a time); `beat` says it still runs, and starts it again when it was lost; `pause` ends
   * this task's and no other: a page left late does not stop the clock of the one opened after it. False when there is no such task in the plan.
   */
  async timer(scope: LearnerScope, taskId: string, action: "start" | "beat" | "pause", at: Date): Promise<boolean> {
    return this.#locked(scope, async (tx) => {
      const found = await tx.query(
        `SELECT 1 FROM prep_tasks t JOIN prep_plans p ON p.org_id = t.org_id AND p.id = t.plan_id AND p.status = 'active'
          WHERE t.org_id = $1 AND t.learner_id = $2 AND t.id = $3`,
        [scope.orgId, scope.learnerId, taskId],
      );
      if (found.length === 0) return false;
      const ends = action === "pause" ? "task_id = $3" : `NOT coalesce(task_id = $3 AND seen_at > $4::timestamptz - make_interval(secs => ${TIMER_GRACE_SECONDS}), false)`;
      // A pause ends its own task's clock; a start or a beat ends every other, and its own when it was lost: at its last sign of life when that is long ago, else now.
      await tx.query(
        `UPDATE prep_focus SET ended_at = e.at, seconds = greatest(0, least(${SESSION_CAP}, extract(epoch FROM (e.at - started_at))::int))
           FROM (SELECT id AS fid, CASE WHEN seen_at IS NULL OR seen_at > $4::timestamptz - make_interval(secs => ${TIMER_GRACE_SECONDS}) THEN $4::timestamptz ELSE seen_at END AS at
                   FROM prep_focus WHERE org_id = $1 AND learner_id = $2 AND ended_at IS NULL) e
          WHERE org_id = $1 AND learner_id = $2 AND id = e.fid AND ended_at IS NULL AND ${ends}`,
        [scope.orgId, scope.learnerId, taskId, at],
      );
      if (action === "pause") return true;
      const kept = await tx.query(`UPDATE prep_focus SET seen_at = $4 WHERE org_id = $1 AND learner_id = $2 AND task_id = $3 AND ended_at IS NULL RETURNING id`, [scope.orgId, scope.learnerId, taskId, at]);
      if (kept.length === 0) await tx.query(`INSERT INTO prep_focus (org_id, id, learner_id, task_id, started_at, seen_at) VALUES ($1, $2, $3, $4, $5, $5)`, [scope.orgId, randomUUID(), scope.learnerId, taskId, at]);
      return true;
    });
  }

  // --- housekeeping -------------------------------------------------------------------------------

  /** Close clocks nobody heard from (a closed tab) at their last sign of life, and drop drafts left for `draftDays`. */
  async tidy(orgId: OrgId, now: Date, draftDays: number): Promise<{ readonly closed: number; readonly drafts: number }> {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      const closed = await tx.query(
        `UPDATE prep_focus SET ended_at = seen_at, seconds = greatest(0, least(${SESSION_CAP}, extract(epoch FROM (seen_at - started_at))::int))
          WHERE org_id = $1 AND ended_at IS NULL AND seen_at < $2::timestamptz - make_interval(secs => ${2 * TIMER_GRACE_SECONDS}) RETURNING id`,
        [orgId, now],
      );
      const drafts = await tx.query(`DELETE FROM learn_plan_drafts WHERE org_id = $1 AND updated_at < $2::timestamptz - make_interval(days => $3::int) RETURNING learner_id`, [orgId, now, draftDays]);
      return { closed: closed.length, drafts: drafts.length };
    });
  }
}

/** A signed-in learner's scope: every write of theirs names them. */
export type LearnerScope = PracticeScope & { readonly learnerId: string };

/**
 * What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). The plan's
 * own rows go with `prep_erase_study` (0054), which takes a plan's breaks and wrapped sprints with it.
 */
export const LEARN_PLANNER_DATA: LearnerDataPart = {
  key: "planner",
  erase: async (tx, orgId, learnerId) => {
    for (const table of ["learn_plan_drafts", "learn_plan_breaks", "learn_plan_sprints"]) await tx.query(`DELETE FROM ${table} WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  read: async (tx, orgId, learnerId) => {
    const [draft] = await tx.query<{ step: string; draft: unknown; updated_at: string | Date }>(`SELECT step, draft, updated_at FROM learn_plan_drafts WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    const plans = await tx.query<{ id: string; name: string; setup: unknown; starts_on: string }>(
      `SELECT id, name, setup, to_char(starts_on, 'YYYY-MM-DD') AS starts_on FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND mode = 'sprints' ORDER BY created_at`,
      [orgId, learnerId],
    );
    const breaks = await tx.query<{ plan_id: string; from: string; to: string }>(
      `SELECT plan_id, to_char(from_day, 'YYYY-MM-DD') AS "from", to_char(to_day, 'YYYY-MM-DD') AS "to" FROM learn_plan_breaks WHERE org_id = $1 AND learner_id = $2 ORDER BY from_day`,
      [orgId, learnerId],
    );
    const sprints = await tx.query<{ plan_id: string; sprint: number; tasks: number; spent_minutes: number; wrapped_at: string | Date }>(
      `SELECT plan_id, sprint, tasks, spent_minutes, wrapped_at FROM learn_plan_sprints WHERE org_id = $1 AND learner_id = $2 ORDER BY wrapped_at`,
      [orgId, learnerId],
    );
    if (draft === undefined && plans.length === 0) return null;
    return {
      draft: draft === undefined ? null : { step: draft.step, choices: json(draft.draft), savedAt: iso(draft.updated_at) },
      plans: plans.map((p) => ({
        name: p.name,
        startedOn: p.starts_on,
        choices: json(p.setup),
        breaks: breaks.filter((b) => b.plan_id === p.id).map(({ from, to }) => ({ from, to })),
        sprintsWrapped: sprints.filter((s) => s.plan_id === p.id).map((s) => ({ sprint: Number(s.sprint), tasks: Number(s.tasks), minutes: Number(s.spent_minutes), at: iso(s.wrapped_at) })),
      })),
    };
  },
};
