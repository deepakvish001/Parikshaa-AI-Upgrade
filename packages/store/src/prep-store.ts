import type { OrgId, TextLanguage } from "@parikshaa/core";
import { z } from "zod";
import { moveTimeout } from "./inline-tests.js";
import { ANSWER_SHOWN, markAnswersShown } from "./learn-answers-shown.js";
import { takeDownShare } from "./peer-solution-store.js";
import { hasSeoColumn, practiceStaff, readSeo, readTextTitles, type PageSeo, type PracticeScope, type TextTitles } from "./practice-store.js";
import type { SqlExecutor, TransactionSettings } from "./sql.js";
import { readTranslations, storedTranslations, translationsOf, type Translations } from "./translations.js";

/**
 * Prep (ROADMAP §16, migration 0019): tracks of lessons and problems, the study
 * plan that schedules them, revision, notes, saved lists, the problem of the
 * day and coins — everything on a practice site beyond the problem set.
 *
 * The same scopes as practice: staff manage content; a learner reads what is
 * published and reads and writes only their own rows. Coins are paid in the
 * staff scope (row-level security lets a learner read their own, never write
 * one), and a reward's key makes paying it twice a no-op.
 */

function scoped<T>(sql: SqlExecutor, scope: PracticeScope, fn: (tx: SqlExecutor) => Promise<T>, extra: TransactionSettings = {}): Promise<T> {
  return sql.transaction(fn, {
    "parikshaa.org_id": scope.orgId,
    "parikshaa.actor": scope.actor,
    "parikshaa.attempt_id": "",
    "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
    ...extra,
  });
}

/** The learner a scope names; a store method on a learner's own rows refuses anyone else. */
function own(scope: PracticeScope): string {
  if (scope.actor !== "learner" || scope.learnerId === null) throw new Error("Only a signed-in learner has rows of their own");
  return scope.learnerId;
}

const iso = (value: string | Date) => new Date(value).toISOString();
const isUnique = (error: unknown) => (error as { code?: string }).code === "23505";

export class PrepSlugTaken extends Error {
  constructor(what: string) {
    super(`That ${what} address is taken`);
    this.name = "PrepSlugTaken";
  }
}

// --- content -----------------------------------------------------------------------

// A lesson's, a track's and a module's texts in one language (plan P09; docs/learn/launch/F1-bilingual.md §3.4): what
// their `translations[lang]` holds, checked by these strict schemas on every write and read. A lesson's quiz and
// hands-on problems have their own (practice-store.ts `ProblemTextOverlay`).

/** A lesson's (packages/api content-publish.ts `textOf`, whose type this is). */
export interface LessonTextOverlay {
  readonly title: string;
  readonly body: string;
}
/** A track's: its title and description, as the base's (migration 0019). */
export interface TrackTextOverlay {
  readonly title: string;
  readonly description: string;
}
/** A module's: its title, in a language other than its track's. */
export interface ModuleTextOverlay {
  readonly title: string;
}

export const lessonTextOverlay: z.ZodType<LessonTextOverlay> = z.strictObject({ title: z.string().min(1).max(160), body: z.string().max(200_000) });
export const trackTextOverlay: z.ZodType<TrackTextOverlay> = z.strictObject({ title: z.string().min(1).max(160), description: z.string().max(20_000) });
export const moduleTextOverlay: z.ZodType<ModuleTextOverlay> = z.strictObject({ title: z.string().min(1).max(160) });
const lessonTranslations = translationsOf(lessonTextOverlay);
const trackTranslations = translationsOf(trackTextOverlay);
const moduleTranslations = translationsOf(moduleTextOverlay);

export interface Lesson {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly body: string;
  readonly videoUrl: string;
  readonly estMinutes: number;
  readonly published: boolean;
  readonly updatedAt: string;
  /**
   * The language of its texts (plan P09). Read only when asked (lessonBySlug's `withTranslations`), never by a list.
   * In a draft: absent, English for a new lesson; for one saved before, as it was.
   */
  readonly textLanguage?: TextLanguage;
  /** Its texts in other languages: read and written as `textLanguage`. */
  readonly translations?: Translations<LessonTextOverlay>;
  /** Its page's search fields, null for none: read only when asked (lessonBySlug's `withSeo`), never written here (publishing does). */
  readonly seo?: PageSeo | null;
}
export type LessonDraft = Omit<Lesson, "id" | "updatedAt" | "seo">;
/** A lesson as a list, a track or a plan shows it, without its body (lessonBriefs). */
export type LessonBrief = Pick<Lesson, "id" | "slug" | "title" | "estMinutes" | "published">;

export interface TrackItem {
  readonly id: string;
  readonly position: number;
  readonly problemId: string | null;
  readonly lessonId: string | null;
  /** The position its content's `placement` gives it in this module (0118), read only with `withTranslations`; null when no content placed it here. */
  readonly place?: number | null;
}
export interface TrackModule {
  readonly id: string;
  readonly title: string;
  readonly position: number;
  readonly items: readonly TrackItem[];
  /** Its title in other languages than its track's: read only with `withTranslations` (tracks()). */
  readonly translations?: Translations<ModuleTextOverlay>;
}
export interface Track {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly position: number;
  readonly published: boolean;
  readonly updatedAt: string;
  readonly modules: readonly TrackModule[];
  /** The language of its texts and its modules' (plan P09): read only with `withTranslations` (tracks()). */
  readonly textLanguage?: TextLanguage;
  /** Its texts in other languages: read only with `textLanguage`. */
  readonly translations?: Translations<TrackTextOverlay>;
}
export interface TrackDraft {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly position: number;
  readonly published: boolean;
  /** Absent: English for a new track; for one saved before, as it was. */
  readonly textLanguage?: TextLanguage;
  /** Absent: none for a new track; for one saved before, as they were. */
  readonly translations?: Translations<TrackTextOverlay>;
  /**
   * A module's `translations` absent: those of the module of the same title the track had (none for a new title). An
   * item's `place` (the position its content gives it) absent: the one it had in the module of that title.
   */
  readonly modules: readonly {
    readonly title: string;
    readonly items: readonly (({ readonly problemId: string } | { readonly lessonId: string }) & { readonly place?: number })[];
    readonly translations?: Translations<ModuleTextOverlay>;
  }[];
}

// --- a learner's own ------------------------------------------------------------------

export interface SavedProblem {
  readonly list: string;
  readonly problemId: string;
  readonly addedAt: string;
}

export type NoteKind = "problem" | "lesson" | "topic";
export interface Note {
  readonly refKind: NoteKind;
  readonly refId: string;
  readonly title: string;
  readonly body: string;
  readonly updatedAt: string;
}

/** One sitting of a sprint's quiz. */
export interface SprintQuiz {
  readonly sprint: number;
  readonly score: number;
  readonly total: number;
  /** Problem id to whether it was answered right. */
  readonly results: Readonly<Record<string, boolean>>;
  readonly takenAt: string;
}

export type Grade = "again" | "hard" | "good" | "easy";
export interface Card {
  readonly problemId: string;
  readonly dueOn: string;
  readonly intervalDays: number;
  readonly ease: number;
  readonly reps: number;
  readonly lastGrade: Grade | null;
  readonly reviewedAt: string | null;
}

export interface CoinEntry {
  readonly rule: string;
  readonly amount: number;
  readonly key: string;
  readonly createdAt: string;
}

export type PlanLevel = "beginner" | "intermediate" | "advanced";
export interface Plan {
  readonly id: string;
  /** "sprints": made by the planner (learn-planner-store.ts, migration 0103), from several subjects, so with no track. */
  readonly mode: "track" | "sprints";
  readonly name: string;
  readonly trackId: string | null;
  readonly level: PlanLevel;
  readonly deadline: string;
  readonly dailyMinutes: number;
  /** Minutes on Saturday and Sunday; null when they are like any other day. */
  readonly weekendMinutes: number | null;
  readonly offDays: readonly number[];
  readonly goal: string;
  /** The job aimed at (migration 0054): its topics come first. Null for none. */
  readonly role: string | null;
  readonly createdAt: string;
}
export type PlanDraft = Omit<Plan, "id" | "createdAt" | "role" | "mode" | "name"> & { readonly role?: string | null };
/** What a learner may change in a plan already running. */
export type PlanSettings = Pick<Plan, "deadline" | "dailyMinutes" | "weekendMinutes" | "offDays">;

export type TaskKind = "learn" | "practice" | "revise" | "custom";
export interface Task {
  readonly id: string;
  readonly day: string;
  readonly sprint: number;
  readonly position: number;
  readonly kind: TaskKind;
  /** The track item: a problem's or a lesson's id; null for revision and the learner's own. */
  readonly itemId: string | null;
  readonly title: string;
  readonly estMinutes: number;
  readonly doneAt: string | null;
  readonly rescheduledFrom: string | null;
  /** A question with one answer (the planner's plans say so, migration 0103): never named a problem. */
  readonly quiz: boolean;
}
export type TaskDraft = Omit<Task, "id" | "doneAt" | "rescheduledFrom" | "quiz">;

interface LessonRow {
  id: string;
  slug: string;
  title: string;
  body: string;
  video_url: string;
  est_minutes: number;
  published: boolean;
  updated_at: string | Date;
}
const LESSON_COLUMNS = "id, slug, title, body, video_url, est_minutes, published, updated_at";
const toLesson = (r: LessonRow): Lesson => ({
  id: r.id,
  slug: r.slug,
  title: r.title,
  body: r.body,
  videoUrl: r.video_url,
  estMinutes: Number(r.est_minutes),
  published: r.published,
  updatedAt: iso(r.updated_at),
});

interface TaskRow {
  id: string;
  day: string;
  sprint: number;
  position: number;
  kind: TaskKind;
  item_id: string | null;
  title: string;
  est_minutes: number;
  done_at: string | Date | null;
  rescheduled_from: string | null;
  quiz: boolean;
}
const TASK_COLUMNS = `id, to_char(day, 'YYYY-MM-DD') AS day, sprint, position, kind, item_id, title, est_minutes, done_at,
  to_char(rescheduled_from, 'YYYY-MM-DD') AS rescheduled_from, quiz`;
const toTask = (r: TaskRow): Task => ({
  id: r.id,
  day: r.day,
  sprint: Number(r.sprint),
  position: Number(r.position),
  kind: r.kind,
  itemId: r.item_id,
  title: r.title,
  estMinutes: Number(r.est_minutes),
  doneAt: r.done_at === null ? null : iso(r.done_at),
  rescheduledFrom: r.rescheduled_from,
  quiz: r.quiz,
});

interface CardRow {
  problem_id: string;
  due_on: string;
  interval_days: number;
  ease: string | number;
  reps: number;
  last_grade: Grade | null;
  reviewed_at: string | Date | null;
}
const CARD_COLUMNS = "problem_id, to_char(due_on, 'YYYY-MM-DD') AS due_on, interval_days, ease, reps, last_grade, reviewed_at";
const toCard = (r: CardRow): Card => ({
  problemId: r.problem_id,
  dueOn: r.due_on,
  intervalDays: Number(r.interval_days),
  ease: Number(r.ease),
  reps: Number(r.reps),
  lastGrade: r.last_grade,
  reviewedAt: r.reviewed_at === null ? null : iso(r.reviewed_at),
});

export class PrepStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;
  /** Whether prep_lessons has `seo` (hasSeoColumn), once asked. */
  #seoColumn: boolean | undefined;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  // --- lessons -------------------------------------------------------------------------

  async lessons(scope: PracticeScope): Promise<readonly Lesson[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (await tx.query<LessonRow>(`SELECT ${LESSON_COLUMNS} FROM prep_lessons WHERE org_id = $1 ORDER BY title LIMIT 5000`, [scope.orgId])).map(toLesson),
    );
  }

  /**
   * Every lesson the scope may read, in lessons()' order, without its body: what a track, a plan, a notes list or a
   * check of ids needs. lessons() reads every body (staging: 7.5 MB for 156 lessons, some 50 ms, on every page that
   * shows a track, until 23 Dec 2026).
   */
  async lessonBriefs(scope: PracticeScope): Promise<readonly LessonBrief[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (await tx.query<Omit<LessonRow, "body" | "video_url" | "updated_at">>(`SELECT id, slug, title, est_minutes, published FROM prep_lessons WHERE org_id = $1 ORDER BY title LIMIT 5000`, [scope.orgId])).map(
        (r) => ({ id: r.id, slug: r.slug, title: r.title, estMinutes: Number(r.est_minutes), published: r.published }),
      ),
    );
  }

  /** Whether a lesson is published; null when the scope may read none with this id. */
  async lessonPublished(scope: PracticeScope, id: string): Promise<boolean | null> {
    return scoped(this.#sql, scope, async (tx) => (await tx.query<{ published: boolean }>(`SELECT published FROM prep_lessons WHERE org_id = $1 AND id = $2`, [scope.orgId, id]))[0]?.published ?? null);
  }

  /**
   * Where everything a track is made of stands, for the scope: its tracks (with their modules and items), problems,
   * lessons and lesson quizzes. One small query, so what is read of them may be kept while it stays the same
   * (packages/api published-content.ts). Each part is the count and the exact sum of `updated_at` of the rows the scope
   * may read, which every write moves (`readTitleStamp`): a module or an item is only ever written with its track, whose
   * `updated_at` moves with it (saveTrack, setTrackContentPublished, content-store.ts). A quiz has no date of its own:
   * its part is a hash of its rows.
   */
  async publishedStamp(scope: PracticeScope): Promise<string> {
    const at = (table: string) => `(SELECT count(*) || ':' || coalesce(sum(extract(epoch FROM updated_at)::numeric), 0) FROM ${table} WHERE org_id = $1)`;
    const rows = await scoped(this.#sql, scope, (tx) =>
      tx.query<{ stamp: string }>(
        `SELECT concat_ws('|', ${at("prep_tracks")}, ${at("practice_problems")}, ${at("prep_lessons")},
                (SELECT count(*) || ':' || coalesce(sum(hashtextextended(lesson_id || ' ' || position || ' ' || problem_id, 0)::numeric), 0) FROM prep_lesson_quiz WHERE org_id = $1)) AS stamp`,
        [scope.orgId],
      ),
    );
    return rows[0]!.stamp;
  }

  /**
   * A lesson; with `withTranslations`, its language and its texts in other languages too (plan P09); with `withSeo`,
   * its page's search fields (`seo`: null for none, and on a database before migration 0090).
   */
  async lessonBySlug(scope: PracticeScope, slug: string, options: { readonly withTranslations?: boolean; readonly withSeo?: boolean } = {}): Promise<Lesson | null> {
    const texts = options.withTranslations === true;
    return scoped(this.#sql, scope, async (tx) => {
      const seo = options.withSeo === true && (this.#seoColumn ??= await hasSeoColumn(tx, "prep_lessons"));
      const rows = await tx.query<LessonRow & { text_language?: TextLanguage; translations?: unknown; seo?: unknown }>(
        `SELECT ${LESSON_COLUMNS}${texts ? ", text_language, translations" : ""}${seo ? ", seo" : ""} FROM prep_lessons WHERE org_id = $1 AND slug = $2`,
        [scope.orgId, slug],
      );
      const r = rows[0];
      if (r === undefined) return null;
      const lesson = texts ? { ...toLesson(r), textLanguage: r.text_language!, translations: readTranslations(lessonTextOverlay, r.translations) } : toLesson(r);
      return options.withSeo === true ? { ...lesson, seo: seo ? readSeo(r.seo) : null } : lesson;
    });
  }

  /**
   * The titles (TextTitles) of every lesson the scope may read (a learner's: the published ones), by id: a track's
   * lesson titles in another language (plan P21). A caller keeps them while `publishedStamp` stays the same
   * (packages/api published-content.ts).
   */
  async lessonTitles(scope: PracticeScope): Promise<ReadonlyMap<string, TextTitles>> {
    return scoped(this.#sql, scope, (tx) => readTextTitles(tx, "prep_lessons", scope.orgId));
  }

  async saveLesson(orgId: OrgId, id: string | null, draft: LessonDraft): Promise<Lesson | null> {
    const translations = storedTranslations(lessonTranslations, draft.translations);
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const params = [orgId, id ?? this.#newId(), draft.slug, draft.title, draft.body, draft.videoUrl, draft.estMinutes, draft.published, draft.textLanguage ?? null, translations];
      try {
        const rows =
          id === null
            ? await tx.query<LessonRow>(
                `INSERT INTO prep_lessons (org_id, id, slug, title, body, video_url, est_minutes, published, text_language, translations)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, COALESCE($9, 'en'), COALESCE($10::jsonb, '{}')) RETURNING ${LESSON_COLUMNS}`,
                params,
              )
            : await tx.query<LessonRow>(
                `UPDATE prep_lessons SET slug = $3, title = $4, body = $5, video_url = $6, est_minutes = $7, published = $8,
                        text_language = COALESCE($9, text_language), translations = COALESCE($10::jsonb, translations), updated_at = now()
                  WHERE org_id = $1 AND id = $2 RETURNING ${LESSON_COLUMNS}`,
                params,
              );
        return rows[0] === undefined ? null : toLesson(rows[0]);
      } catch (error) {
        if (isUnique(error)) throw new PrepSlugTaken("lesson");
        throw error;
      }
    });
  }

  /**
   * Put a lesson's body in place of its own, only if the row is as it was read
   * (`seen`, its `updated_at`): the live rows' text written again as
   * publishing writes it now (content-reproject.ts). Nothing else of the row
   * changes. False when it changed since.
   */
  async setLessonBody(orgId: OrgId, id: string, seen: string, body: string): Promise<boolean> {
    return scoped(
      this.#sql,
      practiceStaff(orgId),
      async (tx) => {
        const rows = await tx.query<{ id: string }>(
          `UPDATE prep_lessons SET body = $4, updated_at = now() WHERE org_id = $1 AND id = $2 AND updated_at = $3::timestamptz RETURNING id`,
          [orgId, id, seen, body],
        );
        return rows.length > 0;
      },
      moveTimeout,
    );
  }

  /**
   * Put a lesson's texts in other languages in place of its own, only if the row is as it was read (`seen`, its
   * `updated_at`): publishing's texts written to a live row (plan P09, slice H3's re-projection). Checked against the
   * strict overlay first: a key no overlay has throws, and nothing is written. Nothing else of the row changes. False
   * when it changed since.
   */
  async setLessonTranslations(orgId: OrgId, id: string, seen: string, translations: Translations<LessonTextOverlay>): Promise<boolean> {
    const json = storedTranslations(lessonTranslations, translations);
    return scoped(
      this.#sql,
      practiceStaff(orgId),
      async (tx) => {
        const rows = await tx.query<{ id: string }>(
          `UPDATE prep_lessons SET translations = $4::jsonb, updated_at = now() WHERE org_id = $1 AND id = $2 AND updated_at = $3::timestamptz RETURNING id`,
          [orgId, id, seen, json],
        );
        return rows.length > 0;
      },
      moveTimeout,
    );
  }

  // --- tracks --------------------------------------------------------------------------

  /**
   * Show or hide a track and everything in it at once: the track, its lessons and its problems (a starter pack taken
   * back, such as cs-fundamentals' theory MCQs). Nothing is deleted: learners' submissions, progress and comments stay.
   * `published: true` publishes every item in the track, so it is not an exact undo for items staff had unpublished by
   * hand before hiding (nothing records which). Null when the site has no track by that address.
   */
  async setTrackContentPublished(orgId: OrgId, trackSlug: string, published: boolean): Promise<{ readonly problems: number; readonly lessons: number } | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const [track] = await tx.query<{ id: string }>(`UPDATE prep_tracks SET published = $3, updated_at = now() WHERE org_id = $1 AND slug = $2 RETURNING id`, [orgId, trackSlug, published]);
      if (track === undefined) return null;
      const items = await tx.query<{ problem_id: string | null; lesson_id: string | null }>(
        `SELECT i.problem_id, i.lesson_id FROM prep_items i JOIN prep_modules m ON m.org_id = i.org_id AND m.id = i.module_id WHERE i.org_id = $1 AND m.track_id = $2`,
        [orgId, track.id],
      );
      const problemIds = [...new Set(items.flatMap((i) => (i.problem_id === null ? [] : [i.problem_id])))];
      const lessonIds = [...new Set(items.flatMap((i) => (i.lesson_id === null ? [] : [i.lesson_id])))];
      const problems = problemIds.length === 0 ? [] : await tx.query(`UPDATE practice_problems SET published = $3, updated_at = now() WHERE org_id = $1 AND id = ANY($2::text[]) AND NOT (reserved AND $3) RETURNING id`, [orgId, problemIds, published]);
      const lessons = lessonIds.length === 0 ? [] : await tx.query(`UPDATE prep_lessons SET published = $3, updated_at = now() WHERE org_id = $1 AND id = ANY($2::text[]) RETURNING id`, [orgId, lessonIds, published]);
      return { problems: problems.length, lessons: lessons.length };
    });
  }

  /** Every track the scope may read, with its modules; with `withTranslations`, their languages and texts in other languages too (plan P09). */
  async tracks(scope: PracticeScope, options: { readonly withTranslations?: boolean } = {}): Promise<readonly Track[]> {
    const texts = options.withTranslations === true;
    return scoped(this.#sql, scope, async (tx) => {
      const tracks = await tx.query<{
        id: string;
        slug: string;
        title: string;
        description: string;
        position: number;
        published: boolean;
        updated_at: string | Date;
        text_language?: TextLanguage;
        translations?: unknown;
      }>(`SELECT id, slug, title, description, position, published, updated_at${texts ? ", text_language, translations" : ""} FROM prep_tracks WHERE org_id = $1 ORDER BY position, title`, [
        scope.orgId,
      ]);
      if (tracks.length === 0) return [];
      const modules = await tx.query<{ id: string; track_id: string; title: string; position: number; translations?: unknown }>(
        `SELECT id, track_id, title, position${texts ? ", translations" : ""} FROM prep_modules WHERE org_id = $1 AND track_id = ANY($2) ORDER BY position`,
        [scope.orgId, tracks.map((t) => t.id)],
      );
      const items = await tx.query<{ id: string; module_id: string; position: number; problem_id: string | null; lesson_id: string | null; place?: number | string | null }>(
        `SELECT id, module_id, position, problem_id, lesson_id${texts ? ", place" : ""} FROM prep_items WHERE org_id = $1 AND module_id = ANY($2) ORDER BY position`,
        [scope.orgId, modules.map((m) => m.id)],
      );
      const itemsOf = new Map<string, TrackItem[]>();
      for (const i of items) {
        const list = itemsOf.get(i.module_id) ?? [];
        list.push({ id: i.id, position: Number(i.position), problemId: i.problem_id, lessonId: i.lesson_id, ...(texts ? { place: i.place == null ? null : Number(i.place) } : {}) });
        itemsOf.set(i.module_id, list);
      }
      const modulesOf = new Map<string, TrackModule[]>();
      for (const m of modules) {
        const list = modulesOf.get(m.track_id) ?? [];
        list.push({
          id: m.id,
          title: m.title,
          position: Number(m.position),
          items: itemsOf.get(m.id) ?? [],
          ...(texts ? { translations: readTranslations(moduleTextOverlay, m.translations) } : {}),
        });
        modulesOf.set(m.track_id, list);
      }
      return tracks.map((t) => ({
        id: t.id,
        slug: t.slug,
        title: t.title,
        description: t.description,
        position: Number(t.position),
        published: t.published,
        updatedAt: iso(t.updated_at),
        modules: modulesOf.get(t.id) ?? [],
        ...(texts ? { textLanguage: t.text_language!, translations: readTranslations(trackTextOverlay, t.translations) } : {}),
      }));
    });
  }

  /**
   * Save a track whole: its modules and items are replaced by the draft's. A module's texts in other languages are the
   * draft's, or else those of the module of the same title the track had: the console and publishing save a track
   * whole, with no texts but its own, and a reorder keeps them (plan P09). Never in the track's own language: given,
   * that throws; kept from before a change of the track's language, it goes. An item keeps its `place` the same way.
   */
  async saveTrack(orgId: OrgId, id: string | null, draft: TrackDraft): Promise<string | null> {
    const translations = storedTranslations(trackTranslations, draft.translations);
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const trackId = id ?? this.#newId();
      let own: TextLanguage;
      try {
        const rows =
          id === null
            ? await tx.query<{ id: string; text_language: TextLanguage }>(
                `INSERT INTO prep_tracks (org_id, id, slug, title, description, position, published, text_language, translations)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, COALESCE($8, 'en'), COALESCE($9::jsonb, '{}')) RETURNING id, text_language`,
                [orgId, trackId, draft.slug, draft.title, draft.description, draft.position, draft.published, draft.textLanguage ?? null, translations],
              )
            : await tx.query<{ id: string; text_language: TextLanguage }>(
                `UPDATE prep_tracks SET slug = $3, title = $4, description = $5, position = $6, published = $7,
                        text_language = COALESCE($8, text_language), translations = COALESCE($9::jsonb, translations), updated_at = now()
                  WHERE org_id = $1 AND id = $2 RETURNING id, text_language`,
                [orgId, trackId, draft.slug, draft.title, draft.description, draft.position, draft.published, draft.textLanguage ?? null, translations],
              );
        if (rows[0] === undefined) return null;
        own = rows[0].text_language;
      } catch (error) {
        if (isUnique(error)) throw new PrepSlugTaken("track");
        throw error;
      }
      const before = new Map<string, Translations<ModuleTextOverlay>>();
      const places = new Map<string, number>();
      if (id !== null) {
        const old = await tx.query<{ title: string; translations: unknown }>(`SELECT title, translations FROM prep_modules WHERE org_id = $1 AND track_id = $2`, [orgId, trackId]);
        for (const m of old) before.set(m.title, readTranslations(moduleTextOverlay, m.translations));
        const placed = await tx.query<{ title: string; item: string; place: number | string }>(
          `SELECT m.title, coalesce('p:' || i.problem_id, 'l:' || i.lesson_id) AS item, i.place
             FROM prep_items i JOIN prep_modules m ON m.org_id = i.org_id AND m.id = i.module_id
            WHERE m.org_id = $1 AND m.track_id = $2 AND i.place IS NOT NULL`,
          [orgId, trackId],
        );
        for (const i of placed) places.set(`${i.title}\u0000${i.item}`, Number(i.place));
      }
      await tx.query(`DELETE FROM prep_modules WHERE org_id = $1 AND track_id = $2`, [orgId, trackId]);
      for (const [m, module] of draft.modules.entries()) {
        const moduleId = this.#newId();
        const texts = module.translations ?? Object.fromEntries(Object.entries(before.get(module.title) ?? {}).filter(([lang]) => lang !== own));
        if (Object.hasOwn(texts, own)) throw new Error(`The module ${module.title} has a text in its track's own language (${own}): its title is that text`);
        await tx.query(`INSERT INTO prep_modules (org_id, id, track_id, title, position, translations) VALUES ($1, $2, $3, $4, $5, $6::jsonb)`, [
          orgId,
          moduleId,
          trackId,
          module.title,
          m,
          storedTranslations(moduleTranslations, texts),
        ]);
        for (const [i, item] of module.items.entries()) {
          await tx.query(`INSERT INTO prep_items (org_id, id, module_id, position, problem_id, lesson_id, place) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [
            orgId,
            this.#newId(),
            moduleId,
            i,
            "problemId" in item ? item.problemId : null,
            "lessonId" in item ? item.lessonId : null,
            item.place ?? places.get(`${module.title}\u0000${"problemId" in item ? `p:${item.problemId}` : `l:${item.lessonId}`}`) ?? null,
          ]);
        }
      }
      return trackId;
    });
  }

  /**
   * Teach problems the site has already in a track's modules too (a language track's base, from the DSA course): each
   * named module holds these problems and nothing else, in this order. Only published ones that are not a timed test's.
   * What is not on the site, and a module the track does not have, are given back; a track that is not there: null.
   */
  async reuseProblems(
    orgId: OrgId,
    trackSlug: string,
    lists: readonly { readonly module: string; readonly problems: readonly string[] }[],
  ): Promise<{ readonly placed: number; readonly missing: readonly string[]; readonly noModule: readonly string[] } | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const [track] = await tx.query<{ id: string }>(`SELECT id FROM prep_tracks WHERE org_id = $1 AND slug = $2 FOR UPDATE`, [orgId, trackSlug]);
      if (track === undefined) return null;
      const modules = new Map((await tx.query<{ id: string; title: string }>(`SELECT id, title FROM prep_modules WHERE org_id = $1 AND track_id = $2`, [orgId, track.id])).map((m) => [m.title, m.id]));
      const found = new Map(
        (
          await tx.query<{ id: string; slug: string }>(`SELECT id, slug FROM practice_problems WHERE org_id = $1 AND slug = ANY($2::text[]) AND published AND NOT reserved`, [
            orgId,
            [...new Set(lists.flatMap((l) => l.problems))],
          ])
        ).map((p) => [p.slug, p.id]),
      );
      const missing: string[] = [];
      const noModule: string[] = [];
      let placed = 0;
      let changed = false;
      for (const l of lists) {
        const module = modules.get(l.module);
        if (module === undefined) {
          noModule.push(l.module);
          continue;
        }
        missing.push(...l.problems.filter((s) => !found.has(s)));
        const ids = l.problems.flatMap((s) => found.get(s) ?? []);
        placed += ids.length;
        const now = await tx.query<{ problem_id: string | null }>(`SELECT problem_id FROM prep_items WHERE org_id = $1 AND module_id = $2 ORDER BY position`, [orgId, module]);
        if (now.length === ids.length && now.every((x, i) => x.problem_id === ids[i])) continue;
        changed = true;
        await tx.query(`DELETE FROM prep_items WHERE org_id = $1 AND module_id = $2`, [orgId, module]);
        for (const [i, id] of ids.entries()) {
          await tx.query(`INSERT INTO prep_items (org_id, id, module_id, position, problem_id, lesson_id, place) VALUES ($1, $2, $3, $4, $5, NULL, $6)`, [orgId, this.#newId(), module, i, id, i + 1]);
        }
      }
      // An item is only ever written with its track, whose `updated_at` moves with it (course-order.ts).
      if (changed) await tx.query(`UPDATE prep_tracks SET updated_at = now() WHERE org_id = $1 AND id = $2`, [orgId, track.id]);
      return { placed, missing, noModule };
    });
  }

  // --- the problem of the day ------------------------------------------------------------

  async potd(scope: PracticeScope, from: string, to: string): Promise<readonly { readonly day: string; readonly problemId: string }[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ day: string; problem_id: string }>(
          `SELECT to_char(day, 'YYYY-MM-DD') AS day, problem_id FROM prep_potd WHERE org_id = $1 AND day BETWEEN $2 AND $3 ORDER BY day`,
          [scope.orgId, from, to],
        )
      ).map((r) => ({ day: r.day, problemId: r.problem_id })),
    );
  }

  /** `at`: from when the day has it (a badge counts only who solved it after; 0101). */
  async setPotd(orgId: OrgId, day: string, problemId: string | null, at: Date = new Date()): Promise<void> {
    await scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      if (problemId === null) await tx.query(`DELETE FROM prep_potd WHERE org_id = $1 AND day = $2`, [orgId, day]);
      else
        await tx.query(
          `INSERT INTO prep_potd AS p (org_id, day, problem_id, set_at) VALUES ($1, $2, $3, $4)
           ON CONFLICT (org_id, day) DO UPDATE SET problem_id = $3, set_at = CASE WHEN p.problem_id = $3 THEN p.set_at ELSE $4 END`,
          [orgId, day, problemId, at],
        );
    });
  }

  // --- lessons done -----------------------------------------------------------------------

  async lessonsDone(scope: PracticeScope): Promise<readonly { readonly lessonId: string; readonly at: string }[]> {
    if (scope.actor === "learner" && scope.learnerId === null) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ lesson_id: string; done_at: string | Date }>(
          `SELECT lesson_id, done_at FROM prep_lessons_done WHERE org_id = $1 AND learner_id = $2 ORDER BY done_at`,
          [scope.orgId, own(scope)],
        )
      ).map((r) => ({ lessonId: r.lesson_id, at: iso(r.done_at) })),
    );
  }

  /** True when this marks it done for the first time. */
  async markLessonDone(scope: PracticeScope, lessonId: string, at: Date = new Date()): Promise<boolean> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ lesson_id: string }>(
        `INSERT INTO prep_lessons_done (org_id, learner_id, lesson_id, done_at) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING RETURNING lesson_id`,
        [scope.orgId, own(scope), lessonId, at],
      );
      return rows.length > 0;
    });
  }

  // --- saved lists --------------------------------------------------------------------------

  async saved(scope: PracticeScope): Promise<readonly SavedProblem[]> {
    if (scope.actor === "learner" && scope.learnerId === null) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ list: string; problem_id: string; added_at: string | Date }>(
          `SELECT list, problem_id, added_at FROM prep_saved WHERE org_id = $1 AND learner_id = $2 ORDER BY list, added_at`,
          [scope.orgId, own(scope)],
        )
      ).map((r) => ({ list: r.list, problemId: r.problem_id, addedAt: iso(r.added_at) })),
    );
  }

  async save(scope: PracticeScope, list: string, problemId: string): Promise<void> {
    await scoped(this.#sql, scope, (tx) =>
      tx.query(`INSERT INTO prep_saved (org_id, learner_id, list, problem_id) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING`, [
        scope.orgId,
        own(scope),
        list,
        problemId,
      ]),
    );
  }

  async unsave(scope: PracticeScope, list: string, problemId: string): Promise<void> {
    await scoped(this.#sql, scope, (tx) =>
      tx.query(`DELETE FROM prep_saved WHERE org_id = $1 AND learner_id = $2 AND list = $3 AND problem_id = $4`, [scope.orgId, own(scope), list, problemId]),
    );
  }

  // --- notes -----------------------------------------------------------------------------------

  async notes(scope: PracticeScope): Promise<readonly Note[]> {
    if (scope.actor === "learner" && scope.learnerId === null) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ ref_kind: NoteKind; ref_id: string; title: string; body: string; updated_at: string | Date }>(
          `SELECT ref_kind, ref_id, title, body, updated_at FROM prep_notes WHERE org_id = $1 AND learner_id = $2 ORDER BY updated_at DESC LIMIT 2000`,
          [scope.orgId, own(scope)],
        )
      ).map((r) => ({ refKind: r.ref_kind, refId: r.ref_id, title: r.title, body: r.body, updatedAt: iso(r.updated_at) })),
    );
  }

  async saveNote(scope: PracticeScope, note: Omit<Note, "updatedAt">): Promise<Note> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ updated_at: string | Date }>(
        `INSERT INTO prep_notes (org_id, learner_id, ref_kind, ref_id, title, body) VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (org_id, learner_id, ref_kind, ref_id) DO UPDATE SET title = $5, body = $6, updated_at = now()
         RETURNING updated_at`,
        [scope.orgId, own(scope), note.refKind, note.refId, note.title, note.body],
      );
      return { ...note, updatedAt: iso(rows[0]!.updated_at) };
    });
  }

  async deleteNote(scope: PracticeScope, refKind: NoteKind, refId: string): Promise<boolean> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ ref_id: string }>(
        `DELETE FROM prep_notes WHERE org_id = $1 AND learner_id = $2 AND ref_kind = $3 AND ref_id = $4 RETURNING ref_id`,
        [scope.orgId, own(scope), refKind, refId],
      );
      return rows.length > 0;
    });
  }

  // --- sprint quizzes and days off ------------------------------------------------------------------

  async sprintQuizzes(scope: PracticeScope, planId: string): Promise<readonly SprintQuiz[]> {
    if (scope.actor === "learner" && scope.learnerId === null) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ sprint: number; score: number; total: number; results: Record<string, boolean>; taken_at: string | Date }>(
          `SELECT sprint, score, total, results, taken_at FROM prep_sprint_quizzes WHERE org_id = $1 AND learner_id = $2 AND plan_id = $3 ORDER BY taken_at`,
          [scope.orgId, own(scope), planId],
        )
      ).map((r) => ({ sprint: Number(r.sprint), score: Number(r.score), total: Number(r.total), results: r.results, takenAt: iso(r.taken_at) })),
    );
  }

  /** Every question of the sprint quizzes a learner has passed, in any plan. */
  async passedQuestions(scope: PracticeScope, passPercent: number): Promise<ReadonlySet<string>> {
    return scoped(this.#sql, scope, async (tx) =>
      new Set((await tx.query<{ id: string }>(`SELECT DISTINCT q.id FROM prep_sprint_quizzes s, jsonb_object_keys(CASE WHEN jsonb_typeof(s.results) = 'object' THEN s.results ELSE '{}'::jsonb END) AS q(id) WHERE s.org_id = $1 AND s.learner_id = $2 AND s.score * 100 >= $3::int * s.total`, [scope.orgId, own(scope), passPercent])).map((r) => r.id)),
    );
  }

  async addSprintQuiz(scope: PracticeScope, planId: string, quiz: Omit<SprintQuiz, "takenAt">, at: Date): Promise<void> {
    await scoped(this.#sql, scope, (tx) =>
      tx.query(`INSERT INTO prep_sprint_quizzes (org_id, id, learner_id, plan_id, sprint, score, total, results, taken_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [
        scope.orgId,
        this.#newId(),
        own(scope),
        planId,
        quiz.sprint,
        quiz.score,
        quiz.total,
        JSON.stringify(quiz.results),
        at,
      ]),
    );
  }

  /** The days a learner took off on purpose, oldest first. */
  async freezes(scope: PracticeScope): Promise<readonly string[]> {
    if (scope.actor === "learner" && scope.learnerId === null) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (await tx.query<{ day: string }>(`SELECT to_char(day, 'YYYY-MM-DD') AS day FROM prep_freezes WHERE org_id = $1 AND learner_id = $2 ORDER BY day`, [scope.orgId, own(scope)])).map(
        (r) => r.day,
      ),
    );
  }

  /** Take a day off. False when it was taken already. */
  async freeze(scope: PracticeScope, day: string): Promise<boolean> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ day: string }>(`INSERT INTO prep_freezes (org_id, learner_id, day) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING RETURNING day`, [
        scope.orgId,
        own(scope),
        day,
      ]);
      return rows.length > 0;
    });
  }

  // --- revision cards ------------------------------------------------------------------------------

  async cards(scope: PracticeScope): Promise<readonly Card[]> {
    if (scope.actor === "learner" && scope.learnerId === null) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (await tx.query<CardRow>(`SELECT ${CARD_COLUMNS} FROM prep_cards WHERE org_id = $1 AND learner_id = $2 ORDER BY due_on, problem_id`, [scope.orgId, own(scope)])).map(
        toCard,
      ),
    );
  }

  /** A card for a newly solved problem; one already there is left as it is. */
  async addCard(scope: PracticeScope, problemId: string, dueOn: string): Promise<void> {
    await scoped(this.#sql, scope, (tx) =>
      tx.query(
        `INSERT INTO prep_cards (org_id, learner_id, problem_id, due_on, interval_days, ease) VALUES ($1, $2, $3, $4, 1, 2.5) ON CONFLICT DO NOTHING`,
        [scope.orgId, own(scope), problemId, dueOn],
      ),
    );
  }

  async saveCard(scope: PracticeScope, card: Card): Promise<void> {
    await scoped(this.#sql, scope, (tx) =>
      tx.query(
        `UPDATE prep_cards SET due_on = $4, interval_days = $5, ease = $6, reps = $7, last_grade = $8, reviewed_at = $9
          WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3`,
        [scope.orgId, own(scope), card.problemId, card.dueOn, card.intervalDays, card.ease, card.reps, card.lastGrade, card.reviewedAt],
      ),
    );
  }

  // --- a lesson's quiz -------------------------------------------------------------------------------

  /**
   * How many questions each lesson's quiz asks, by lesson id (a lesson that asks none is not in it): the published
   * mcq and numeric problems only, as prep.ts `#quiz` asks them; a hidden one or one of another kind is not counted.
   */
  async lessonQuizCounts(scope: PracticeScope): Promise<ReadonlyMap<string, number>> {
    const rows = await scoped(this.#sql, scope, (tx) =>
      tx.query<{ lesson_id: string; n: number }>(
        `SELECT q.lesson_id, count(*)::int AS n
           FROM prep_lesson_quiz q
           JOIN practice_problems p ON p.org_id = q.org_id AND p.id = q.problem_id
          WHERE q.org_id = $1 AND p.published AND p.question_kind IN ('mcq', 'numeric')
          GROUP BY q.lesson_id`,
        [scope.orgId],
      ),
    );
    return new Map(rows.map((r) => [r.lesson_id, r.n]));
  }

  /** The problems a lesson's quiz asks, in order. */
  async lessonQuiz(scope: PracticeScope, lessonId: string): Promise<readonly string[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (await tx.query<{ problem_id: string }>(`SELECT problem_id FROM prep_lesson_quiz WHERE org_id = $1 AND lesson_id = $2 ORDER BY position`, [scope.orgId, lessonId])).map((r) => r.problem_id),
    );
  }

  /** The same for several lessons at once, by lesson, in the order asked; a lesson with no quiz is left out. */
  async lessonQuizzes(scope: PracticeScope, lessonIds: readonly string[]): Promise<ReadonlyMap<string, readonly string[]>> {
    if (lessonIds.length === 0) return new Map();
    const rows = await scoped(this.#sql, scope, (tx) =>
      tx.query<{ lesson_id: string; problem_ids: string[] }>(
        `SELECT lesson_id, array_agg(problem_id ORDER BY position) AS problem_ids FROM prep_lesson_quiz WHERE org_id = $1 AND lesson_id = ANY($2::text[]) GROUP BY lesson_id`,
        [scope.orgId, [...lessonIds]],
      ),
    );
    const byLesson = new Map(rows.map((r) => [r.lesson_id, r.problem_ids]));
    return new Map(lessonIds.flatMap((id) => (byLesson.has(id) ? [[id, byLesson.get(id)!] as const] : [])));
  }

  async setLessonQuiz(orgId: OrgId, lessonId: string, problemIds: readonly string[]): Promise<void> {
    await scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      await tx.query(`DELETE FROM prep_lesson_quiz WHERE org_id = $1 AND lesson_id = $2`, [orgId, lessonId]);
      for (const [position, problemId] of problemIds.entries()) {
        await tx.query(`INSERT INTO prep_lesson_quiz (org_id, lesson_id, position, problem_id) VALUES ($1, $2, $3, $4)`, [orgId, lessonId, position, problemId]);
      }
    });
  }

  // --- shared code ----------------------------------------------------------------------------------

  async addShare(orgId: OrgId, share: { id: string; learnerId: string; problemId: string; language: string; source: string }, at: Date): Promise<void> {
    await scoped(this.#sql, practiceStaff(orgId), (tx) =>
      tx.query(`INSERT INTO prep_code_shares (org_id, id, learner_id, problem_id, language, source, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [
        orgId,
        share.id,
        share.learnerId,
        share.problemId,
        share.language,
        share.source,
        at,
      ]),
    );
  }

  /**
   * A shared solution by its link. A listed one (a peer solution, TP1 L4a) that staff hid is none: its link is the same
   * id learners saw it by. `listed` says which it is, so the page names its author as the peer list does.
   */
  async share(orgId: OrgId, id: string): Promise<{ readonly learnerId: string; readonly problemId: string; readonly language: string; readonly source: string; readonly createdAt: string; readonly listed: boolean } | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ learner_id: string; problem_id: string; language: string; source: string; created_at: string | Date; listed: boolean }>(
        `SELECT learner_id, problem_id, language, source, created_at, listed FROM prep_code_shares
          WHERE org_id = $1 AND id = $2 AND hidden_at IS NULL`,
        [orgId, id],
      );
      const r = rows[0];
      return r === undefined ? null : { learnerId: r.learner_id, problemId: r.problem_id, language: r.language, source: r.source, createdAt: iso(r.created_at), listed: r.listed };
    });
  }

  /** A learner's shared solutions, newest first. */
  async sharesOf(orgId: OrgId, learnerId: string): Promise<readonly { readonly id: string; readonly problemId: string; readonly language: string; readonly createdAt: string }[]> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) =>
      (
        await tx.query<{ id: string; problem_id: string; language: string; created_at: string | Date }>(
          `SELECT id, problem_id, language, created_at FROM prep_code_shares WHERE org_id = $1 AND learner_id = $2 AND (listed OR hidden_at IS NULL) ORDER BY created_at DESC, id LIMIT 500`,
          [orgId, learnerId],
        )
      ).map((r) => ({ id: r.id, problemId: r.problem_id, language: r.language, createdAt: iso(r.created_at) })),
    );
  }

  /** Take a shared solution down: only its own learner's. False when there was none. */
  async deleteShare(orgId: OrgId, learnerId: string, id: string): Promise<boolean> {
    return scoped(this.#sql, practiceStaff(orgId), (tx) => takeDownShare(tx, orgId, learnerId, id));
  }

  /** How many a learner shared since a moment: shares are capped per day. */
  async sharesSince(orgId: OrgId, learnerId: string, since: Date): Promise<number> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) =>
      Number((await tx.query<{ n: string }>(`SELECT count(*) AS n FROM prep_code_shares WHERE org_id = $1 AND learner_id = $2 AND created_at >= $3`, [orgId, learnerId, since]))[0]!.n),
    );
  }

  // --- coins ---------------------------------------------------------------------------------------

  /** Pay a reward. False when that key was paid already. */
  async award(orgId: OrgId, learnerId: string, reward: { rule: string; amount: number; key: string }, at: Date = new Date()): Promise<boolean> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `INSERT INTO prep_coins (org_id, id, learner_id, rule, amount, key, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (org_id, learner_id, key) DO NOTHING RETURNING id`,
        [orgId, this.#newId(), learnerId, reward.rule, reward.amount, reward.key, at],
      );
      return rows.length > 0;
    });
  }

  async coins(scope: PracticeScope, limit = 50): Promise<{ readonly balance: number; readonly history: readonly CoinEntry[] }> {
    if (scope.actor === "learner" && scope.learnerId === null) return { balance: 0, history: [] };
    return scoped(this.#sql, scope, async (tx) => {
      const who = own(scope);
      const total = await tx.query<{ balance: string | null }>(`SELECT sum(amount) AS balance FROM prep_coins WHERE org_id = $1 AND learner_id = $2`, [scope.orgId, who]);
      const history = await tx.query<{ rule: string; amount: number; key: string; created_at: string | Date }>(
        `SELECT rule, amount, key, created_at FROM prep_coins WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at DESC, id LIMIT $3`,
        [scope.orgId, who, limit],
      );
      return {
        balance: Number(total[0]?.balance ?? 0),
        history: history.map((r) => ({ rule: r.rule, amount: Number(r.amount), key: r.key, createdAt: iso(r.created_at) })),
      };
    });
  }

  /**
   * Pay a reward up to a day's cap: what was paid (0: that key was paid already, or the cap is reached). The day's sum
   * and the payment are one step under the learner's lock, so two at once cannot both take the last of it.
   */
  async awardCapped(orgId: OrgId, learnerId: string, reward: { rule: string; amount: number; key: string }, at: Date, cap: { readonly since: Date; readonly max: number; readonly except: readonly string[] }): Promise<number> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      // Most calls are a visit paid already today: no lock for those.
      const paid = await tx.query(`SELECT 1 FROM prep_coins WHERE org_id = $1 AND learner_id = $2 AND key = $3`, [orgId, learnerId, reward.key]);
      if (paid.length > 0) return 0;
      await tx.query(`SELECT 1 FROM learners WHERE org_id = $1 AND id = $2 FOR NO KEY UPDATE`, [orgId, learnerId]);
      const rows = await tx.query<{ total: string | null }>(
        `SELECT sum(amount) AS total FROM prep_coins WHERE org_id = $1 AND learner_id = $2 AND created_at >= $3 AND amount > 0 AND NOT (rule = ANY($4))`,
        [orgId, learnerId, cap.since, [...cap.except]],
      );
      const amount = Math.min(reward.amount, cap.max - Number(rows[0]?.total ?? 0));
      if (amount <= 0) return 0;
      const made = await tx.query(
        `INSERT INTO prep_coins (org_id, id, learner_id, rule, amount, key, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (org_id, learner_id, key) DO NOTHING RETURNING id`,
        [orgId, this.#newId(), learnerId, reward.rule, amount, reward.key, at],
      );
      return made.length > 0 ? amount : 0;
    });
  }

  /** Which of these keys were paid already. */
  async paidKeys(orgId: OrgId, learnerId: string, keys: readonly string[]): Promise<ReadonlySet<string>> {
    if (keys.length === 0) return new Set();
    return scoped(this.#sql, practiceStaff(orgId), async (tx) =>
      new Set((await tx.query<{ key: string }>(`SELECT key FROM prep_coins WHERE org_id = $1 AND learner_id = $2 AND key = ANY($3::text[])`, [orgId, learnerId, [...keys]])).map((r) => r.key)),
    );
  }

  /** When the first of these was done (a problem solved, a lesson finished), and on how many days since then (in India) the learner did something for the first time. */
  async begun(orgId: OrgId, learnerId: string, items: { readonly problems: readonly string[]; readonly lessons: readonly string[] }): Promise<{ readonly at: string; readonly days: number } | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const [r] = await tx.query<{ at: string | Date | null; days: string }>(
        `WITH done AS (
           SELECT problem_id AS id, min(created_at) AS at, problem_id = ANY($3::text[]) AS mine FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND status = 'passed' GROUP BY problem_id
           UNION ALL SELECT lesson_id, done_at, lesson_id = ANY($4::text[]) FROM prep_lessons_done WHERE org_id = $1 AND learner_id = $2),
         first AS (SELECT min(at) AS at FROM done WHERE mine)
         SELECT first.at, count(DISTINCT (done.at AT TIME ZONE 'Asia/Kolkata')::date) AS days FROM first JOIN done ON done.at >= first.at GROUP BY first.at`,
        [orgId, learnerId, [...items.problems], [...items.lessons]],
      );
      return r === undefined || r.at === null ? null : { at: iso(r.at), days: Number(r.days) };
    });
  }

  /**
   * What a learner sent for a problem: how many were wrong, and whether the accepted one counted in a contest; whether
   * they were told its answer somewhere else first (learn-answers-shown.ts); and whether a battle on it ended without
   * their solving it, which opens its editorial to them.
   */
  async tries(orgId: OrgId, learnerId: string, problemId: string): Promise<{ readonly wrong: number; readonly inContest: boolean; readonly shown: boolean; readonly battled: boolean }> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const [r] = await tx.query<{ wrong: string; in_contest: boolean | null; shown: boolean; battled: boolean }>(
        `SELECT count(*) FILTER (WHERE status <> 'passed') AS wrong, bool_or(contest_id IS NOT NULL) FILTER (WHERE status = 'passed') AS in_contest, ${ANSWER_SHOWN} AS shown,
                EXISTS (SELECT 1 FROM prep_battle_players p JOIN prep_battles b ON b.org_id = p.org_id AND b.id = p.battle_id
                         WHERE p.org_id = $1 AND p.learner_id = $2 AND b.problem_id = $3 AND b.status = 'over'
                           AND NOT EXISTS (SELECT 1 FROM prep_battle_submissions t WHERE t.org_id = b.org_id AND t.battle_id = b.id AND t.side = p.side AND t.status = 'passed')) AS battled
           FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3`,
        [orgId, learnerId, problemId],
      );
      return { wrong: Number(r!.wrong), inContest: r!.in_contest === true, shown: r!.shown, battled: r!.battled };
    });
  }

  /** The learner is about to be told these questions' answers (a quiz handed in): kept before they are. */
  async answersShown(scope: PracticeScope, problemIds: readonly string[], at: Date): Promise<void> {
    await scoped(this.#sql, scope, (tx) => markAnswersShown(tx, scope.orgId, own(scope), problemIds, at));
  }

  // --- the plan ---------------------------------------------------------------------------------------

  async activePlan(scope: PracticeScope): Promise<Plan | null> {
    if (scope.actor === "learner" && scope.learnerId === null) return null;
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{
        id: string;
        mode: "track" | "sprints";
        name: string;
        track_id: string | null;
        level: PlanLevel;
        deadline: string;
        daily_minutes: number;
        weekend_minutes: number | null;
        off_days: number[];
        goal: string;
        role: string | null;
        created_at: string | Date;
      }>(
        `SELECT id, mode, name, track_id, level, to_char(deadline, 'YYYY-MM-DD') AS deadline, daily_minutes, weekend_minutes, off_days, goal, role, created_at
           FROM prep_plans WHERE org_id = $1 AND learner_id = $2 AND status = 'active'`,
        [scope.orgId, own(scope)],
      );
      const r = rows[0];
      return r === undefined
        ? null
        : {
            id: r.id,
            mode: r.mode,
            name: r.name,
            trackId: r.track_id,
            level: r.level,
            deadline: r.deadline,
            dailyMinutes: Number(r.daily_minutes),
            weekendMinutes: r.weekend_minutes === null ? null : Number(r.weekend_minutes),
            offDays: r.off_days.map(Number),
            goal: r.goal,
            role: r.role,
            createdAt: iso(r.created_at),
          };
    });
  }

  /** Start a plan with its tasks and open it; the one that was open stays in the learner's list (0120). */
  async startPlan(scope: PracticeScope, plan: PlanDraft, tasks: readonly TaskDraft[]): Promise<string> {
    return scoped(this.#sql, scope, async (tx) => {
      const who = own(scope);
      await tx.query(`UPDATE prep_plans SET status = 'archived', kept = true WHERE org_id = $1 AND learner_id = $2 AND status = 'active'`, [scope.orgId, who]);
      const planId = this.#newId();
      await tx.query(
        `INSERT INTO prep_plans (org_id, id, learner_id, track_id, level, deadline, daily_minutes, weekend_minutes, off_days, goal, role)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [scope.orgId, planId, who, plan.trackId, plan.level, plan.deadline, plan.dailyMinutes, plan.weekendMinutes, [...plan.offDays], plan.goal, plan.role ?? null],
      );
      for (const task of tasks) await this.#insertTask(tx, scope.orgId, planId, who, task);
      return planId;
    });
  }

  /**
   * Change a running plan: its settings, and its open tasks laid out again.
   * Done tasks stay as they were, and so do the learner's own tasks and the
   * revision a sprint quiz set; every other open task gives way to `tasks`.
   */
  async replan(scope: PracticeScope, planId: string, settings: PlanSettings, tasks: readonly TaskDraft[]): Promise<void> {
    await scoped(this.#sql, scope, async (tx) => {
      const who = own(scope);
      const changed = await tx.query(
        `UPDATE prep_plans SET deadline = $4, daily_minutes = $5, weekend_minutes = $6, off_days = $7, late_notified_on = NULL
          WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND status = 'active' RETURNING id`,
        [scope.orgId, who, planId, settings.deadline, settings.dailyMinutes, settings.weekendMinutes, [...settings.offDays]],
      );
      if (changed.length === 0) throw new Error("No such active plan");
      await tx.query(
        `DELETE FROM prep_tasks WHERE org_id = $1 AND learner_id = $2 AND plan_id = $3 AND done_at IS NULL
            AND kind <> 'custom' AND NOT (kind = 'revise' AND item_id IS NOT NULL)`,
        [scope.orgId, who, planId],
      );
      for (const task of tasks) await this.#insertTask(tx, scope.orgId, planId, who, task);
    });
  }

  /** Record that the learner is told their plan runs late; false when they were told within the week before `today`. */
  async noteLate(scope: PracticeScope, planId: string, today: string): Promise<boolean> {
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query(
          `UPDATE prep_plans SET late_notified_on = $4::date
            WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND status = 'active'
              AND (late_notified_on IS NULL OR late_notified_on <= $4::date - 7)
           RETURNING id`,
          [scope.orgId, own(scope), planId, today],
        )
      ).length > 0,
    );
  }

  async archivePlan(scope: PracticeScope): Promise<void> {
    await scoped(this.#sql, scope, (tx) =>
      tx.query(`UPDATE prep_plans SET status = 'archived' WHERE org_id = $1 AND learner_id = $2 AND status = 'active'`, [scope.orgId, own(scope)]),
    );
  }

  async #insertTask(tx: SqlExecutor, orgId: OrgId, planId: string, learnerId: string, task: TaskDraft): Promise<string> {
    const id = this.#newId();
    await tx.query(
      `INSERT INTO prep_tasks (org_id, id, plan_id, learner_id, day, sprint, position, kind, item_id, title, est_minutes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
      [orgId, id, planId, learnerId, task.day, task.sprint, task.position, task.kind, task.itemId, task.title, task.estMinutes],
    );
    return id;
  }

  async addTask(scope: PracticeScope, planId: string, task: TaskDraft): Promise<string> {
    return scoped(this.#sql, scope, (tx) => this.#insertTask(tx, scope.orgId, planId, own(scope), task));
  }

  async tasks(scope: PracticeScope, planId: string): Promise<readonly Task[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<TaskRow>(`SELECT ${TASK_COLUMNS} FROM prep_tasks WHERE org_id = $1 AND plan_id = $2 AND learner_id = $3 ORDER BY day, position`, [
          scope.orgId,
          planId,
          own(scope),
        ])
      ).map(toTask),
    );
  }

  /** Move tasks to new days; the first day each was planned for is kept. */
  async moveTasks(scope: PracticeScope, moves: readonly { readonly id: string; readonly day: string; readonly position: number; readonly sprint: number }[]): Promise<void> {
    if (moves.length === 0) return;
    await scoped(this.#sql, scope, async (tx) => {
      for (const m of moves) {
        await tx.query(
          `UPDATE prep_tasks SET rescheduled_from = coalesce(rescheduled_from, day), day = $4, position = $5, sprint = $6
            WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND done_at IS NULL`,
          [scope.orgId, own(scope), m.id, m.day, m.position, m.sprint],
        );
      }
    });
  }

  /** Mark a task done, or undo it. False when there is no such task. */
  async setTaskDone(scope: PracticeScope, id: string, at: Date | null): Promise<boolean> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string }>(`UPDATE prep_tasks SET done_at = $4 WHERE org_id = $1 AND learner_id = $2 AND id = $3 RETURNING id`, [
        scope.orgId,
        own(scope),
        id,
        at,
      ]);
      return rows.length > 0;
    });
  }

  /** Mark done every open task for a track item, in each plan the learner keeps: solving a problem does its task. */
  async completeItem(scope: PracticeScope, itemId: string, at: Date): Promise<number> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `UPDATE prep_tasks t SET done_at = $4
           FROM prep_plans p
          WHERE t.org_id = $1 AND t.learner_id = $2 AND t.item_id = $3 AND t.done_at IS NULL
            AND p.org_id = t.org_id AND p.id = t.plan_id AND (p.status = 'active' OR p.kept)
          RETURNING t.id`,
        [scope.orgId, own(scope), itemId, at],
      );
      return rows.length;
    });
  }

  // --- focus sessions ------------------------------------------------------------------------------

  async startFocus(scope: PracticeScope, taskId: string | null, at: Date): Promise<string> {
    return scoped(this.#sql, scope, async (tx) => {
      const who = own(scope);
      // One session at a time: starting another ends any left open; a task's clock not heard from for 3 minutes (learn-planner-store.ts), where it was last heard.
      await tx.query(
        `UPDATE prep_focus SET ended_at = e.at, seconds = greatest(0, extract(epoch FROM (e.at - started_at))::int)
           FROM (SELECT id AS fid, CASE WHEN seen_at < $3::timestamptz - interval '3 minutes' THEN seen_at ELSE $3::timestamptz END AS at
                   FROM prep_focus WHERE org_id = $1 AND learner_id = $2 AND ended_at IS NULL) e
          WHERE id = e.fid AND org_id = $1 AND learner_id = $2 AND ended_at IS NULL`,
        [scope.orgId, who, at],
      );
      const id = this.#newId();
      await tx.query(`INSERT INTO prep_focus (org_id, id, learner_id, task_id, started_at) VALUES ($1, $2, $3, $4, $5)`, [scope.orgId, id, who, taskId, at]);
      return id;
    });
  }

  /** End a session. Null when there is no such open session. */
  async stopFocus(scope: PracticeScope, id: string, at: Date): Promise<number | null> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ seconds: number }>(
        `UPDATE prep_focus SET ended_at = $4, seconds = greatest(0, least(extract(epoch FROM ($4 - started_at))::int, 43200))
          WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND ended_at IS NULL RETURNING seconds`,
        [scope.orgId, own(scope), id, at],
      );
      return rows[0] === undefined ? null : Number(rows[0].seconds);
    });
  }

  /** What a session that has ended counted. Null when there is no such one. */
  async endedFocus(scope: PracticeScope, id: string): Promise<number | null> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ seconds: number | null }>(`SELECT seconds FROM prep_focus WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND ended_at IS NOT NULL`, [scope.orgId, own(scope), id]);
      return rows[0] === undefined ? null : Number(rows[0].seconds ?? 0);
    });
  }

  /** Seconds of focus by IST day, since a day. */
  async focusByDay(scope: PracticeScope, since: string): Promise<readonly { readonly day: string; readonly seconds: number }[]> {
    if (scope.actor === "learner" && scope.learnerId === null) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ day: string; seconds: string }>(
          `SELECT to_char(started_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD') AS day, sum(seconds) AS seconds
             FROM prep_focus WHERE org_id = $1 AND learner_id = $2 AND seconds IS NOT NULL
              AND (started_at AT TIME ZONE 'Asia/Kolkata')::date >= $3::date
            GROUP BY 1 ORDER BY 1`,
          [scope.orgId, own(scope), since],
        )
      ).map((r) => ({ day: r.day, seconds: Number(r.seconds) })),
    );
  }
}
