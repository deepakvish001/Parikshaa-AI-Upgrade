import { newestText } from "./learn-export-text.js";
import { z } from "zod";
import type { OrgId, Question, StageTestKind, TextLanguage } from "@parikshaa/core";
import type { Difficulty } from "./question-bank.js";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner, practiceStaff, type TextTitles } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Stage tests (migration 0116; DSA-CP.md §8) and practice contests (0119; §10): the timed tests a course's manifest
 * declares, learners' attempts at them, and what was submitted in an attempt.
 *
 * The submissions are apart from practice's on purpose: a reserved problem must never come up in a list, a count, a
 * profile or a coin rule of practice, and none of those reads this table. A learner reads their own rows; every write is
 * in staff's scope, by the service (packages/api learn-stage-tests.ts), whose clock it is.
 */

const iso = (at: string | Date): string => new Date(at).toISOString();
const isoOrNull = (at: string | Date | null): string | null => (at === null ? null : iso(at));

/** A test as publishing writes it. `sets`: the problems' ids, the first try's, then each retake's. */
export interface StageTestDraft {
  readonly id: string;
  readonly kind: StageTestKind;
  readonly trackId: string;
  readonly afterModule: string;
  /** The curriculum's stage it ends; null for a track without a curriculum. */
  readonly stage: string | null;
  readonly position: number;
  readonly title: string;
  readonly textLanguage: TextLanguage;
  /** Its title in other languages. */
  readonly titles: Partial<Readonly<Record<TextLanguage, string>>>;
  readonly minutes: number;
  readonly passPercent: number;
  readonly sets: readonly (readonly string[])[];
}

/** What `saveTests` did with a manifest's tests. */
export interface StageTestsSaved {
  /** Rows written: new, changed or opened again. */
  readonly wrote: number;
  /** Left as they are, by id: a newer upload has said what they are. */
  readonly newer: readonly string[];
  /** Closed now, by id. */
  readonly retired: readonly string[];
}

/** A test of a track as an import finds it. */
export interface StageTestPlace {
  readonly id: string;
  readonly trackId: string;
  readonly afterModule: string;
  /** Learners may start it: every problem of its sets is there and reserved. */
  readonly whole: boolean;
}

export interface StageTest extends Omit<StageTestDraft, "textLanguage" | "titles"> {
  /** Its track's slug. */
  readonly track: string;
  readonly texts: TextTitles;
}

export interface StageTestAttempt {
  readonly id: string;
  readonly testId: string;
  readonly setIndex: number;
  /** The set as it was when the attempt started. */
  readonly problemIds: readonly string[];
  readonly passPercent: number;
  readonly startedAt: string;
  readonly endsAt: string;
  /** Null while it runs. */
  readonly finishedAt: string | null;
  /** Problems solved; null while it runs. */
  readonly score: number | null;
  readonly total: number;
  readonly passed: boolean | null;
}

/** A submission that came in and has no verdict yet. */
export const STAGE_TEST_PENDING = "pending";

/** One submission of an attempt; `answer` is left empty where only its verdict is asked for. `status`: STAGE_TEST_PENDING until judged. */
export interface StageTestSubmission {
  readonly id: string;
  readonly problemId: string;
  readonly language: string | null;
  readonly answer: string;
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  readonly timeMs: number | null;
  readonly memoryKb: number | null;
  /** When it came in. */
  readonly createdAt: string;
}

/** A problem of an attempt, without its question. */
export interface StageTestProblemBrief {
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty;
  readonly kind: Question["kind"];
  readonly texts: TextTitles;
}

interface TestSql {
  readonly id: string;
  readonly kind: StageTestKind;
  readonly track_id: string;
  readonly track: string;
  readonly after_module: string;
  readonly stage: string | null;
  readonly position: number;
  readonly title: string;
  readonly text_language: TextLanguage;
  readonly translations: unknown;
  readonly minutes: number;
  readonly pass_percent: number;
  readonly sets: string[][];
}
const TEST = "c.id, c.kind, c.track_id, t.slug AS track, c.after_module, c.stage, c.position, c.title, c.text_language, c.translations, c.minutes, c.pass_percent, c.sets";
/** Every problem of its sets is there and still reserved: one that Practice shows would be solved, and read about, before the test. */
const WHOLE = `NOT EXISTS (
  SELECT 1 FROM jsonb_array_elements(c.sets) AS a_set, jsonb_array_elements_text(a_set) AS pid
   WHERE NOT EXISTS (SELECT 1 FROM practice_problems p WHERE p.org_id = c.org_id AND p.id = pid AND p.reserved))`;
const titles = z.record(z.string(), z.object({ title: z.string() }));
const toTest = (r: TestSql): StageTest => {
  const read = titles.safeParse(r.translations);
  return {
    id: r.id,
    kind: r.kind,
    trackId: r.track_id,
    track: r.track,
    afterModule: r.after_module,
    stage: r.stage,
    position: r.position,
    title: r.title,
    texts: { textLanguage: r.text_language, titles: read.success ? Object.fromEntries(Object.entries(read.data).map(([lang, t]) => [lang, t.title])) : {} },
    minutes: r.minutes,
    passPercent: r.pass_percent,
    sets: r.sets,
  };
};

interface AttemptSql {
  readonly id: string;
  readonly checkpoint_id: string;
  readonly set_index: number;
  readonly problem_ids: string[];
  readonly pass_percent: number;
  readonly started_at: string | Date;
  readonly ends_at: string | Date;
  readonly finished_at: string | Date | null;
  readonly score: number | null;
  readonly total: number;
  readonly passed: boolean | null;
}
const ATTEMPT = "id, checkpoint_id, set_index, problem_ids, pass_percent, started_at, ends_at, finished_at, score, total, passed";
const toAttempt = (r: AttemptSql): StageTestAttempt => ({
  id: r.id,
  testId: r.checkpoint_id,
  setIndex: r.set_index,
  problemIds: r.problem_ids,
  passPercent: r.pass_percent,
  startedAt: iso(r.started_at),
  endsAt: iso(r.ends_at),
  finishedAt: isoOrNull(r.finished_at),
  score: r.score,
  total: r.total,
  passed: r.passed,
});

interface SubmissionSql {
  readonly id: string;
  readonly problem_id: string;
  readonly language: string | null;
  readonly answer: string;
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  readonly time_ms: number | null;
  readonly memory_kb: number | null;
  readonly created_at: string | Date;
}
const SUBMISSION = "id, problem_id, language, answer, status, passed, total, time_ms, memory_kb, created_at";
const toSubmission = (r: SubmissionSql): StageTestSubmission => ({
  id: r.id,
  problemId: r.problem_id,
  language: r.language,
  answer: r.answer,
  status: r.status,
  passed: r.passed,
  total: r.total,
  timeMs: r.time_ms,
  memoryKb: r.memory_kb,
  createdAt: iso(r.created_at),
});

export class LearnStageTestsStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.#sql, practiceStaff(orgId), fn);
  }

  // --- the tests ---------------------------------------------------------------------------------------------------------

  /**
   * The tests a learner may start, of the tracks learners see (or the one with this id), in the course's order: none
   * that is retired, nor one that has a problem no longer reserved.
   */
  async tests(orgId: OrgId, id: string | null = null): Promise<readonly StageTest[]> {
    return this.#tests(orgId, `t.published AND c.retired_at IS NULL AND ${WHOLE} AND ($2::text IS NULL OR c.id = $2)`, id);
  }

  /** One test, its track published or not, retired or not: an attempt at it stays readable. */
  async test(orgId: OrgId, id: string): Promise<StageTest | null> {
    return (await this.#tests(orgId, "c.id = $2", id))[0] ?? null;
  }

  async #tests(orgId: OrgId, where: string, id: string | null): Promise<readonly StageTest[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<TestSql>(
          `SELECT ${TEST} FROM prep_checkpoints c JOIN prep_tracks t ON t.org_id = c.org_id AND t.id = c.track_id WHERE c.org_id = $1 AND ${where} ORDER BY t.position, t.slug, c.position, c.id`,
          [orgId, id],
        )
      ).map(toTest),
    );
  }

  /** An attempt's problems as its page lists them, by id: no question, answer or editorial. For the learner whose attempt it is. */
  async problems(orgId: OrgId, ids: readonly string[]): Promise<ReadonlyMap<string, StageTestProblemBrief>> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<{ id: string; slug: string; title: string; difficulty: Difficulty; kind: Question["kind"]; text_language: TextLanguage; hg: string | null; en: string | null }>(
        `SELECT id, slug, title, difficulty, question_kind AS kind, text_language, translations->'hi-Latn'->>'title' AS hg, translations->'en'->>'title' AS en
           FROM practice_problems WHERE org_id = $1 AND id = ANY($2::text[])`,
        [orgId, [...ids]],
      );
      return new Map(
        rows.map((r) => [r.id, { slug: r.slug, title: r.title, difficulty: r.difficulty, kind: r.kind, texts: { textLanguage: r.text_language, titles: { ...(r.hg === null ? {} : { "hi-Latn": r.hg }), ...(r.en === null ? {} : { en: r.en }) } } }]),
      );
    });
  }

  /** The practice problems each of these names as `related`, by id: what a wrong answer sends a learner back to. */
  async related(orgId: OrgId, ids: readonly string[]): Promise<ReadonlyMap<string, readonly string[]>> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<{ id: string; related: unknown }>(`SELECT id, extras->'related' AS related FROM practice_problems WHERE org_id = $1 AND id = ANY($2::text[])`, [orgId, [...ids]]);
      return new Map(rows.map((r) => [r.id, Array.isArray(r.related) ? r.related.filter((s): s is string => typeof s === "string") : []]));
    });
  }

  /** What a manifest's tests need of the site: its tracks by slug, and the problems by slug with whether each is reserved. */
  async siteOf(
    orgId: OrgId,
    tracks: readonly string[],
    problems: readonly string[],
  ): Promise<{ readonly tracks: ReadonlyMap<string, string>; readonly problems: ReadonlyMap<string, { readonly id: string; readonly reserved: boolean }> }> {
    return this.#staff(orgId, async (tx) => {
      const t = await tx.query<{ id: string; slug: string }>(`SELECT id, slug FROM prep_tracks WHERE org_id = $1 AND slug = ANY($2::text[])`, [orgId, [...tracks]]);
      const p = await tx.query<{ id: string; slug: string; reserved: boolean }>(`SELECT id, slug, reserved FROM practice_problems WHERE org_id = $1 AND slug = ANY($2::text[])`, [orgId, [...problems]]);
      return { tracks: new Map(t.map((r) => [r.slug, r.id])), problems: new Map(p.map((r) => [r.slug, { id: r.id, reserved: r.reserved }])) };
    });
  }

  /** The tests of these tracks that are not retired. */
  async places(orgId: OrgId, tracks: readonly string[]): Promise<readonly StageTestPlace[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ id: string; track_id: string; after_module: string; whole: boolean }>(
          `SELECT c.id, c.track_id, c.after_module, ${WHOLE} AS whole FROM prep_checkpoints c WHERE c.org_id = $1 AND c.track_id = ANY($2::text[]) AND c.retired_at IS NULL ORDER BY c.position, c.id`,
          [orgId, [...tracks]],
        )
      ).map((r) => ({ id: r.id, trackId: r.track_id, afterModule: r.after_module, whole: r.whole })),
    );
  }

  /**
   * Writes each test over the one with its id, or as a new one; one that says the same already is left as it is. Those
   * of `retire` are closed: kept, for the attempts at them. `at`: when the upload that says so was made. What a newer
   * one has said of a test stands.
   */
  async saveTests(orgId: OrgId, drafts: readonly StageTestDraft[], { at = new Date(), retire = [] }: { readonly at?: Date; readonly retire?: readonly string[] } = {}): Promise<StageTestsSaved> {
    const ids = [...drafts.map((d) => d.id), ...retire];
    if (ids.length === 0) return { wrote: 0, newer: [], retired: [] };
    return this.#staff(orgId, async (tx) => {
      const newer = (await tx.query<{ id: string }>(`SELECT id FROM prep_checkpoints WHERE org_id = $1 AND id = ANY($2::text[]) AND source_at > $3 ORDER BY id FOR UPDATE`, [orgId, ids, at])).map((r) => r.id);
      const retired = await tx.query<{ id: string }>(
        `UPDATE prep_checkpoints SET retired_at = now(), updated_at = now(), source_at = $3 WHERE org_id = $1 AND id = ANY($2::text[]) AND retired_at IS NULL RETURNING id`,
        [orgId, retire.filter((id) => !newer.includes(id)), at],
      );
      const mine = drafts.filter((d) => !newer.includes(d.id));
      let wrote = 0;
      for (const d of mine) {
        const rows = await tx.query(
          `INSERT INTO prep_checkpoints AS c (org_id, id, track_id, after_module, stage, position, title, text_language, translations, minutes, pass_percent, sets, kind)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11, $12::jsonb, $13)
           ON CONFLICT (org_id, id) DO UPDATE SET track_id = excluded.track_id, after_module = excluded.after_module, stage = excluded.stage, position = excluded.position,
             title = excluded.title, text_language = excluded.text_language, translations = excluded.translations, minutes = excluded.minutes,
             pass_percent = excluded.pass_percent, sets = excluded.sets, kind = excluded.kind, updated_at = now(), retired_at = NULL
           WHERE c.retired_at IS NOT NULL OR (c.track_id, c.after_module, c.stage, c.position, c.title, c.text_language, c.translations, c.minutes, c.pass_percent, c.sets, c.kind)
             IS DISTINCT FROM (excluded.track_id, excluded.after_module, excluded.stage, excluded.position, excluded.title, excluded.text_language, excluded.translations, excluded.minutes, excluded.pass_percent, excluded.sets, excluded.kind)
           RETURNING id`,
          [
            orgId,
            d.id,
            d.trackId,
            d.afterModule,
            d.stage,
            d.position,
            d.title,
            d.textLanguage,
            JSON.stringify(Object.fromEntries(Object.entries(d.titles).map(([lang, title]) => [lang, { title }]))),
            d.minutes,
            d.passPercent,
            JSON.stringify(d.sets),
            d.kind,
          ],
        );
        wrote += rows.length;
      }
      await tx.query(`UPDATE prep_checkpoints SET source_at = $3 WHERE org_id = $1 AND id = ANY($2::text[]) AND source_at <> $3`, [orgId, mine.map((d) => d.id), at]);
      return { wrote, newer, retired: retired.map((r) => r.id).sort() };
    });
  }

  // --- attempts ----------------------------------------------------------------------------------------------------------

  /** Holds the attempt's row, so its score is worked out after every submission stored before, then writes its end. */
  async #end(tx: SqlExecutor, orgId: OrgId, id: string, at: Date | null): Promise<StageTestAttempt | null> {
    await tx.query(`SELECT 1 FROM prep_checkpoint_attempts WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
    const [row] = await tx.query<AttemptSql>(
      `WITH solved AS (SELECT count(DISTINCT problem_id)::int AS n FROM prep_checkpoint_submissions WHERE org_id = $1 AND attempt_id = $2 AND status = 'passed')
       UPDATE prep_checkpoint_attempts a
          SET finished_at = coalesce(a.finished_at, least(a.ends_at, greatest(a.started_at, coalesce($3::timestamptz, a.ends_at)))),
              score = solved.n, passed = solved.n * 100 >= a.pass_percent * a.total
         FROM solved WHERE a.org_id = $1 AND a.id = $2 RETURNING ${ATTEMPT}`,
      [orgId, id, at],
    );
    return row === undefined ? null : toAttempt(row);
  }

  /** Ends the learner's attempt whose clock has run out, if there is one: at its own time, whenever it is looked at. */
  async #overdue(tx: SqlExecutor, orgId: OrgId, learnerId: string, now: Date): Promise<void> {
    const late = await tx.query<{ id: string }>(`SELECT id FROM prep_checkpoint_attempts WHERE org_id = $1 AND learner_id = $2 AND finished_at IS NULL AND ends_at <= $3`, [orgId, learnerId, now]);
    for (const { id } of late) await this.#end(tx, orgId, id, null);
  }

  /** The learner's attempts, newest first: of every test, or the one with this id. One whose clock ran out is ended first. */
  async attempts(orgId: OrgId, learnerId: string, now: Date, id: string | null = null): Promise<readonly StageTestAttempt[]> {
    const read = (tx: SqlExecutor) =>
      tx.query<AttemptSql>(`SELECT ${ATTEMPT} FROM prep_checkpoint_attempts WHERE org_id = $1 AND learner_id = $2 AND ($3::text IS NULL OR id = $3) ORDER BY started_at DESC, id LIMIT 1000`, [orgId, learnerId, id]);
    const rows = await learnScoped(this.#sql, practiceLearner(orgId, learnerId), read);
    if (!rows.some((r) => r.finished_at === null && new Date(r.ends_at) <= now)) return rows.map(toAttempt);
    return this.#staff(orgId, async (tx) => {
      await this.#overdue(tx, orgId, learnerId, now);
      return (await read(tx)).map(toAttempt);
    });
  }

  /** The learner's attempt under way, or null. */
  async running(orgId: OrgId, learnerId: string, now: Date): Promise<StageTestAttempt | null> {
    const [row] = await learnScoped(this.#sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query<AttemptSql>(`SELECT ${ATTEMPT} FROM prep_checkpoint_attempts WHERE org_id = $1 AND learner_id = $2 AND finished_at IS NULL AND ends_at > $3`, [orgId, learnerId, now]),
    );
    return row === undefined ? null : toAttempt(row);
  }

  /**
   * Starts the test's next set, after the one the learner had last, round and round; or answers the attempt they have
   * under way, of this test or another (`fresh` false). Two starts at once wait for each other, so they make one.
   */
  async start(orgId: OrgId, learnerId: string, test: StageTest, at: Date): Promise<{ readonly attempt: StageTestAttempt; readonly fresh: boolean }> {
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`stage-test:${orgId}:${learnerId}`]);
      await this.#overdue(tx, orgId, learnerId, at);
      const [under] = await tx.query<AttemptSql>(`SELECT ${ATTEMPT} FROM prep_checkpoint_attempts WHERE org_id = $1 AND learner_id = $2 AND finished_at IS NULL`, [orgId, learnerId]);
      if (under !== undefined) return { attempt: toAttempt(under), fresh: false };
      const [last] = await tx.query<{ set_index: number }>(
        `SELECT set_index FROM prep_checkpoint_attempts WHERE org_id = $1 AND learner_id = $2 AND checkpoint_id = $3 ORDER BY started_at DESC, id LIMIT 1`,
        [orgId, learnerId, test.id],
      );
      const set = last === undefined ? 0 : (last.set_index + 1) % test.sets.length;
      const problems = test.sets[set]!;
      const [row] = await tx.query<AttemptSql>(
        `INSERT INTO prep_checkpoint_attempts (org_id, id, learner_id, checkpoint_id, set_index, problem_ids, pass_percent, started_at, ends_at, total)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING ${ATTEMPT}`,
        [orgId, this.#newId(), learnerId, test.id, set, [...problems], test.passPercent, at, new Date(at.getTime() + test.minutes * 60_000), problems.length],
      );
      return { attempt: toAttempt(row!), fresh: true };
    });
  }

  /** Ends the learner's own attempt now, or at its own time when that is past; ending it twice changes nothing. Null when it is not theirs. */
  async finish(orgId: OrgId, learnerId: string, id: string, at: Date): Promise<StageTestAttempt | null> {
    return this.#staff(orgId, async (tx) => {
      const [own] = await tx.query(`SELECT 1 FROM prep_checkpoint_attempts WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [orgId, learnerId, id]);
      return own === undefined ? null : this.#end(tx, orgId, id, at);
    });
  }

  // --- submissions -------------------------------------------------------------------------------------------------------

  /**
   * Keeps an answer that came in at `at`, inside the attempt's time (the service has held it to that), before the judge
   * has it: whatever becomes of the judge or of this server, it is there to be judged.
   */
  async receive(orgId: OrgId, learnerId: string, attemptId: string, given: Pick<StageTestSubmission, "problemId" | "language" | "answer">, at: Date): Promise<StageTestSubmission> {
    return this.#staff(orgId, async (tx) => {
      const [row] = await tx.query<SubmissionSql>(
        `INSERT INTO prep_checkpoint_submissions (org_id, id, attempt_id, learner_id, problem_id, language, answer, status, passed, total, created_at)
         SELECT org_id, $4, id, learner_id, $5, $6, $7, '${STAGE_TEST_PENDING}', 0, 0, $8 FROM prep_checkpoint_attempts WHERE org_id = $1 AND learner_id = $2 AND id = $3
         RETURNING ${SUBMISSION}`,
        [orgId, learnerId, attemptId, this.#newId(), given.problemId, given.language, given.answer, at],
      );
      if (row === undefined) throw new Error("No such attempt");
      return toSubmission(row);
    });
  }

  /** The judge's verdict on an answer kept before. The attempt may have ended meanwhile: its result is then worked out again with it. */
  async judged(orgId: OrgId, attemptId: string, id: string, given: Omit<StageTestSubmission, "id" | "problemId" | "createdAt">): Promise<void> {
    await this.#staff(orgId, async (tx) => {
      const [attempt] = await tx.query<{ finished_at: string | Date | null }>(`SELECT finished_at FROM prep_checkpoint_attempts WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, attemptId]);
      // Judged twice (two servers saw it waiting): the first verdict stands.
      await tx.query(
        `UPDATE prep_checkpoint_submissions SET language = $4, answer = $5, status = $6, passed = $7, total = $8, time_ms = $9, memory_kb = $10
          WHERE org_id = $1 AND attempt_id = $2 AND id = $3 AND status = '${STAGE_TEST_PENDING}'`,
        [orgId, attemptId, id, given.language, given.answer, given.status, given.passed, given.total, given.timeMs, given.memoryKb],
      );
      if (attempt !== undefined && attempt.finished_at !== null) await this.#end(tx, orgId, attemptId, null);
    });
  }

  /** Takes back an answer the judge was never to have: in a language the problem does not take, or one of too many. */
  async drop(orgId: OrgId, id: string): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`DELETE FROM prep_checkpoint_submissions WHERE org_id = $1 AND id = $2 AND status = '${STAGE_TEST_PENDING}'`, [orgId, id]));
  }

  /** The learner's answers in an attempt that wait for their verdict, oldest first, with their code. */
  async pending(orgId: OrgId, learnerId: string, attemptId: string): Promise<readonly StageTestSubmission[]> {
    return learnScoped(this.#sql, practiceLearner(orgId, learnerId), async (tx) =>
      (
        await tx.query<SubmissionSql>(`SELECT ${SUBMISSION} FROM prep_checkpoint_submissions WHERE org_id = $1 AND learner_id = $2 AND attempt_id = $3 AND status = '${STAGE_TEST_PENDING}' ORDER BY created_at, id LIMIT 50`, [orgId, learnerId, attemptId])
      ).map(toSubmission),
    );
  }

  /** The learner's submissions of an attempt, newest first: of one problem with their code, or of all without it. */
  async submissions(orgId: OrgId, learnerId: string, attemptId: string, problemId: string | null = null): Promise<readonly StageTestSubmission[]> {
    return learnScoped(this.#sql, practiceLearner(orgId, learnerId), async (tx) =>
      (
        await tx.query<SubmissionSql>(
          `SELECT id, problem_id, language, CASE WHEN $4::text IS NULL THEN '' ELSE answer END AS answer, status, passed, total, time_ms, memory_kb, created_at
             FROM prep_checkpoint_submissions WHERE org_id = $1 AND learner_id = $2 AND attempt_id = $3 AND ($4::text IS NULL OR problem_id = $4)
            ORDER BY created_at DESC, id LIMIT ${problemId === null ? 5000 : 100}`,
          [orgId, learnerId, attemptId, problemId],
        )
      ).map(toSubmission),
    );
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). A reserved problem is not named in it. */
export const LEARN_STAGE_TESTS_DATA: LearnerDataPart = {
  key: "stageTests",
  // Its submissions go with each attempt (ON DELETE CASCADE).
  erase: (tx, orgId, learnerId) => tx.query(`DELETE FROM prep_checkpoint_attempts WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
  read: async (tx, orgId, learnerId) => {
    const attempts = await tx.query<AttemptSql & { title: string }>(
      `SELECT ${ATTEMPT.split(", ").map((c) => `a.${c}`).join(", ")}, c.title FROM prep_checkpoint_attempts a JOIN prep_checkpoints c ON c.org_id = a.org_id AND c.id = a.checkpoint_id
        WHERE a.org_id = $1 AND a.learner_id = $2 ORDER BY a.started_at`,
      [orgId, learnerId],
    );
    if (attempts.length === 0) return null;
    const given = await tx.query<SubmissionSql & { attempt_id: string }>(
      `SELECT attempt_id, id, problem_id, language, ${newestText("answer", "created_at DESC")} AS answer, status, passed, total, time_ms, memory_kb, created_at FROM prep_checkpoint_submissions WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at LIMIT 20000`,
      [orgId, learnerId],
    );
    return attempts.map((a) => ({
      test: a.title,
      startedAt: iso(a.started_at),
      endsAt: iso(a.ends_at),
      finishedAt: isoOrNull(a.finished_at),
      solved: a.score,
      total: a.total,
      passed: a.passed,
      submissions: given.filter((s) => s.attempt_id === a.id).map((s) => ({ problem: a.problem_ids.indexOf(s.problem_id) + 1, language: s.language, answer: s.answer, status: s.status, at: iso(s.created_at) })),
    }));
  },
};
