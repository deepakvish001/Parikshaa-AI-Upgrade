import { randomUUID } from "node:crypto";
import type { ChangeKind, OrgId, PlanSpan } from "@parikshaa/core";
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
 * A learner may keep several plans (0120). The open one is `status = 'active'`, one a learner, and is what every read
 * here and elsewhere means by "the plan"; the others are `kept`. Opening one swaps them.
 *
 * What changes a plan's days, or which plan is open, runs under one lock per learner (`#locked`): two tabs that adjust,
 * take a break or create at once do it one after the other, each on what the other left. Each change of days leaves a
 * row in `learn_plan_changes`, the latest of them with what it takes to go back.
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
  /** Minutes of each day of the week, when the three above cannot say them (0120). */
  readonly dayMinutes: readonly number[] | null;
  /** Days with a time of their own (0120). */
  readonly spans: readonly PlanSpan[];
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
  readonly dayMinutes: readonly number[] | null;
  readonly spans: readonly PlanSpan[];
  readonly setup: unknown;
}

/** The week and the last day of a plan, as a change of them writes it. */
export type PlannerWeek = Pick<PlannerPlan, "deadline" | "dailyMinutes" | "weekendMinutes" | "offDays" | "dayMinutes" | "spans">;

/** What a change is remembered as (`learn_plan_changes`). */
export interface ChangeNote {
  readonly kind: ChangeKind;
  readonly info: unknown;
  readonly moved: number;
  readonly lastDayWas: string;
  readonly lastDay: string;
}

export interface StoredChange extends ChangeNote {
  readonly id: string;
  readonly on: string;
  /** What it takes to go back is still kept. */
  readonly undo: boolean;
}

/** A plan of the learner's list, in numbers. */
export interface StoredPlanCard {
  readonly id: string;
  readonly mode: "sprints" | "track";
  readonly name: string;
  readonly open: boolean;
  readonly startsOn: string;
  readonly deadline: string;
  /** The last open task's day; with none open, the day the last was finished. Null without tasks. */
  readonly finishOn: string | null;
  readonly done: number;
  readonly total: number;
  readonly missed: number;
  readonly weeks: readonly { readonly from: string; readonly done: number; readonly total: number }[];
  readonly next: { readonly title: string; readonly itemId: string | null; readonly kind: PlannerTaskRow["kind"] } | null;
}

/** What a change of a plan's days writes, worked out from the state read under the lock. */
export interface PlanChange {
  readonly settings?: PlannerWeek;
  /** `done`: as it was read; a task finished (or opened again) since then stays where it is. */
  readonly moves: readonly { readonly id: string; readonly day: string; readonly sprint: number; readonly position: number; readonly done: boolean; readonly missed: boolean }[];
  readonly drop: readonly string[];
  readonly add: readonly NewTask[];
  readonly startBreak?: { readonly from: string; readonly to: string };
  /** End this break on `to`. */
  readonly endBreak?: { readonly id: string; readonly to: string };
  /** Kept in the plan's history, with the way back. */
  readonly note: ChangeNote;
}

/** How a plan stood before a change, as far as the change touched it. */
interface Before {
  readonly settings: PlannerWeek;
  readonly breaks: readonly PlanBreak[];
  readonly tasks: readonly { readonly id: string; readonly day: string; readonly sprint: number; readonly position: number; readonly from: string | null; readonly done: boolean }[];
  readonly dropped: readonly (NewTask & { readonly id: string })[];
  readonly added: readonly string[];
}
/** Changes of one plan that can still be taken back, latest first, and those its history keeps. */
const UNDO_KEPT = 8;
const CHANGES_KEPT = 200;

interface PlanRow {
  readonly id: string;
  readonly mode: "track" | "sprints";
  readonly name: string;
  readonly starts_on: string;
  readonly deadline: string;
  readonly daily_minutes: number;
  readonly weekend_minutes: number | null;
  readonly off_days: number[];
  readonly day_minutes: number[] | null;
  readonly spans: unknown;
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
                         to_char(deadline, 'YYYY-MM-DD') AS deadline, daily_minutes, weekend_minutes, off_days, day_minutes, spans,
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
  dayMinutes: r.day_minutes === null ? null : r.day_minutes.map(Number),
  spans: (json(r.spans) ?? []) as readonly PlanSpan[],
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

async function insertTasks(tx: SqlExecutor, orgId: OrgId, learnerId: string, planId: string, tasks: readonly (NewTask & { readonly id?: string })[]): Promise<readonly string[]> {
  if (tasks.length === 0) return [];
  const made = tasks.map((t) => ({ ...t, id: t.id ?? randomUUID() }));
  await tx.query(
    `INSERT INTO prep_tasks (org_id, id, plan_id, learner_id, day, sprint, position, kind, item_id, title, topic, asked_by, quiz, est_minutes)
     SELECT $1, x.id, $2, $3, x.day, x.sprint, x.position, x.kind, x.item_id, x.title, x.topic, x.asked_by, x.quiz, x.est
       FROM jsonb_to_recordset($4::jsonb) AS x(id text, day date, sprint int, position int, kind text, item_id text, title text, topic text, asked_by text[], quiz boolean, est int)`,
    [
      orgId,
      planId,
      learnerId,
      JSON.stringify(
        made.map((t) => ({ id: t.id, day: t.day, sprint: t.sprint, position: t.position, kind: t.kind, item_id: t.itemId, title: t.title.slice(0, 200), topic: t.topic.slice(0, 200), asked_by: t.askedBy.slice(0, 10), quiz: t.quiz, est: t.estMinutes })),
      ),
    ],
  );
  return made.map((t) => t.id);
}

/** Write a plan's week and its last day. The learner may be told again that it runs late. */
const writeSettings = (tx: SqlExecutor, orgId: OrgId, planId: string, s: PlannerWeek) =>
  tx.query(`UPDATE prep_plans SET deadline = $3, daily_minutes = $4, weekend_minutes = $5, off_days = $6, day_minutes = $7, spans = $8::jsonb, late_notified_on = NULL WHERE org_id = $1 AND id = $2`, [
    orgId,
    planId,
    s.deadline,
    s.dailyMinutes,
    s.weekendMinutes,
    [...s.offDays],
    s.dayMinutes === null ? null : [...s.dayMinutes],
    JSON.stringify(s.spans),
  ]);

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
   * Start a plan from a draft and open it; the one that was open stays in the learner's list. The draft goes with it.
   * Sent twice, at once or later, the draft makes one plan: the second finds the first by `draftId`. Null: they have
   * `most` plans already.
   */
  async create(scope: LearnerScope, plan: NewPlannerPlan, tasks: readonly NewTask[], most: number): Promise<{ readonly id: string; readonly created: boolean } | null> {
    return this.#locked(scope, async (tx) => {
      const [made] = await tx.query<{ id: string }>(`SELECT id FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND draft_id = $3`, [scope.orgId, scope.learnerId, plan.draftId]);
      if (made !== undefined) return { id: made.id, created: false };
      const [has] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND (status = 'active' OR kept)`, [scope.orgId, scope.learnerId]);
      if (Number(has!.n) >= most) return null;
      await tx.query(`UPDATE prep_plans SET status = 'archived', kept = true WHERE org_id = $1 AND learner_id = $2 AND status = 'active'`, [scope.orgId, scope.learnerId]);
      const id = randomUUID();
      await tx.query(
        `INSERT INTO prep_plans (org_id, id, learner_id, track_id, level, deadline, daily_minutes, weekend_minutes, off_days, mode, name, starts_on, setup, draft_id, day_minutes, spans)
         VALUES ($1, $2, $3, NULL, 'intermediate', $4, $5, $6, $7, 'sprints', $8, $9, $10::jsonb, $11, $12, $13::jsonb)`,
        [scope.orgId, id, scope.learnerId, plan.deadline, plan.dailyMinutes, plan.weekendMinutes, [...plan.offDays], plan.name, plan.startsOn, JSON.stringify(plan.setup), plan.draftId, plan.dayMinutes === null ? null : [...plan.dayMinutes], JSON.stringify(plan.spans)],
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
  async change<T>(scope: LearnerScope, at: Date, change: (state: PlannerState) => { readonly write: PlanChange | null; readonly result: T }): Promise<T | null> {
    return this.#locked(scope, async (tx) => {
      const [r] = await tx.query<PlanRow>(PLAN_SQL, [scope.orgId, scope.learnerId]);
      if (r === undefined || r.mode !== "sprints") return null;
      const state: PlannerState = { plan: toPlan(r), tasks: await readTasks(tx, scope.orgId, scope.learnerId, r.id), breaks: await readBreaks(tx, scope.orgId, r.id) };
      const { write, result } = change(state);
      if (write === null) return result;
      const before = { settings: toPlan(r), tasks: state.tasks, breaks: state.breaks };
      if (write.settings !== undefined) await writeSettings(tx, scope.orgId, r.id, write.settings);
      if (write.drop.length > 0) await tx.query(`DELETE FROM prep_tasks WHERE org_id = $1 AND learner_id = $2 AND plan_id = $3 AND id = ANY($4::text[]) AND done_at IS NULL`, [scope.orgId, scope.learnerId, r.id, [...write.drop]]);
      if (write.moves.length > 0) {
        await tx.query(
          `UPDATE prep_tasks t SET rescheduled_from = CASE WHEN x.missed THEN coalesce(t.rescheduled_from, t.day) ELSE t.rescheduled_from END, day = x.day, sprint = x.sprint, position = x.position
             FROM jsonb_to_recordset($4::jsonb) AS x(id text, day date, sprint int, position int, done boolean, missed boolean)
            WHERE t.org_id = $1 AND t.learner_id = $2 AND t.plan_id = $3 AND t.id = x.id AND (t.done_at IS NOT NULL) = x.done`,
          [scope.orgId, scope.learnerId, r.id, JSON.stringify(write.moves)],
        );
      }
      const added = await insertTasks(tx, scope.orgId, scope.learnerId, r.id, write.add);
      if (write.endBreak !== undefined) await tx.query(`UPDATE learn_plan_breaks SET to_day = $4 WHERE org_id = $1 AND plan_id = $2 AND id = $3`, [scope.orgId, r.id, write.endBreak.id, write.endBreak.to]);
      if (write.startBreak !== undefined) {
        await tx.query(`INSERT INTO learn_plan_breaks (org_id, id, learner_id, plan_id, from_day, to_day) VALUES ($1, $2, $3, $4, $5, $6)`, [scope.orgId, randomUUID(), scope.learnerId, r.id, write.startBreak.from, write.startBreak.to]);
      }
      await this.#remember(tx, scope, r.id, write, before, added, at);
      return result;
    });
  }

  /** The change in the plan's history, with how what it touched stood before; the ways back of older ones go in time. */
  async #remember(tx: SqlExecutor, scope: LearnerScope, planId: string, write: PlanChange, was: { readonly settings: PlannerPlan; readonly tasks: readonly PlannerTaskRow[]; readonly breaks: readonly PlanBreak[] }, added: readonly string[], at: Date): Promise<void> {
    const { deadline, dailyMinutes, weekendMinutes, offDays, dayMinutes, spans } = was.settings;
    const touched = new Set(write.moves.map((m) => m.id));
    const dropped = new Set(write.drop);
    const before: Before = {
      settings: { deadline, dailyMinutes, weekendMinutes, offDays, dayMinutes, spans },
      breaks: was.breaks,
      tasks: was.tasks.filter((t) => touched.has(t.id)).map((t) => ({ id: t.id, day: t.day, sprint: t.sprint, position: t.position, from: t.movedFrom, done: t.doneAt !== null })),
      dropped: was.tasks.filter((t) => dropped.has(t.id)).map(({ id, day, sprint, position, kind, itemId, title, topic, askedBy, quiz, estMinutes }) => ({ id, day, sprint, position, kind, itemId, title, topic, askedBy, quiz, estMinutes })),
      added,
    };
    const { kind, info, moved, lastDay, lastDayWas } = write.note;
    const [made] = await tx.query<{ n: number }>(
      `INSERT INTO learn_plan_changes (org_id, id, plan_id, learner_id, n, kind, info, moved, last_day_was, last_day, undo, created_at)
       SELECT $1, $2, $3, $4, coalesce(max(n), 0) + 1, $5, $6::jsonb, $7, $8, $9, $10::jsonb, $11::timestamptz FROM learn_plan_changes WHERE org_id = $1 AND plan_id = $3
       RETURNING n`,
      [scope.orgId, randomUUID(), planId, scope.learnerId, kind, JSON.stringify(info), moved, lastDayWas, lastDay, JSON.stringify(before), at],
    );
    const n = Number(made!.n);
    await tx.query(`UPDATE learn_plan_changes SET undo = NULL WHERE org_id = $1 AND plan_id = $2 AND n = $3`, [scope.orgId, planId, n - UNDO_KEPT]);
    await tx.query(`DELETE FROM learn_plan_changes WHERE org_id = $1 AND plan_id = $2 AND n <= $3`, [scope.orgId, planId, n - CHANGES_KEPT]);
  }

  /** The changes of the open plan, latest first. */
  async history(scope: LearnerScope): Promise<readonly StoredChange[]> {
    const rows = await learnScoped(this.sql, scope, (tx) =>
      tx.query<{ id: string; on: string; kind: ChangeKind; info: unknown; moved: number; last_day_was: string; last_day: string; undo: boolean }>(
        `SELECT c.id, to_char(c.created_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD') AS on, c.kind, c.info, c.moved,
                to_char(c.last_day_was, 'YYYY-MM-DD') AS last_day_was, to_char(c.last_day, 'YYYY-MM-DD') AS last_day, c.undo IS NOT NULL AS undo
           FROM learn_plan_changes c JOIN prep_plans p ON p.org_id = c.org_id AND p.id = c.plan_id AND p.status = 'active'
          WHERE c.org_id = $1 AND c.learner_id = $2 ORDER BY c.n DESC`,
        [scope.orgId, scope.learnerId],
      ),
    );
    return rows.map((r, i) => ({ id: r.id, on: r.on, kind: r.kind, info: json(r.info), moved: Number(r.moved), lastDayWas: r.last_day_was, lastDay: r.last_day, undo: i === 0 && r.undo }));
  }

  /**
   * Take back the open plan's latest change, `id`: its week, its breaks and its open tasks' days are what they were, and
   * the change leaves the history. What was finished since stays finished, on the day it stands on. False when `id` is not
   * the latest, or is too old to take back.
   */
  async undo(scope: LearnerScope, id: string): Promise<boolean> {
    return this.#locked(scope, async (tx) => {
      const [r] = await tx.query<{ plan_id: string; id: string; undo: unknown }>(
        `SELECT c.plan_id, c.id, c.undo FROM learn_plan_changes c JOIN prep_plans p ON p.org_id = c.org_id AND p.id = c.plan_id AND p.status = 'active' AND p.learner_id = c.learner_id
          WHERE c.org_id = $1 AND c.learner_id = $2 ORDER BY c.n DESC LIMIT 1`,
        [scope.orgId, scope.learnerId],
      );
      const was = json(r?.undo) as Before | null | undefined;
      if (r === undefined || r.id !== id || was === null || was === undefined) return false;
      const plan = r.plan_id;
      await writeSettings(tx, scope.orgId, plan, was.settings);
      await tx.query(`DELETE FROM learn_plan_breaks WHERE org_id = $1 AND plan_id = $2`, [scope.orgId, plan]);
      for (const b of was.breaks) await tx.query(`INSERT INTO learn_plan_breaks (org_id, id, learner_id, plan_id, from_day, to_day) VALUES ($1, $2, $3, $4, $5, $6)`, [scope.orgId, b.id, scope.learnerId, plan, b.from, b.to]);
      const mine = [scope.orgId, scope.learnerId, plan];
      await tx.query(`DELETE FROM prep_tasks WHERE org_id = $1 AND learner_id = $2 AND plan_id = $3 AND id = ANY($4::text[]) AND done_at IS NULL`, [...mine, [...was.added]]);
      await tx.query(
        `UPDATE prep_tasks t SET day = x.day, sprint = x.sprint, position = x.position, rescheduled_from = x."from"
           FROM jsonb_to_recordset($4::jsonb) AS x(id text, day date, sprint int, position int, "from" date, done boolean)
          WHERE t.org_id = $1 AND t.learner_id = $2 AND t.plan_id = $3 AND t.id = x.id AND (t.done_at IS NOT NULL) = x.done`,
        [...mine, JSON.stringify(was.tasks)],
      );
      // A sprint's revision was made anew by the change; one the learner has finished since stands for the one of before.
      const revised = new Set((await tx.query<{ title: string }>(`SELECT title FROM prep_tasks WHERE org_id = $1 AND learner_id = $2 AND plan_id = $3 AND id = ANY($4::text[])`, [...mine, [...was.added]])).map((t) => t.title));
      await insertTasks(tx, scope.orgId, scope.learnerId, plan, was.dropped.filter((t) => !revised.has(t.title)));
      await tx.query(`DELETE FROM learn_plan_changes WHERE org_id = $1 AND id = $2`, [scope.orgId, id]);
      return true;
    });
  }

  // --- the learner's plans ------------------------------------------------------------------------

  /** Every plan in the learner's list, the open one first, then the newest. `today`: what is late, and nothing else. */
  async plans(scope: LearnerScope, today: string): Promise<readonly StoredPlanCard[]> {
    return learnScoped(this.sql, scope, async (tx) => {
      const plans = await tx.query<{ id: string; mode: "sprints" | "track"; name: string; open: boolean; starts_on: string; deadline: string }>(
        `SELECT p.id, p.mode, coalesce(nullif(p.name, ''), t.title, 'My plan') AS name, p.status = 'active' AS open,
                to_char(coalesce(p.starts_on, (p.created_at AT TIME ZONE 'Asia/Kolkata')::date), 'YYYY-MM-DD') AS starts_on, to_char(p.deadline, 'YYYY-MM-DD') AS deadline
           FROM prep_plans p LEFT JOIN prep_tracks t ON t.org_id = p.org_id AND t.id = p.track_id
          WHERE p.org_id = $1 AND p.learner_id = $2 AND (p.status = 'active' OR p.kept)
          ORDER BY p.status, p.created_at DESC, p.id`,
        [scope.orgId, scope.learnerId],
      );
      const ids = plans.map((p) => p.id);
      const weeks = await tx.query<{ plan_id: string; week: string; total: number; done: number; missed: number; open_to: string | null; done_to: string | null }>(
        `SELECT plan_id, to_char(date_trunc('week', day::timestamp), 'YYYY-MM-DD') AS week, count(*)::int AS total, count(done_at)::int AS done,
                count(*) FILTER (WHERE done_at IS NULL AND day < $4::date)::int AS missed,
                to_char(max(day) FILTER (WHERE done_at IS NULL), 'YYYY-MM-DD') AS open_to, to_char(max(done_at AT TIME ZONE 'Asia/Kolkata'), 'YYYY-MM-DD') AS done_to
           FROM prep_tasks WHERE org_id = $1 AND learner_id = $2 AND plan_id = ANY($3::text[]) GROUP BY plan_id, 2 ORDER BY plan_id, 2`,
        [scope.orgId, scope.learnerId, ids, today],
      );
      const next = await tx.query<{ plan_id: string; title: string; item_id: string | null; kind: PlannerTaskRow["kind"] }>(
        `SELECT DISTINCT ON (plan_id) plan_id, title, item_id, kind FROM prep_tasks
          WHERE org_id = $1 AND learner_id = $2 AND plan_id = ANY($3::text[]) AND done_at IS NULL ORDER BY plan_id, day, position, id`,
        [scope.orgId, scope.learnerId, ids],
      );
      const last = (days: readonly (string | null)[]) => days.reduce((a, b) => (b !== null && (a === null || b > a) ? b : a), null);
      return plans.map((p) => {
        const mine = weeks.filter((w) => w.plan_id === p.id);
        const n = next.find((t) => t.plan_id === p.id);
        const add = (of: "total" | "done" | "missed") => mine.reduce((sum, w) => sum + Number(w[of]), 0);
        return {
          id: p.id,
          mode: p.mode,
          name: p.name,
          open: p.open,
          startsOn: p.starts_on,
          deadline: p.deadline,
          finishOn: last(mine.map((w) => w.open_to)) ?? last(mine.map((w) => w.done_to)),
          done: add("done"),
          total: add("total"),
          missed: add("missed"),
          weeks: mine.map((w) => ({ from: w.week, done: Number(w.done), total: Number(w.total) })),
          next: n === undefined ? null : { title: n.title, itemId: n.item_id, kind: n.kind },
        };
      });
    });
  }

  /** Open one of the learner's plans in place of the one that is; false when there is no such plan in their list. */
  async open(scope: LearnerScope, planId: string): Promise<boolean> {
    return this.#locked(scope, (tx) => this.#open(tx, scope, planId));
  }

  async #open(tx: SqlExecutor, scope: LearnerScope, planId: string): Promise<boolean> {
    const [p] = await tx.query<{ open: boolean }>(`SELECT status = 'active' AS open FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND (status = 'active' OR kept)`, [scope.orgId, scope.learnerId, planId]);
    if (p === undefined) return false;
    if (p.open) return true;
    await tx.query(`UPDATE prep_plans SET status = 'archived', kept = true WHERE org_id = $1 AND learner_id = $2 AND status = 'active'`, [scope.orgId, scope.learnerId]);
    await tx.query(`UPDATE prep_plans SET status = 'active', kept = false WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [scope.orgId, scope.learnerId, planId]);
    return true;
  }

  /**
   * Make the open plan, one of before the planner, the planner's own: its tasks, their days and what is done stay as they
   * are, and each is put under its module and into the calendar week of the plan it stands in. False when the open plan
   * is another, or the planner's already.
   */
  async adopt(scope: LearnerScope, planId: string): Promise<boolean> {
    return this.#locked(scope, async (tx) => {
      const mine = [scope.orgId, scope.learnerId, planId];
      const made = await tx.query(
        `UPDATE prep_plans p SET mode = 'sprints', starts_on = coalesce(p.starts_on, (SELECT min(day) FROM prep_tasks x WHERE x.org_id = $1 AND x.plan_id = $3), (p.created_at AT TIME ZONE 'Asia/Kolkata')::date),
                name = coalesce(nullif(p.name, ''), (SELECT left(title, 60) FROM prep_tracks x WHERE x.org_id = $1 AND x.id = p.track_id), 'My prep')
          WHERE p.org_id = $1 AND p.learner_id = $2 AND p.id = $3 AND p.status = 'active' AND p.mode = 'track' RETURNING p.id`,
        mine,
      );
      if (made.length === 0) return false;
      await tx.query(
        `UPDATE prep_tasks t SET sprint = greatest(0, t.day - p.starts_on) / 7 + 1,
                quiz = t.quiz OR EXISTS (SELECT 1 FROM practice_problems q WHERE q.org_id = $1 AND q.id = t.item_id AND t.kind <> 'learn' AND q.question->>'kind' IN ('mcq', 'numeric')),
                topic = CASE WHEN t.topic <> '' OR t.item_id IS NULL THEN t.topic
                             ELSE coalesce((SELECT m.title FROM prep_items i JOIN prep_modules m ON m.org_id = i.org_id AND m.id = i.module_id
                                             WHERE i.org_id = $1 AND m.track_id = p.track_id AND t.item_id IN (i.lesson_id, i.problem_id) ORDER BY m.position LIMIT 1), '') END
           FROM prep_plans p WHERE p.org_id = $1 AND p.id = $3 AND t.org_id = $1 AND t.learner_id = $2 AND t.plan_id = $3`,
        mine,
      );
      return true;
    });
  }

  async rename(scope: LearnerScope, planId: string, name: string): Promise<boolean> {
    return this.#locked(
      scope,
      async (tx) => (await tx.query(`UPDATE prep_plans SET name = $4 WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND (status = 'active' OR kept) RETURNING id`, [scope.orgId, scope.learnerId, planId, name])).length > 0,
    );
  }

  /**
   * Delete a plan: it leaves the list, and its open tasks, its breaks and its history go. The tasks that were finished
   * stay behind it, as the learner's streak and time are counted from them. When it was the open one, the newest of the
   * others opens. False when there is no such plan.
   */
  async remove(scope: LearnerScope, planId: string): Promise<boolean> {
    return this.#locked(scope, async (tx) => {
      const mine = [scope.orgId, scope.learnerId, planId];
      const [p] = await tx.query<{ was_open: boolean }>(
        `UPDATE prep_plans p SET status = 'archived', kept = false FROM (SELECT id, status = 'active' AS was_open FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND id = $3) w
          WHERE p.org_id = $1 AND p.learner_id = $2 AND p.id = w.id AND (p.status = 'active' OR p.kept) RETURNING w.was_open`,
        mine,
      );
      if (p === undefined) return false;
      await tx.query(`DELETE FROM prep_tasks WHERE org_id = $1 AND learner_id = $2 AND plan_id = $3 AND done_at IS NULL`, mine);
      for (const table of ["learn_plan_breaks", "learn_plan_changes"]) await tx.query(`DELETE FROM ${table} WHERE org_id = $1 AND learner_id = $2 AND plan_id = $3`, mine);
      if (p.was_open) {
        const [other] = await tx.query<{ id: string }>(`SELECT id FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND kept ORDER BY created_at DESC, id LIMIT 1`, [scope.orgId, scope.learnerId]);
        if (other !== undefined) await this.#open(tx, scope, other.id);
      }
      return true;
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
    for (const table of ["learn_plan_drafts", "learn_plan_breaks", "learn_plan_changes", "learn_plan_sprints"]) await tx.query(`DELETE FROM ${table} WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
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
    const changes = await tx.query<{ plan_id: string; at: string | Date; kind: string; info: unknown; last_day: string }>(
      `SELECT plan_id, created_at AS at, kind, info, to_char(last_day, 'YYYY-MM-DD') AS last_day FROM learn_plan_changes WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at, n`,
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
        changes: changes.filter((c) => c.plan_id === p.id).map((c) => ({ at: iso(c.at), what: c.kind, details: json(c.info), lastDay: c.last_day })),
        sprintsWrapped: sprints.filter((s) => s.plan_id === p.id).map((s) => ({ sprint: Number(s.sprint), tasks: Number(s.tasks), minutes: Number(s.spent_minutes), at: iso(s.wrapped_at) })),
      })),
    };
  },
};
