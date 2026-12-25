import type { Answers, CheatSection, MarkedItem, OrgId, PaperItem, SetKind, SetMark, TextLanguage, TopicText } from "@parikshaa/core";
import { TOOLS_LIMITS } from "@parikshaa/core";
import { markAnswersShown } from "./learn-answers-shown.js";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner, practiceStaff, type PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Aptitude sets and mocks, module and topic quizzes (TP7): its tables (migration 0108). Lane G's own file (docs/learn/launch/tp-all/SEAM.md). Every read and write runs in
 * `learnScoped` (learn-catalog-store.ts): the learner's own scope, or the staff scope for what a site keeps.
 *
 * Lists never read a topic's theory or cheat sheet, nor an attempt's paper: `has_theory` and `cheat_count` are columns.
 * Times are the caller's (the server's clock), never the browser's.
 */

/** What a write found instead of the version it read. */
export class ToolsChanged extends Error {
  constructor(readonly version: number) {
    super("Someone else saved this since you opened it");
    this.name = "ToolsChanged";
  }
}
/** An address, a set's number or a lesson's quiz that another row has. */
export class ToolsTaken extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ToolsTaken";
  }
}
/** Learners have results in it: it can be hidden, not deleted. */
export class ToolsInUse extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ToolsInUse";
  }
}

export interface TopicRow {
  readonly id: string;
  readonly slug: string;
  readonly section: string;
  readonly position: number;
  readonly textLanguage: TextLanguage;
  readonly videoUrl: string;
  readonly published: boolean;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
  /** Its words' languages, with what each has, never the long texts. */
  readonly texts: readonly { readonly lang: TextLanguage; readonly title: string; readonly summary: string; readonly theory: boolean; readonly cheat: number }[];
}
export type TopicTexts = Readonly<Partial<Record<TextLanguage, TopicText>>>;
export interface TopicFull extends TopicRow {
  readonly words: TopicTexts;
}
export interface TopicDraft {
  readonly slug: string;
  readonly section: string;
  readonly textLanguage: TextLanguage;
  readonly videoUrl: string;
  readonly published: boolean;
  readonly words: TopicTexts;
}

export type SetTranslations = Readonly<Partial<Record<TextLanguage, { readonly title?: string | undefined; readonly summary?: string | undefined }>>>;
export interface SetRow {
  readonly id: string;
  readonly kind: SetKind;
  readonly topicId: string | null;
  readonly number: number | null;
  readonly afterLesson: string | null;
  readonly textLanguage: TextLanguage;
  readonly title: string;
  readonly summary: string;
  readonly translations: SetTranslations;
  readonly minutes: number | null;
  readonly passPercent: number | null;
  readonly shuffle: boolean;
  readonly instructions: readonly string[] | null;
  readonly published: boolean;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
  readonly questions: number;
  readonly maxScore: number;
  readonly negative: boolean;
}
export type SetDraft = Pick<SetRow, "kind" | "topicId" | "number" | "afterLesson" | "textLanguage" | "title" | "summary" | "translations" | "minutes" | "passPercent" | "shuffle" | "instructions" | "published"> & { readonly items: readonly PaperItem[] };

export interface AttemptRow {
  readonly id: string;
  readonly setId: string;
  readonly learnerId: string;
  readonly paper: readonly PaperItem[];
  readonly answers: Answers;
  readonly flags: readonly number[];
  readonly startedAt: string;
  readonly endsAt: string | null;
  readonly submittedAt: string | null;
  readonly score: number | null;
  readonly maxScore: number | null;
  readonly marked: readonly MarkedItem[] | null;
}
export interface StandingRow {
  readonly setId: string;
  readonly open: boolean;
  readonly taken: number;
  /** Percent. Null while `held`. */
  readonly best: number | null;
  /** One handed in asks a question of a contest running now: how it went waits until the contest ends. */
  readonly held: boolean;
}

/** A question as the console's builder lists it. */
export interface QuestionPick {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard";
  readonly tags: readonly string[];
  readonly published: boolean;
  readonly kind: string;
}
export interface LessonPick {
  readonly slug: string;
  readonly title: string;
  /** "Track: Module" for each module it ends. */
  readonly modules: readonly string[];
}

const iso = (v: string | Date) => new Date(v).toISOString();
const isoOrNull = (v: string | Date | null) => (v === null ? null : iso(v));
const json = <T>(v: unknown): T => (typeof v === "string" ? JSON.parse(v) : v) as T;
const num = (v: string | number | null) => (v === null ? null : Number(v));

interface TopicSql {
  id: string; slug: string; section: string; position: number; text_language: TextLanguage; video_url: string; published: boolean; version: number; updated_by: string; updated_at: string | Date;
  texts: unknown;
}
const TOPIC = `SELECT t.id, t.slug, t.section, t.position, t.text_language, t.video_url, t.published, t.version, t.updated_by, t.updated_at,
    (SELECT coalesce(jsonb_agg(jsonb_build_object('lang', x.lang, 'title', x.title, 'summary', x.summary, 'theory', x.has_theory, 'cheat', x.cheat_count) ORDER BY x.lang), '[]')
       FROM learn_apt_texts x WHERE x.org_id = t.org_id AND x.topic_id = t.id) AS texts
  FROM learn_apt_topics t`;
const toTopic = (r: TopicSql): TopicRow => ({
  id: r.id, slug: r.slug, section: r.section, position: r.position, textLanguage: r.text_language, videoUrl: r.video_url, published: r.published, version: r.version,
  updatedBy: r.updated_by, updatedAt: iso(r.updated_at), texts: json(r.texts),
});

interface SetSql {
  id: string; kind: SetKind; topic_id: string | null; number: number | null; after_lesson: string | null; text_language: TextLanguage; title: string; summary: string; translations: unknown;
  minutes: number | null; pass_percent: number | null; shuffle: boolean; instructions: unknown; published: boolean; version: number; updated_by: string; updated_at: string | Date;
  questions: number | string; max_score: number | string; negative: boolean;
}
const SET = `SELECT s.id, s.kind, s.topic_id, s.number, s.after_lesson, s.text_language, s.title, s.summary, s.translations, s.minutes, s.pass_percent, s.shuffle, s.instructions,
    s.published, s.version, s.updated_by, s.updated_at, i.questions, i.max_score, i.negative
  FROM learn_sets s CROSS JOIN LATERAL (
    SELECT count(*) AS questions, coalesce(sum(x.marks), 0) AS max_score, coalesce(bool_or(x.negative > 0), false) AS negative
      FROM learn_set_items x WHERE x.org_id = s.org_id AND x.set_id = s.id) i`;
const SET_ORDER = `ORDER BY s.topic_id NULLS LAST, (s.kind = 'mock'), s.number, s.after_lesson, s.kind`;
const toSet = (r: SetSql): SetRow => ({
  id: r.id, kind: r.kind, topicId: r.topic_id, number: r.number, afterLesson: r.after_lesson, textLanguage: r.text_language, title: r.title, summary: r.summary, translations: json(r.translations),
  minutes: r.minutes, passPercent: r.pass_percent, shuffle: r.shuffle, instructions: r.instructions === null ? null : json(r.instructions), published: r.published, version: r.version,
  updatedBy: r.updated_by, updatedAt: iso(r.updated_at), questions: Number(r.questions), maxScore: Number(r.max_score), negative: r.negative,
});

interface AttemptSql {
  id: string; set_id: string; learner_id: string; paper: unknown; answers: unknown; flags: unknown; started_at: string | Date; ends_at: string | Date | null; submitted_at: string | Date | null;
  score: string | number | null; max_score: string | number | null; marked: unknown;
}
const ATTEMPT = `id, set_id, learner_id, paper, answers, flags, started_at, ends_at, submitted_at, score, max_score, marked`;
const toAttempt = (r: AttemptSql): AttemptRow => ({
  id: r.id, setId: r.set_id, learnerId: r.learner_id, paper: json(r.paper), answers: json(r.answers), flags: json(r.flags), startedAt: iso(r.started_at), endsAt: isoOrNull(r.ends_at),
  submittedAt: isoOrNull(r.submitted_at), score: num(r.score), maxScore: num(r.max_score), marked: r.marked === null ? null : json(r.marked),
});

/** An attempt's paper asks one of the questions in `$3`. */
const ASKS = `EXISTS (SELECT 1 FROM jsonb_array_elements(paper) p WHERE p->>'problemId' = ANY($3::text[]))`;

const codeOf = (error: unknown): string | undefined => (error as { code?: string }).code;
/** Postgres' own refusals in our words: a unique address or number, a row that something still names. */
async function named<T>(run: () => Promise<T>, taken: string, inUse = "Learners have results in it: hide it instead"): Promise<T> {
  try {
    return await run();
  } catch (error) {
    if (codeOf(error) === "23505") throw new ToolsTaken(taken);
    if (codeOf(error) === "23503") throw new ToolsInUse(inUse);
    throw error;
  }
}

export class LearnAptitudeStore {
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

  /* ---- settings ---- */

  async settings(orgId: OrgId): Promise<{ readonly config: unknown; readonly version: number; readonly updatedBy: string; readonly updatedAt: string } | null> {
    // The staff scope, so an import may read them inside its own transaction; every site's visitors read these anyway.
    const [row] = await this.#staff(orgId, (tx) =>
      tx.query<{ config: unknown; version: number; updated_by: string; updated_at: string | Date }>(`SELECT config, version, updated_by, updated_at FROM learn_tool_settings WHERE org_id = $1`, [orgId]),
    );
    return row === undefined ? null : { config: json(row.config), version: row.version, updatedBy: row.updated_by, updatedAt: iso(row.updated_at) };
  }

  /** `expected`: the version read, 0 for none yet. */
  async saveSettings(orgId: OrgId, config: unknown, expected: number, by: string): Promise<number> {
    return this.#staff(orgId, async (tx) => {
      const [saved] = await tx.query<{ version: number }>(
        expected === 0
          ? `INSERT INTO learn_tool_settings (org_id, config, updated_by) VALUES ($1, $2::jsonb, $3) ON CONFLICT (org_id) DO NOTHING RETURNING version`
          : `UPDATE learn_tool_settings SET config = $2::jsonb, updated_by = $3, version = version + 1, updated_at = now() WHERE org_id = $1 AND version = $4 RETURNING version`,
        [orgId, JSON.stringify(config), by, ...(expected === 0 ? [] : [expected])],
      );
      if (saved !== undefined) return saved.version;
      const [now] = await tx.query<{ version: number }>(`SELECT version FROM learn_tool_settings WHERE org_id = $1`, [orgId]);
      throw new ToolsChanged(now?.version ?? 0);
    });
  }

  /* ---- topics ---- */

  /** In order; a learner's scope: the published ones. */
  async topics(scope: PracticeScope): Promise<readonly TopicRow[]> {
    return learnScoped(this.sql, scope, async (tx) => (await tx.query<TopicSql>(`${TOPIC} WHERE t.org_id = $1 ORDER BY t.position, t.created_at, t.id`, [scope.orgId])).map(toTopic));
  }

  async topic(scope: PracticeScope, by: { readonly id: string } | { readonly slug: string }, langs?: readonly TextLanguage[]): Promise<TopicFull | null> {
    return learnScoped(this.sql, scope, (tx) => this.#topic(tx, scope.orgId, by, langs));
  }

  async #topic(tx: SqlExecutor, orgId: OrgId, by: { readonly id: string } | { readonly slug: string }, langs?: readonly TextLanguage[]): Promise<TopicFull | null> {
    const [row] = await tx.query<TopicSql>(`${TOPIC} WHERE t.org_id = $1 AND ${"id" in by ? "t.id" : "t.slug"} = $2`, [orgId, "id" in by ? by.id : by.slug]);
    if (row === undefined) return null;
    const topic = toTopic(row);
    // Only the language served when the caller names what it wants: the other's theory is not read.
    const want = langs === undefined ? topic.texts.map((t) => t.lang) : [langs.find((l) => topic.texts.some((t) => t.lang === l)) ?? topic.textLanguage];
    const texts = await tx.query<{ lang: TextLanguage; title: string; summary: string; theory: string; cheat: unknown }>(
      `SELECT lang, title, summary, theory, cheat FROM learn_apt_texts WHERE org_id = $1 AND topic_id = $2 AND lang = ANY($3::text[])`,
      [orgId, topic.id, want],
    );
    return { ...topic, words: Object.fromEntries(texts.map((t) => [t.lang, { title: t.title, summary: t.summary, theory: t.theory, cheat: json<CheatSection[]>(t.cheat) }])) };
  }

  /** Make a topic (`id` null) or save one at the version it was read; `guard` sees it as it was, in the same transaction. */
  async saveTopic(orgId: OrgId, id: string | null, draft: TopicDraft, expected: number, by: string, guard: (was: TopicRow | null) => void = () => undefined): Promise<TopicFull> {
    const topicId = id ?? this.#newId();
    return named(
      () =>
        this.#staff(orgId, async (tx) => {
          if (id === null) {
            guard(null);
            const [count] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM learn_apt_topics WHERE org_id = $1`, [orgId]);
            if (Number(count!.n) >= TOOLS_LIMITS.topics) throw new ToolsTaken(`A site has at most ${TOOLS_LIMITS.topics} topics`);
            await tx.query(
              `INSERT INTO learn_apt_topics (org_id, id, slug, section, position, text_language, video_url, published, updated_by)
               VALUES ($1, $2, $3, $4, (SELECT coalesce(max(position), -1) + 1 FROM learn_apt_topics WHERE org_id = $1), $5, $6, $7, $8)`,
              [orgId, topicId, draft.slug, draft.section, draft.textLanguage, draft.videoUrl, draft.published, by],
            );
          } else {
            await tx.query(`SELECT 1 FROM learn_apt_topics WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
            const was = await this.#topic(tx, orgId, { id }, []);
            if (was === null) throw new ToolsChanged(0);
            if (was.version !== expected) throw new ToolsChanged(was.version);
            guard(was);
            await tx.query(
              `UPDATE learn_apt_topics SET slug = $3, section = $4, text_language = $5, video_url = $6, published = $7, updated_by = $8, version = version + 1, updated_at = now() WHERE org_id = $1 AND id = $2`,
              [orgId, id, draft.slug, draft.section, draft.textLanguage, draft.videoUrl, draft.published, by],
            );
            await tx.query(`DELETE FROM learn_apt_texts WHERE org_id = $1 AND topic_id = $2`, [orgId, id]);
          }
          for (const [lang, text] of Object.entries(draft.words)) {
            await tx.query(`INSERT INTO learn_apt_texts (org_id, topic_id, lang, title, summary, theory, cheat) VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb)`, [
              orgId, topicId, lang, text.title, text.summary, text.theory, JSON.stringify(text.cheat),
            ]);
          }
          return (await this.#topic(tx, orgId, { id: topicId }))!;
        }),
      "Another topic has that address",
    );
  }

  /** Every topic in a new order. False when `ids` are not exactly the topics there are now. */
  async orderTopics(orgId: OrgId, ids: readonly string[], by: string): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const have = await tx.query<{ id: string }>(`SELECT id FROM learn_apt_topics WHERE org_id = $1 ORDER BY id FOR UPDATE`, [orgId]);
      if (have.length !== ids.length || new Set(ids).size !== ids.length || have.some((h) => !ids.includes(h.id))) return false;
      await tx.query(
        `UPDATE learn_apt_topics t SET position = o.n - 1, updated_by = $3 FROM unnest($2::text[]) WITH ORDINALITY AS o(id, n) WHERE t.org_id = $1 AND t.id = o.id AND t.position <> o.n - 1`,
        [orgId, [...ids], by],
      );
      return true;
    });
  }

  /** Deleted with its texts; refused while it has sets. */
  async removeTopic(orgId: OrgId, id: string): Promise<boolean> {
    return named(
      () => this.#staff(orgId, async (tx) => (await tx.query(`DELETE FROM learn_apt_topics WHERE org_id = $1 AND id = $2 RETURNING id`, [orgId, id])).length > 0),
      "",
      "Delete its sets and mocks first, or hide the topic",
    );
  }

  /* ---- sets ---- */

  async sets(scope: PracticeScope, only: { readonly topicId?: string; readonly afterLesson?: string; readonly topicSets?: boolean } = {}): Promise<readonly SetRow[]> {
    const where = ["s.org_id = $1"];
    const params: unknown[] = [scope.orgId];
    if (only.topicId !== undefined) where.push(`s.topic_id = $${params.push(only.topicId)}`);
    if (only.afterLesson !== undefined) where.push(`s.after_lesson = $${params.push(only.afterLesson)}`);
    if (only.topicSets === true) where.push("s.topic_id IS NOT NULL");
    return learnScoped(this.sql, scope, async (tx) => (await tx.query<SetSql>(`${SET} WHERE ${where.join(" AND ")} ${SET_ORDER}`, params)).map(toSet));
  }

  async set(scope: PracticeScope, id: string): Promise<{ readonly set: SetRow; readonly items: readonly PaperItem[] } | null> {
    return learnScoped(this.sql, scope, (tx) => this.#set(tx, scope.orgId, id));
  }

  async #set(tx: SqlExecutor, orgId: OrgId, id: string) {
    const [row] = await tx.query<SetSql>(`${SET} WHERE s.org_id = $1 AND s.id = $2`, [orgId, id]);
    if (row === undefined) return null;
    const items = await tx.query<{ problem_id: string; marks: number; negative: string | number }>(`SELECT problem_id, marks, negative FROM learn_set_items WHERE org_id = $1 AND set_id = $2 ORDER BY position`, [orgId, id]);
    return { set: toSet(row), items: items.map((i) => ({ problemId: i.problem_id, marks: i.marks, negative: Number(i.negative) })) };
  }

  /** Make a set (`id` null) or save one at the version it was read, its questions with it. Attempts keep the paper they were dealt. */
  async saveSet(orgId: OrgId, id: string | null, draft: SetDraft, expected: number, by: string, guard: (was: SetRow | null) => void = () => undefined) {
    const setId = id ?? this.#newId();
    const values = [
      orgId, setId, draft.kind, draft.topicId, draft.number, draft.afterLesson, draft.textLanguage, draft.title, draft.summary, JSON.stringify(draft.translations), draft.minutes, draft.passPercent,
      draft.shuffle, draft.instructions === null ? null : JSON.stringify(draft.instructions), draft.published, by,
    ];
    return named(
      () =>
        this.#staff(orgId, async (tx) => {
          if (id === null) {
            guard(null);
            await tx.query(
              `INSERT INTO learn_sets (org_id, id, kind, topic_id, number, after_lesson, text_language, title, summary, translations, minutes, pass_percent, shuffle, instructions, published, updated_by)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11, $12, $13, $14::jsonb, $15, $16)`,
              values,
            );
          } else {
            await tx.query(`SELECT 1 FROM learn_sets WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
            const was = await this.#set(tx, orgId, id);
            if (was === null) throw new ToolsChanged(0);
            if (was.set.version !== expected) throw new ToolsChanged(was.set.version);
            guard(was.set);
            await tx.query(
              `UPDATE learn_sets SET kind = $3, topic_id = $4, number = $5, after_lesson = $6, text_language = $7, title = $8, summary = $9, translations = $10::jsonb, minutes = $11, pass_percent = $12,
                 shuffle = $13, instructions = $14::jsonb, published = $15, updated_by = $16, version = version + 1, updated_at = now() WHERE org_id = $1 AND id = $2`,
              values,
            );
            await tx.query(`DELETE FROM learn_set_items WHERE org_id = $1 AND set_id = $2`, [orgId, id]);
          }
          await tx.query(
            `INSERT INTO learn_set_items (org_id, set_id, position, problem_id, marks, negative)
             SELECT $1, $2, x.n - 1, x.p, x.m, x.g FROM unnest($3::text[], $4::int[], $5::numeric[]) WITH ORDINALITY AS x(p, m, g, n)`,
            [orgId, setId, draft.items.map((i) => i.problemId), draft.items.map((i) => i.marks), draft.items.map((i) => i.negative)],
          );
          return (await this.#set(tx, orgId, setId))!;
        }),
      draft.topicId === null ? "That lesson already has a quiz of this kind" : "That topic already has a set of this kind with this number",
      "One of its questions, or its topic, is not on the site any more",
    );
  }

  async removeSet(orgId: OrgId, id: string): Promise<boolean> {
    return named(() => this.#staff(orgId, async (tx) => (await tx.query(`DELETE FROM learn_sets WHERE org_id = $1 AND id = $2 RETURNING id`, [orgId, id])).length > 0), "");
  }

  /** The published questions tagged for these sections (a question's first tag), counted by topic (its second). */
  async taggedTopics(orgId: OrgId, sections: readonly string[]): Promise<readonly { readonly section: string; readonly topic: string; readonly questions: number }[]> {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, null), (tx) =>
      tx.query<{ section: string; topic: string; n: string }>(
        `SELECT tags[1] AS section, tags[2] AS topic, count(*) AS n FROM practice_problems
          WHERE org_id = $1 AND published AND tags[1] = ANY($2::text[]) AND tags[2] IS NOT NULL GROUP BY 1, 2 ORDER BY 1, 2`,
        [orgId, [...sections]],
      ),
    );
    return rows.map((r) => ({ section: r.section, topic: r.topic, questions: Number(r.n) }));
  }

  /* ---- what the console's builders pick from ---- */

  /** Choice and number questions, but a stage test's (`reserved`), by title, address or tag (`ids`: these), at most 50. Their kind is a column of its own (0107), so no question is opened. */
  async questions(orgId: OrgId, by: { readonly q: string } | { readonly ids: readonly string[] } | { readonly slugs: readonly string[] }): Promise<readonly QuestionPick[]> {
    const like = `%${("q" in by ? by.q : "").replace(/[\\%_]/g, "\\$&")}%`;
    const [where, param, many] =
      "ids" in by ? ["id = ANY($2::text[])", [...by.ids], true] as const
      : "slugs" in by ? ["slug = ANY($2::text[])", [...by.slugs], true] as const
      : ["(title ILIKE $2 OR slug ILIKE $2 OR EXISTS (SELECT 1 FROM unnest(tags) t WHERE t ILIKE $2))", like, false] as const;
    return this.#staff(orgId, (tx) =>
      tx.query<QuestionPick>(
        `SELECT id, slug, title, difficulty, tags, published, question_kind AS kind FROM practice_problems
          WHERE org_id = $1 AND NOT reserved AND ${where} ${many ? "" : "AND question_kind IN ('mcq', 'numeric')"} ORDER BY position, id ${many ? "" : "LIMIT 50"}`,
        [orgId, param],
      ),
    );
  }

  /** Lessons a quiz may follow: by title or address, at most 50; `module`: the last lesson of which modules. */
  async lessons(orgId: OrgId, q: string): Promise<readonly LessonPick[]> {
    const like = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ slug: string; title: string; modules: unknown }>(
          `WITH ends AS (
             SELECT DISTINCT ON (i.module_id) i.lesson_id, m.title AS module, t.title AS track FROM prep_items i
               JOIN prep_modules m ON m.org_id = i.org_id AND m.id = i.module_id JOIN prep_tracks t ON t.org_id = m.org_id AND t.id = m.track_id
              WHERE i.org_id = $1 AND i.lesson_id IS NOT NULL ORDER BY i.module_id, i.position DESC)
           SELECT l.slug, l.title, coalesce((SELECT jsonb_agg(e.track || ': ' || e.module ORDER BY e.track, e.module) FROM ends e WHERE e.lesson_id = l.id), '[]') AS modules
             FROM prep_lessons l
            WHERE l.org_id = $1 AND (l.title ILIKE $2 OR l.slug ILIKE $2 OR EXISTS (SELECT 1 FROM ends e WHERE e.lesson_id = l.id AND e.module ILIKE $2))
            ORDER BY l.title, l.id LIMIT 50`,
          [orgId, like],
        )
      ).map((r) => ({ slug: r.slug, title: r.title, modules: json<string[]>(r.modules) })),
    );
  }

  /** Of these addresses, the ones that are lessons (a title each). */
  async lessonTitles(orgId: OrgId, slugs: readonly string[]): Promise<ReadonlyMap<string, string>> {
    if (slugs.length === 0) return new Map();
    const rows = await this.#staff(orgId, (tx) => tx.query<{ slug: string; title: string }>(`SELECT slug, title FROM prep_lessons WHERE org_id = $1 AND slug = ANY($2::text[])`, [orgId, [...slugs]]));
    return new Map(rows.map((r) => [r.slug, r.title]));
  }

  /* ---- attempts, in the learner's own scope ---- */

  /** Where a learner stands with each of these sets (every set when left out). `live`: the questions of contests running now. */
  async standings(orgId: OrgId, learnerId: string, setIds?: readonly string[], live: ReadonlySet<string> = new Set()): Promise<ReadonlyMap<string, StandingRow>> {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query<{ set_id: string; open: boolean; taken: string; best: string | null; held: boolean }>(
        `SELECT set_id, bool_or(submitted_at IS NULL) AS open, count(submitted_at) AS taken, floor(max(100 * score / nullif(max_score, 0))) AS best, bool_or(submitted_at IS NOT NULL AND ${ASKS}) AS held
           FROM learn_set_attempts WHERE org_id = $1 AND learner_id = $2 ${setIds === undefined ? "" : "AND set_id = ANY($4::text[])"} GROUP BY set_id`,
        [orgId, learnerId, [...live], ...(setIds === undefined ? [] : [[...setIds]])],
      ),
    );
    return new Map(rows.map((r) => [r.set_id, { setId: r.set_id, open: r.open, taken: Number(r.taken), best: r.held ? null : num(r.best), held: r.held }]));
  }

  /** The last ones handed in; a score is null while a question of its paper is in `live`. */
  async attempts(orgId: OrgId, learnerId: string, setId: string, live: ReadonlySet<string> = new Set(), limit = 10) {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query<{ id: string; score: string | null; max_score: string; submitted_at: string | Date }>(
        `SELECT id, CASE WHEN ${ASKS} THEN NULL ELSE score END AS score, max_score, submitted_at
           FROM learn_set_attempts WHERE org_id = $1 AND learner_id = $2 AND set_id = $4 AND submitted_at IS NOT NULL ORDER BY learn_set_attempts.submitted_at DESC, id LIMIT $5`,
        [orgId, learnerId, [...live], setId, limit],
      ),
    );
    return rows.map((r) => ({ id: r.id, score: num(r.score), maxScore: Number(r.max_score), submittedAt: iso(r.submitted_at) }));
  }

  async attempt(orgId: OrgId, learnerId: string, id: string): Promise<AttemptRow | null> {
    const [row] = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) => tx.query<AttemptSql>(`SELECT ${ATTEMPT} FROM learn_set_attempts WHERE org_id = $1 AND learner_id = $2 AND id = $3`, [orgId, learnerId, id]));
    return row === undefined ? null : toAttempt(row);
  }

  async openAttempt(orgId: OrgId, learnerId: string, setId: string): Promise<AttemptRow | null> {
    const [row] = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query<AttemptSql>(`SELECT ${ATTEMPT} FROM learn_set_attempts WHERE org_id = $1 AND learner_id = $2 AND set_id = $3 AND submitted_at IS NULL`, [orgId, learnerId, setId]),
    );
    return row === undefined ? null : toAttempt(row);
  }

  /** The learner's papers still open though their time ended before `at` (closed pages): to be handed in as they stood. */
  async overdue(orgId: OrgId, learnerId: string, at: Date): Promise<readonly AttemptRow[]> {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query<AttemptSql>(`SELECT ${ATTEMPT} FROM learn_set_attempts WHERE org_id = $1 AND learner_id = $2 AND submitted_at IS NULL AND ends_at < $3 ORDER BY ends_at LIMIT 20`, [orgId, learnerId, at]),
    );
    return rows.map(toAttempt);
  }

  /** The problems on the learner's timed papers still running at `at`, or null when none runs. */
  async runningPaper(orgId: OrgId, learnerId: string, at: Date): Promise<ReadonlySet<string> | null> {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query<AttemptSql>(`SELECT ${ATTEMPT} FROM learn_set_attempts WHERE org_id = $1 AND learner_id = $2 AND submitted_at IS NULL AND ends_at > $3`, [orgId, learnerId, at]),
    );
    return rows.length === 0 ? null : new Set(rows.flatMap((r) => toAttempt(r).paper.map((p) => p.problemId)));
  }

  /** Start one, or the open one there is: starts at the same moment share it. */
  async start(orgId: OrgId, learnerId: string, setId: string, make: (id: string) => readonly PaperItem[], at: Date, endsAt: Date | null): Promise<AttemptRow> {
    const id = this.#newId();
    await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query(
        `INSERT INTO learn_set_attempts (org_id, id, set_id, learner_id, paper, started_at, ends_at) VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7)
         ON CONFLICT (org_id, set_id, learner_id) WHERE submitted_at IS NULL DO NOTHING`,
        [orgId, id, setId, learnerId, JSON.stringify(make(id)), at, endsAt],
      ),
    );
    // Handed in from another tab between the two: the one just made, or none, is read by its id.
    const open = (await this.openAttempt(orgId, learnerId, setId)) ?? (await this.attempt(orgId, learnerId, id));
    if (open === null) throw new ToolsChanged(0);
    return open;
  }

  /** Keep answers of an open attempt still in time (`at` not after its end and `graceMs`). False: it is over. */
  async saveAnswers(orgId: OrgId, learnerId: string, id: string, answers: Answers, flags: readonly number[] | null, at: Date, graceMs: number): Promise<boolean> {
    const rows = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) =>
      tx.query(
        `UPDATE learn_set_attempts SET answers = answers || $4::jsonb, flags = coalesce($5::jsonb, flags)
          WHERE org_id = $1 AND learner_id = $2 AND id = $3 AND submitted_at IS NULL AND (ends_at IS NULL OR $6::timestamptz <= ends_at + $7 * interval '1 millisecond') RETURNING id`,
        [orgId, learnerId, id, JSON.stringify(answers), flags === null ? null : JSON.stringify(flags), at, graceMs],
      ),
    );
    return rows.length > 0;
  }

  /**
   * Hand in, once: marked from the answers the row holds under its lock. Handed in already: as it was marked then.
   * `last`: answers that came with it, kept if still in time; under the same lock, so a slower save cannot come between.
   */
  async submit(orgId: OrgId, learnerId: string, id: string, mark: (answers: Answers) => SetMark, at: Date, last: { readonly answers: Answers; readonly graceMs: number } = { answers: {}, graceMs: 0 }): Promise<AttemptRow | null> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) => {
      const [row] = await tx.query<AttemptSql>(`SELECT ${ATTEMPT} FROM learn_set_attempts WHERE org_id = $1 AND learner_id = $2 AND id = $3 FOR UPDATE`, [orgId, learnerId, id]);
      if (row === undefined) return null;
      const was = toAttempt(row);
      if (was.submittedAt !== null) return was;
      const inTime = was.endsAt === null || at.getTime() <= Date.parse(was.endsAt) + last.graceMs;
      const answers = inTime ? { ...was.answers, ...last.answers } : was.answers;
      const result = mark(answers);
      const [saved] = await tx.query<AttemptSql>(
        `UPDATE learn_set_attempts SET submitted_at = least($4::timestamptz, coalesce(ends_at, $4::timestamptz)), score = $5, max_score = $6, marked = $7::jsonb, answers = $8::jsonb
          WHERE org_id = $1 AND learner_id = $2 AND id = $3 RETURNING ${ATTEMPT}`,
        [orgId, learnerId, id, at, result.score, result.maxScore, JSON.stringify(result.items), JSON.stringify(answers)],
      );
      // From here its page shows each question's answer: practising one of them pays no coins (0115).
      await markAnswersShown(tx, orgId, learnerId, was.paper.map((p) => p.problemId), at);
      return toAttempt(saved!);
    });
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_APTITUDE_DATA: LearnerDataPart = {
  key: "aptitude",
  erase: (tx, orgId, learnerId) => tx.query(`DELETE FROM learn_set_attempts WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
  read: async (tx, orgId, learnerId) => {
    // A score waits while a contest of either kind with one of the paper's questions runs, as on the page (api practice.ts lockedProblems).
    const rows = await tx.query<{ title: string; kind: string; started_at: string | Date; submitted_at: string | Date | null; answers: unknown; score: string | null; max_score: string | null }>(
      `SELECT s.title, s.kind, a.started_at, a.submitted_at, a.answers, a.max_score,
              CASE WHEN EXISTS (SELECT 1 FROM jsonb_array_elements(a.paper) q WHERE q->>'problemId' IN (
                     SELECT p.source_problem_id FROM exam_contest_problems p JOIN exam_contests c ON c.org_id = p.org_id AND c.id = p.contest_id WHERE p.org_id = a.org_id AND c.state = 'live'
                     UNION SELECT m.problem_id FROM learn_contest_mcq_sources m JOIN exam_contests c ON c.org_id = m.org_id AND c.id = m.contest_id WHERE m.org_id = a.org_id AND c.state = 'live'
                     UNION SELECT unnest(w.problem_ids) FROM contests w WHERE w.org_id = a.org_id AND now() BETWEEN w.starts_at AND w.ends_at)) THEN NULL ELSE a.score END AS score
         FROM learn_set_attempts a JOIN learn_sets s ON s.org_id = a.org_id AND s.id = a.set_id
        WHERE a.org_id = $1 AND a.learner_id = $2 ORDER BY a.started_at, a.id`,
      [orgId, learnerId],
    );
    if (rows.length === 0) return null;
    return { attempts: rows.map((r) => ({ set: r.title, kind: r.kind, startedAt: iso(r.started_at), submittedAt: isoOrNull(r.submitted_at), answers: json(r.answers), score: num(r.score), maxScore: num(r.max_score) })) };
  },
};
