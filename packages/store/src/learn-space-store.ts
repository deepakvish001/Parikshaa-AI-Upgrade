import { createHash } from "node:crypto";
import type { ActivityDay, CompanyWindow, OrgId } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { threadsWithNews } from "./learn-notice-store.js";
import type { PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * My Space, profile, companies and experiences (TP4): its tables (migration 0110). Lane D's own file (docs/learn/launch/tp-all/SEAM.md). Every read and write runs in
 * `learnScoped` (learn-catalog-store.ts): the learner's own scope, or the staff scope for what a site keeps.
 */

type LearnerScope = PracticeScope & { readonly actor: "learner"; readonly learnerId: string };
const learnerScope = (orgId: OrgId, learnerId: string): LearnerScope => ({ orgId, actor: "learner", learnerId });
const visitor = (orgId: OrgId): PracticeScope => ({ orgId, actor: "learner", learnerId: null });
const staff = (orgId: OrgId): PracticeScope => ({ orgId, actor: "staff" });

const iso = (value: string | Date): string => new Date(value).toISOString();
const isoOrNull = (value: string | Date | null): string | null => (value === null ? null : iso(value));
const json = (value: unknown): unknown => (typeof value === "string" ? (JSON.parse(value) as unknown) : value);

/** A save that named a version the stored settings no longer have. */
export class SpaceSettingsChanged extends Error {
  constructor(readonly current: number) {
    super("These settings were changed by someone else; reload them and save again");
    this.name = "SpaceSettingsChanged";
  }
}
/** The learner has a list by that name. */
export class ListNameTaken extends Error {
  constructor() {
    super("You have a list by this name");
    this.name = "ListNameTaken";
  }
}

export interface StoredSpaceSettings {
  readonly config: unknown;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}
export interface StoredRecipe {
  readonly id: string;
  readonly title: string;
  readonly what: string;
  readonly rule: unknown;
  readonly shown: boolean;
}
export interface StoredList {
  readonly name: string;
  readonly note: string;
  /** Null for an ordinary list. */
  readonly rule: unknown;
  readonly updatedAt: string;
}
export interface ListedProblem {
  readonly list: string;
  readonly problemId: string;
  readonly addedAt: string;
}
export interface ProblemStanding {
  readonly problemId: string;
  readonly solved: boolean;
  /** Answered in a language: a code problem. */
  readonly code: boolean;
  readonly solvedAt: string | null;
  readonly lastAt: string;
}
export interface StoredProfile {
  readonly learnerId: string;
  readonly body: unknown;
  readonly public: boolean;
  readonly adultDeclared: boolean;
  readonly noticeVersion: number;
  readonly openedAt: string | null;
  readonly views: number;
  readonly hiddenAt: string | null;
  readonly hiddenBy: string | null;
  readonly hiddenReason: string;
}
export interface OpenProfileRow {
  readonly learnerId: string;
  readonly username: string;
  readonly name: string;
  readonly openedAt: string | null;
  readonly views: number;
  readonly hiddenAt: string | null;
  readonly hiddenReason: string;
}
export interface CompanyRow {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly about: string;
  readonly region: "global" | "india";
  readonly logoAt: string | null;
  readonly experiences: number;
  readonly target: boolean;
}
export interface ReportRow {
  readonly companyId: string;
  readonly problemId: string;
  /** How often in 30, 60 and 90 days, and in all. */
  readonly d30: number;
  readonly d60: number;
  readonly d90: number;
  readonly all: number;
  readonly last: string;
}
/** How often a problem was reported asked in a window. */
export const askedIn = (r: ReportRow, w: CompanyWindow): number => (w === "30" ? r.d30 : w === "60" ? r.d60 : w === "90" ? r.d90 : r.all);

export interface ExperienceFilter {
  readonly company?: string | undefined;
  readonly verdict?: "offer" | "reject" | "waiting" | undefined;
  readonly round?: string | undefined;
  readonly q?: string | undefined;
  readonly sort: "recent" | "helpful";
  readonly limit: number;
  readonly offset: number;
}
export interface ExperienceCard {
  readonly id: string;
  readonly company: { readonly slug: string; readonly name: string };
  readonly role: string;
  readonly interviewed: string;
  readonly verdict: "offer" | "reject" | "waiting";
  readonly rounds: readonly string[];
  readonly excerpt: string;
  readonly author: string;
  readonly votes: number;
  readonly mine: boolean;
  readonly at: string;
}
export interface ExperienceFull extends ExperienceCard {
  readonly parts: readonly { readonly kind: string; readonly asked: string; readonly problemSlugs: readonly string[] }[];
  readonly tips: string;
  readonly status: "pending" | "published" | "rejected" | "held";
  readonly voted: boolean;
  readonly flagged: boolean;
}

export type PostKind = "experience" | "solution" | "comment" | "story";
export interface PostRow {
  readonly kind: PostKind;
  readonly id: string;
  readonly title: string;
  readonly text: string;
  /** published, pending, rejected, held or hidden. */
  readonly status: string;
  readonly at: string;
  /** The problem it is on (a comment, a solution), else null. */
  readonly problem: string | null;
  /** The lesson a comment is on, when it is not on a problem. */
  readonly lesson: string | null;
  /** Shown without the learner's name. */
  readonly anonymous: boolean;
  /** A comment whose thread has replies by others not read yet. */
  readonly news: boolean;
}

interface ExperienceRow {
  id: string;
  learner_id: string;
  slug: string;
  name: string;
  role: string;
  interviewed: string;
  verdict: ExperienceCard["verdict"];
  round_kinds: unknown;
  excerpt: string | null;
  author_name: string;
  votes: string | number;
  at: string | Date;
}
/** The name a write-up shows: none of a learner who told a contest, before or since, that they are under 18. */
const SHOWN_NAME = "CASE WHEN EXISTS (SELECT 1 FROM contest_registrations g WHERE g.org_id = e.org_id AND g.learner_id = e.learner_id AND NOT g.adult_declared) THEN 'Anonymous' ELSE e.author_name END";
const EXPERIENCE_CARD = `e.id, e.learner_id, c.slug, c.name, e.role, e.interviewed, e.verdict, e.round_kinds, e.excerpt, ${SHOWN_NAME} AS author_name, coalesce(e.published_at, e.created_at) AS at,
  (SELECT count(*) FROM prep_experience_votes v WHERE v.org_id = e.org_id AND v.experience_id = e.id) AS votes`;
const toCard = (r: ExperienceRow, learnerId: string | null): ExperienceCard => ({
  id: r.id,
  company: { slug: r.slug, name: r.name },
  role: r.role,
  interviewed: r.interviewed,
  verdict: r.verdict,
  rounds: json(r.round_kinds) as readonly string[],
  excerpt: r.excerpt ?? "",
  author: r.author_name,
  votes: Number(r.votes),
  mine: learnerId !== null && r.learner_id === learnerId,
  at: iso(r.at),
});

interface ProfileRow {
  learner_id: string;
  body: unknown;
  public: boolean;
  adult_declared: boolean;
  notice_version: number;
  opened_at: string | Date | null;
  views: number;
  hidden_at: string | Date | null;
  hidden_by: string | null;
  hidden_reason: string;
}
const PROFILE_COLUMNS = "p.learner_id, p.body, p.public, p.adult_declared, p.notice_version, p.opened_at, p.views, p.hidden_at, p.hidden_by, p.hidden_reason";
/** The same rows as `saidUnder18`, for a query that reads `learn_profiles p`. */
const NOT_UNDER_18 = "NOT EXISTS (SELECT 1 FROM contest_registrations c WHERE c.org_id = p.org_id AND c.learner_id = p.learner_id AND NOT c.adult_declared)";
const toProfile = (r: ProfileRow): StoredProfile => ({
  learnerId: r.learner_id,
  body: json(r.body),
  public: r.public,
  adultDeclared: r.adult_declared,
  noticeVersion: r.notice_version,
  openedAt: isoOrNull(r.opened_at),
  views: r.views,
  hiddenAt: isoOrNull(r.hidden_at),
  hiddenBy: r.hidden_by,
  hiddenReason: r.hidden_reason,
});

/** Postgres's unique violation, as `pg` and PGlite both say it. */
const isUnique = (error: unknown): boolean => typeof error === "object" && error !== null && (error as { code?: unknown }).code === "23505";
/** What a learner typed, as a LIKE pattern of its own. */
const like = (q: string): string => `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

/** Someone else saved the smart lists since the editor read them. */
export class RecipesChanged extends Error {}
/** A list's own mark: the same for the same lists in the same order, whatever order a rule's keys come back in. */
export const recipesMark = (recipes: readonly StoredRecipe[]): string => {
  const plain = (v: unknown): unknown => (Array.isArray(v) ? v.map(plain) : typeof v === "object" && v !== null ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, x]) => [k, plain(x)])) : v);
  return createHash("sha256").update(JSON.stringify(recipes.map((r) => [r.id, r.title, r.what, plain(r.rule), r.shown]))).digest("hex").slice(0, 16);
};

export class LearnSpaceStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  // --- what staff set ----------------------------------------------------------------------------

  async settings(orgId: OrgId): Promise<StoredSpaceSettings | null> {
    const rows = await learnScoped(this.sql, visitor(orgId), (tx) =>
      tx.query<{ config: unknown; version: number; updated_by: string; updated_at: string | Date }>(`SELECT config, version, updated_by, updated_at FROM learn_space_settings WHERE org_id = $1`, [orgId]),
    );
    const r = rows[0];
    return r === undefined ? null : { config: json(r.config), version: r.version, updatedBy: r.updated_by, updatedAt: iso(r.updated_at) };
  }

  /** `expected`: the version the editor read, 0 for none. Two first saves race on the insert; the loser finds version 1 and is refused. */
  async saveSettings(orgId: OrgId, config: unknown, by: string, expected: number): Promise<StoredSpaceSettings> {
    return learnScoped(this.sql, staff(orgId), async (tx) => {
      const rows = await tx.query<{ version: number; updated_at: string | Date }>(
        expected === 0
          ? `INSERT INTO learn_space_settings (org_id, config, updated_by) VALUES ($1, $2::jsonb, $3) ON CONFLICT (org_id) DO NOTHING RETURNING version, updated_at`
          : `UPDATE learn_space_settings SET config = $2::jsonb, updated_by = $3, version = version + 1, updated_at = now() WHERE org_id = $1 AND version = $4 RETURNING version, updated_at`,
        expected === 0 ? [orgId, JSON.stringify(config), by] : [orgId, JSON.stringify(config), by, expected],
      );
      if (rows[0] === undefined) {
        const now = await tx.query<{ version: number }>(`SELECT version FROM learn_space_settings WHERE org_id = $1`, [orgId]);
        throw new SpaceSettingsChanged(now[0]?.version ?? 0);
      }
      return { config, version: rows[0].version, updatedBy: by, updatedAt: iso(rows[0].updated_at) };
    });
  }

  /** The smart lists staff offer, in order; a learner's scope reads the shown ones. */
  async recipes(orgId: OrgId, all = false): Promise<readonly StoredRecipe[]> {
    return learnScoped(this.sql, all ? staff(orgId) : visitor(orgId), async (tx) =>
      (await tx.query<StoredRecipe>(`SELECT id, title, what, rule, shown FROM learn_smart_recipes WHERE org_id = $1 ORDER BY position, id`, [orgId])).map((r) => ({ ...r, rule: json(r.rule) })),
    );
  }

  /** The whole list as staff left it: what is not in it goes. `expected`: the mark (`recipesMark`) of the list the editor read; `RecipesChanged` when it is another now. */
  async saveRecipes(orgId: OrgId, recipes: readonly StoredRecipe[], expected: string): Promise<void> {
    await learnScoped(this.sql, staff(orgId), async (tx) => {
      // One saver at a time: two whole lists written together would mix.
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext('learn_smart_recipes'), hashtext($1))`, [orgId]);
      const now = (await tx.query<StoredRecipe>(`SELECT id, title, what, rule, shown FROM learn_smart_recipes WHERE org_id = $1 ORDER BY position, id`, [orgId])).map((r) => ({ ...r, rule: json(r.rule) }));
      if (recipesMark(now) !== expected) throw new RecipesChanged();
      await tx.query(`DELETE FROM learn_smart_recipes WHERE org_id = $1`, [orgId]);
      for (const [i, r] of recipes.entries()) {
        await tx.query(`INSERT INTO learn_smart_recipes (org_id, id, title, what, rule, position, shown) VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7)`, [orgId, r.id, r.title, r.what, JSON.stringify(r.rule), i, r.shown]);
      }
    });
  }

  newId(): string {
    return this.#newId();
  }

  // --- lists -------------------------------------------------------------------------------------

  /** The learner's lists with a row of their own, and every problem they saved, newest first. */
  async lists(orgId: OrgId, learnerId: string): Promise<{ readonly lists: readonly StoredList[]; readonly saved: readonly ListedProblem[] }> {
    return learnScoped(this.sql, learnerScope(orgId, learnerId), async (tx) => {
      const lists = await tx.query<{ name: string; note: string; rule: unknown; updated_at: string | Date }>(
        `SELECT name, note, rule, updated_at FROM learn_lists WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at, name`,
        [orgId, learnerId],
      );
      const saved = await tx.query<{ list: string; problem_id: string; added_at: string | Date }>(
        `SELECT list, problem_id, added_at FROM prep_saved WHERE org_id = $1 AND learner_id = $2 ORDER BY added_at DESC, problem_id`,
        [orgId, learnerId],
      );
      return {
        lists: lists.map((r) => ({ name: r.name, note: r.note, rule: r.rule === null ? null : json(r.rule), updatedAt: iso(r.updated_at) })),
        saved: saved.map((r) => ({ list: r.list, problemId: r.problem_id, addedAt: iso(r.added_at) })),
      };
    });
  }

  /** Makes a list; refused (ListNameTaken) when a list, or saved problems, go by the name, in any case of letters. */
  async createList(orgId: OrgId, learnerId: string, list: { readonly name: string; readonly note: string; readonly rule: unknown }): Promise<void> {
    await this.#named(orgId, learnerId, async (tx) => {
      await this.#free(tx, orgId, learnerId, list.name);
      await tx.query(`INSERT INTO learn_lists (org_id, learner_id, name, note, rule) VALUES ($1, $2, $3, $4, $5::jsonb)`, [orgId, learnerId, list.name, list.note, list.rule === null ? null : JSON.stringify(list.rule)]);
    });
  }

  /** Changes a list's name, line or rule; the problems saved under the old name move with it. */
  async changeList(orgId: OrgId, learnerId: string, name: string, next: { readonly name: string; readonly note: string; readonly rule: unknown }): Promise<void> {
    await this.#named(orgId, learnerId, async (tx) => {
      // Its own name in other capitals is free, unless another list has just that (the older route allowed it).
      if (next.name !== name) await this.#free(tx, orgId, learnerId, next.name, name);
      await tx.query(`DELETE FROM learn_lists WHERE org_id = $1 AND learner_id = $2 AND name = $3 AND name <> $4`, [orgId, learnerId, name, next.name]);
      await tx.query(
        `INSERT INTO learn_lists (org_id, learner_id, name, note, rule) VALUES ($1, $2, $3, $4, $5::jsonb)
         ON CONFLICT (org_id, learner_id, name) DO UPDATE SET note = EXCLUDED.note, rule = EXCLUDED.rule, updated_at = now()`,
        [orgId, learnerId, next.name, next.note, next.rule === null ? null : JSON.stringify(next.rule)],
      );
      if (next.name !== name) await tx.query(`UPDATE prep_saved SET list = $4 WHERE org_id = $1 AND learner_id = $2 AND list = $3`, [orgId, learnerId, name, next.name]);
    });
  }

  /**
   * Puts problems in the ordinary list of this name, in any case of letters, or a new one. Those already in it stay as
   * they are. Refused (ListNameTaken) when a smart list has the name; null when the learner has `most` lists already.
   */
  async addToList(orgId: OrgId, learnerId: string, name: string, problemIds: readonly string[], most: number): Promise<{ readonly name: string; readonly added: number } | null> {
    return this.#named(orgId, learnerId, async (tx) => {
      const lists = await tx.query<{ name: string; smart: boolean }>(
        `SELECT name, bool_or(smart) AS smart FROM (SELECT name, rule IS NOT NULL AS smart FROM learn_lists WHERE org_id = $1 AND learner_id = $2
           UNION ALL SELECT list, false FROM prep_saved WHERE org_id = $1 AND learner_id = $2) l GROUP BY name ORDER BY name = $3 DESC, name`,
        [orgId, learnerId, name],
      );
      const found = lists.find((l) => l.name.toLowerCase() === name.toLowerCase());
      if (found?.smart === true) throw new ListNameTaken();
      if (found === undefined && lists.length >= most) return null;
      const list = found?.name ?? name;
      // A list reads newest first: a millisecond between them keeps the order they were given in.
      const rows = await tx.query(
        `INSERT INTO prep_saved (org_id, learner_id, list, problem_id, added_at)
         SELECT $1, $2, $3, p.id, now() - p.n * interval '1 millisecond' FROM unnest($4::text[]) WITH ORDINALITY AS p (id, n) ON CONFLICT DO NOTHING RETURNING problem_id`,
        [orgId, learnerId, list, problemIds],
      );
      return { name: list, added: rows.length };
    });
  }

  async deleteList(orgId: OrgId, learnerId: string, name: string): Promise<void> {
    await this.#named(orgId, learnerId, async (tx) => {
      await tx.query(`DELETE FROM learn_lists WHERE org_id = $1 AND learner_id = $2 AND name = $3`, [orgId, learnerId, name]);
      await tx.query(`DELETE FROM prep_saved WHERE org_id = $1 AND learner_id = $2 AND list = $3`, [orgId, learnerId, name]);
    });
  }

  /** One change of a learner's lists' names at a time: `prep_saved` has no row a unique name could be held by. */
  async #named<T>(orgId: OrgId, learnerId: string, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    try {
      return await learnScoped(this.sql, learnerScope(orgId, learnerId), async (tx) => {
        await tx.query(`SELECT pg_advisory_xact_lock(hashtext('learn_lists'), hashtext($1))`, [learnerId]);
        return fn(tx);
      });
    } catch (error) {
      if (isUnique(error)) throw new ListNameTaken();
      throw error;
    }
  }

  async #free(tx: SqlExecutor, orgId: OrgId, learnerId: string, name: string, own: string | null = null): Promise<void> {
    const rows = await tx.query(
      `SELECT 1 FROM learn_lists WHERE org_id = $1 AND learner_id = $2 AND lower(name) = lower($3) AND name IS DISTINCT FROM $4::text
        UNION ALL SELECT 1 FROM prep_saved WHERE org_id = $1 AND learner_id = $2 AND lower(list) = lower($3) AND list IS DISTINCT FROM $4::text LIMIT 1`,
      [orgId, learnerId, name, own],
    );
    if (rows.length > 0) throw new ListNameTaken();
  }

  /** Where the learner stands on each problem they submitted to. */
  async standing(orgId: OrgId, learnerId: string): Promise<readonly ProblemStanding[]> {
    return learnScoped(this.sql, learnerScope(orgId, learnerId), async (tx) =>
      (
        await tx.query<{ problem_id: string; solved: boolean; code: boolean; solved_at: string | Date | null; last_at: string | Date }>(
          `SELECT problem_id, bool_or(status = 'passed') AS solved, bool_or(language IS NOT NULL) AS code,
                  min(created_at) FILTER (WHERE status = 'passed') AS solved_at, max(created_at) AS last_at
             FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 GROUP BY problem_id`,
          [orgId, learnerId],
        )
      ).map((r) => ({ problemId: r.problem_id, solved: r.solved, code: r.code, solvedAt: isoOrNull(r.solved_at), lastAt: iso(r.last_at) })),
    );
  }

  // --- the profile ---------------------------------------------------------------------------------

  /**
   * What the learner did each day since `since` and, when given, before `until` (India's days): problems and quizzes passed (each once a day), lessons
   * finished, and contests taken: a practice contest's first submission, a proctored one once its attempt was made.
   */
  async activity(orgId: OrgId, learnerId: string, since: Date, until: Date | null = null): Promise<readonly ActivityDay[]> {
    // The staff scope, for the contest attempt; every line names the learner.
    const rows = await learnScoped(this.sql, staff(orgId), (tx) =>
      tx.query<{ day: string; problems: string; quizzes: string; lessons: string; contests: string }>(
        `SELECT day, sum(problems) AS problems, sum(quizzes) AS quizzes, sum(lessons) AS lessons, sum(contests) AS contests FROM (
           SELECT to_char(created_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD') AS day,
                  count(DISTINCT problem_id) FILTER (WHERE status = 'passed' AND language IS NOT NULL) AS problems,
                  count(DISTINCT problem_id) FILTER (WHERE status = 'passed' AND language IS NULL) AS quizzes, 0 AS lessons, 0 AS contests
             FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND created_at >= $3 AND ($4::timestamptz IS NULL OR created_at < $4) GROUP BY 1
           UNION ALL
           SELECT to_char(done_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD'), 0, 0, count(*), 0
             FROM prep_lessons_done WHERE org_id = $1 AND learner_id = $2 AND done_at >= $3 AND ($4::timestamptz IS NULL OR done_at < $4) GROUP BY 1
           UNION ALL
           SELECT to_char(first_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD'), 0, 0, 0, count(*)
             FROM (SELECT contest_id, min(created_at) AS first_at FROM practice_submissions
                    WHERE org_id = $1 AND learner_id = $2 AND contest_id IS NOT NULL GROUP BY contest_id) c WHERE first_at >= $3 AND ($4::timestamptz IS NULL OR first_at < $4) GROUP BY 1
           UNION ALL
           SELECT to_char(x.starts_at AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD'), 0, 0, 0, count(*)
             FROM contest_registrations r JOIN exam_contests x ON x.org_id = r.org_id AND x.id = r.contest_id
            WHERE r.org_id = $1 AND r.learner_id = $2 AND r.attempt_id IS NOT NULL AND r.state <> 'disqualified' AND x.starts_at >= $3 AND x.starts_at <= now() AND ($4::timestamptz IS NULL OR x.starts_at < $4) GROUP BY 1
         ) t GROUP BY day ORDER BY day`,
        [orgId, learnerId, since, until],
      ),
    );
    return rows
      .map((r) => ({ day: r.day, problems: Number(r.problems), quizzes: Number(r.quizzes), lessons: Number(r.lessons), contests: Number(r.contests) }))
      .filter((d) => d.problems + d.quizzes + d.lessons + d.contests > 0);
  }

  /** The years (India's) in which the learner did anything `activity` counts, newest first. */
  async activeYears(orgId: OrgId, learnerId: string): Promise<readonly number[]> {
    const year = (at: string) => `extract(year FROM ${at} AT TIME ZONE 'Asia/Kolkata')::int`;
    const rows = await learnScoped(this.sql, staff(orgId), (tx) =>
      tx.query<{ year: number }>(
        `SELECT DISTINCT year FROM (
           SELECT ${year("created_at")} AS year FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND (status = 'passed' OR contest_id IS NOT NULL)
           UNION SELECT ${year("done_at")} FROM prep_lessons_done WHERE org_id = $1 AND learner_id = $2
           UNION SELECT ${year("x.starts_at")} FROM contest_registrations r JOIN exam_contests x ON x.org_id = r.org_id AND x.id = r.contest_id
            WHERE r.org_id = $1 AND r.learner_id = $2 AND r.attempt_id IS NOT NULL AND r.state <> 'disqualified' AND x.starts_at <= now()) y
          ORDER BY year DESC`,
        [orgId, learnerId],
      ),
    );
    return rows.map((r) => Number(r.year));
  }

  async profile(orgId: OrgId, learnerId: string): Promise<StoredProfile | null> {
    const rows = await learnScoped(this.sql, staff(orgId), (tx) => tx.query<ProfileRow>(`SELECT ${PROFILE_COLUMNS} FROM learn_profiles p WHERE p.org_id = $1 AND p.learner_id = $2`, [orgId, learnerId]));
    return rows[0] === undefined ? null : toProfile(rows[0]);
  }

  /**
   * An open profile by its username: opened by its owner, not hidden by staff, its account not deleted, and its owner
   * has not told a contest they are under 18, before or since; else null.
   */
  async openProfile(orgId: OrgId, username: string): Promise<(StoredProfile & { readonly name: string; readonly joinedAt: string }) | null> {
    const rows = await learnScoped(this.sql, staff(orgId), (tx) =>
      tx.query<ProfileRow & { name: string; joined_at: string | Date }>(
        `SELECT ${PROFILE_COLUMNS}, l.name, l.created_at AS joined_at FROM prep_profiles u
           JOIN learn_profiles p ON p.org_id = u.org_id AND p.learner_id = u.learner_id
           JOIN learners l ON l.org_id = u.org_id AND l.id = u.learner_id
          WHERE u.org_id = $1 AND u.username = $2 AND p.public AND p.hidden_at IS NULL AND l.erased_at IS NULL AND ${NOT_UNDER_18}`,
        [orgId, username],
      ),
    );
    const r = rows[0];
    return r === undefined ? null : { ...toProfile(r), name: r.name, joinedAt: iso(r.joined_at) };
  }

  async saveProfileBody(orgId: OrgId, learnerId: string, body: unknown): Promise<StoredProfile> {
    const rows = await learnScoped(this.sql, staff(orgId), (tx) =>
      tx.query<ProfileRow>(
        `INSERT INTO learn_profiles AS p (org_id, learner_id, body) VALUES ($1, $2, $3::jsonb)
         ON CONFLICT (org_id, learner_id) DO UPDATE SET body = EXCLUDED.body, updated_at = now() RETURNING ${PROFILE_COLUMNS}`,
        [orgId, learnerId, JSON.stringify(body)],
      ),
    );
    return toProfile(rows[0]!);
  }

  /** Opens or closes the profile. Closing keeps when it was opened and what was agreed, for the record. */
  async setOpen(orgId: OrgId, learnerId: string, open: { readonly notice: number } | null, at: Date): Promise<StoredProfile> {
    const rows = await learnScoped(this.sql, staff(orgId), (tx) =>
      open === null
        ? tx.query<ProfileRow>(`INSERT INTO learn_profiles AS p (org_id, learner_id) VALUES ($1, $2) ON CONFLICT (org_id, learner_id) DO UPDATE SET public = false, updated_at = now() RETURNING ${PROFILE_COLUMNS}`, [orgId, learnerId])
        : tx.query<ProfileRow>(
            `INSERT INTO learn_profiles AS p (org_id, learner_id, public, adult_declared, notice_version, opened_at) VALUES ($1, $2, true, true, $3, $4)
             ON CONFLICT (org_id, learner_id) DO UPDATE SET public = true, adult_declared = true, notice_version = $3, opened_at = CASE WHEN p.public THEN p.opened_at ELSE $4 END, updated_at = now()
             RETURNING ${PROFILE_COLUMNS}`,
            [orgId, learnerId, open.notice, at],
          ),
    );
    return toProfile(rows[0]!);
  }

  /** The learner said in a contest's registration that they are under 18. */
  async saidUnder18(orgId: OrgId, learnerId: string): Promise<boolean> {
    const rows = await learnScoped(this.sql, staff(orgId), (tx) => tx.query(`SELECT 1 FROM contest_registrations WHERE org_id = $1 AND learner_id = $2 AND NOT adult_declared LIMIT 1`, [orgId, learnerId]));
    return rows.length > 0;
  }

  async addView(orgId: OrgId, learnerId: string): Promise<void> {
    await learnScoped(this.sql, staff(orgId), (tx) => tx.query(`UPDATE learn_profiles SET views = views + 1 WHERE org_id = $1 AND learner_id = $2 AND public`, [orgId, learnerId]));
  }

  /** The profiles others can open, in Learn or on the older pages, and those staff hid, newest first. */
  async openProfiles(orgId: OrgId, limit: number): Promise<readonly OpenProfileRow[]> {
    return learnScoped(this.sql, staff(orgId), async (tx) =>
      (
        await tx.query<{ learner_id: string; username: string; name: string; opened_at: string | Date | null; views: number; hidden_at: string | Date | null; hidden_reason: string }>(
          `SELECT u.learner_id, u.username, l.name, p.opened_at, coalesce(p.views, 0) AS views, p.hidden_at, coalesce(p.hidden_reason, '') AS hidden_reason FROM prep_profiles u
             LEFT JOIN learn_profiles p ON p.org_id = u.org_id AND p.learner_id = u.learner_id
             JOIN learners l ON l.org_id = u.org_id AND l.id = u.learner_id
            WHERE u.org_id = $1 AND l.erased_at IS NULL
              AND (p.hidden_at IS NOT NULL OR ((u.public OR p.public) AND NOT EXISTS (SELECT 1 FROM contest_registrations c WHERE c.org_id = u.org_id AND c.learner_id = u.learner_id AND NOT c.adult_declared)))
            ORDER BY p.opened_at DESC NULLS LAST, u.username LIMIT $2`,
          [orgId, limit],
        )
      ).map((r) => ({ learnerId: r.learner_id, username: r.username, name: r.name, openedAt: isoOrNull(r.opened_at), views: r.views, hiddenAt: isoOrNull(r.hidden_at), hiddenReason: r.hidden_reason })),
    );
  }

  /** A moderator hides a profile from others, or shows it again. */
  async hideProfile(orgId: OrgId, learnerId: string, hide: { readonly by: string; readonly reason: string } | null, at: Date): Promise<boolean> {
    return learnScoped(this.sql, staff(orgId), async (tx) => {
      // One with only the older pages' profile has no row here yet; hiding makes it.
      if (hide !== null) await tx.query(`INSERT INTO learn_profiles (org_id, learner_id) SELECT org_id, learner_id FROM prep_profiles WHERE org_id = $1 AND learner_id = $2 ON CONFLICT DO NOTHING`, [orgId, learnerId]);
      const rows = await tx.query(`UPDATE learn_profiles SET hidden_at = $3, hidden_by = $4, hidden_reason = $5 WHERE org_id = $1 AND learner_id = $2 RETURNING learner_id`, [orgId, learnerId, hide === null ? null : at, hide?.by ?? null, hide?.reason ?? ""]);
      // The older pages' profile of the same learner closes with it, and stays closed while this one is hidden (prep-community-store.ts PROFILE_OPEN).
      if (hide !== null && rows.length > 0) await tx.query(`UPDATE prep_profiles SET public = false WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      return rows.length > 0;
    });
  }

  // --- companies -----------------------------------------------------------------------------------

  async companies(orgId: OrgId, learnerId: string | null, slug?: string): Promise<readonly CompanyRow[]> {
    return learnScoped(this.sql, { orgId, actor: "learner", learnerId }, async (tx) =>
      (
        await tx.query<{ id: string; slug: string; name: string; about: string; region: "global" | "india"; logo_at: string | Date | null; experiences: string; target: boolean }>(
          `SELECT c.id, c.slug, c.name, ${slug === undefined ? "''" : "c.about"} AS about, c.region, l.updated_at AS logo_at,
                  (SELECT count(*) FROM prep_experiences e WHERE e.org_id = c.org_id AND e.company_id = c.id AND e.status = 'published') AS experiences,
                  EXISTS (SELECT 1 FROM prep_targets t WHERE t.org_id = c.org_id AND t.company_id = c.id AND t.learner_id = $2) AS target
             FROM prep_companies c LEFT JOIN prep_company_logos l ON l.org_id = c.org_id AND l.company_id = c.id
            WHERE c.org_id = $1 AND ($3::text IS NULL OR c.slug = $3) ORDER BY c.name, c.id`,
          [orgId, learnerId, slug ?? null],
        )
      ).map((r) => ({ id: r.id, slug: r.slug, name: r.name, about: r.about, region: r.region, logoAt: isoOrNull(r.logo_at), experiences: Number(r.experiences), target: r.target })),
    );
  }

  /** How often each company was reported asking each problem, counted back from `today`; one company's, or every one's. */
  async reports(orgId: OrgId, today: string, companyId?: string): Promise<readonly ReportRow[]> {
    return learnScoped(this.sql, visitor(orgId), async (tx) =>
      (
        await tx.query<{ company_id: string; problem_id: string; d30: string; d60: string; d90: string; every: string; last: string }>(
          `SELECT company_id, problem_id, count(*) FILTER (WHERE reported_on >= $2::date - 30) AS d30, count(*) FILTER (WHERE reported_on >= $2::date - 60) AS d60,
                  count(*) FILTER (WHERE reported_on >= $2::date - 90) AS d90, count(*) AS every, to_char(max(reported_on), 'YYYY-MM-DD') AS last
             FROM prep_company_reports WHERE org_id = $1 AND ($3::text IS NULL OR company_id = $3) GROUP BY company_id, problem_id`,
          [orgId, today, companyId ?? null],
        )
      ).map((r) => ({ companyId: r.company_id, problemId: r.problem_id, d30: Number(r.d30), d60: Number(r.d60), d90: Number(r.d90), all: Number(r.every), last: r.last })),
    );
  }

  // --- experiences ---------------------------------------------------------------------------------

  /**
   * Published write-ups that match, one page of them, without opening their rounds; and how many match. In the staff
   * scope: a learner's reads only their own votes, so it could neither count nor sort by them.
   */
  async experiences(orgId: OrgId, learnerId: string | null, f: ExperienceFilter): Promise<{ readonly total: number; readonly items: readonly ExperienceCard[] }> {
    const where = `e.org_id = $1 AND e.status = 'published' AND ($2::text IS NULL OR c.slug = $2) AND ($3::text IS NULL OR e.verdict = $3)
        AND ($4::text IS NULL OR e.round_kinds @> to_jsonb($4::text)) AND ($5::text IS NULL OR e.role ILIKE $5 OR c.name ILIKE $5)`;
    const values = [orgId, f.company ?? null, f.verdict ?? null, f.round ?? null, f.q === undefined || f.q === "" ? null : like(f.q)];
    const from = `FROM prep_experiences e JOIN prep_companies c ON c.org_id = e.org_id AND c.id = e.company_id WHERE ${where}`;
    return learnScoped(this.sql, staff(orgId), async (tx) => {
      const total = Number((await tx.query<{ n: string }>(`SELECT count(*) AS n ${from}`, values))[0]?.n ?? 0);
      const rows = await tx.query<ExperienceRow>(`SELECT ${EXPERIENCE_CARD} ${from} ORDER BY ${f.sort === "helpful" ? "votes DESC, " : ""}e.published_at DESC, e.id LIMIT $6 OFFSET $7`, [...values, f.limit, f.offset]);
      return { total, items: rows.map((r) => toCard(r, learnerId)) };
    });
  }

  /** How many write-ups are published, and about how many companies. */
  async experienceCounts(orgId: OrgId): Promise<{ readonly experiences: number; readonly companies: readonly { readonly slug: string; readonly name: string; readonly n: number }[] }> {
    return learnScoped(this.sql, visitor(orgId), async (tx) => {
      const rows = await tx.query<{ slug: string; name: string; n: string }>(
        `SELECT c.slug, c.name, count(*) AS n FROM prep_experiences e JOIN prep_companies c ON c.org_id = e.org_id AND c.id = e.company_id
          WHERE e.org_id = $1 AND e.status = 'published' GROUP BY c.slug, c.name ORDER BY n DESC, c.name`,
        [orgId],
      );
      const companies = rows.map((r) => ({ slug: r.slug, name: r.name, n: Number(r.n) }));
      return { experiences: companies.reduce((sum, c) => sum + c.n, 0), companies };
    });
  }

  /** One write-up: a published one, or the learner's own in any state. The staff scope, for the votes. */
  async experience(orgId: OrgId, learnerId: string | null, id: string): Promise<ExperienceFull | null> {
    return learnScoped(this.sql, staff(orgId), async (tx) => {
      const rows = await tx.query<ExperienceRow & { rounds: unknown; tips: string; status: ExperienceFull["status"]; voted: boolean; flagged: boolean }>(
        `SELECT ${EXPERIENCE_CARD}, e.rounds, e.tips, e.status,
                EXISTS (SELECT 1 FROM prep_experience_votes v WHERE v.org_id = e.org_id AND v.experience_id = e.id AND v.learner_id = $3) AS voted,
                EXISTS (SELECT 1 FROM prep_experience_flags f WHERE f.org_id = e.org_id AND f.experience_id = e.id AND f.learner_id = $3) AS flagged
           FROM prep_experiences e JOIN prep_companies c ON c.org_id = e.org_id AND c.id = e.company_id WHERE e.org_id = $1 AND e.id = $2 AND (e.status = 'published' OR e.learner_id = $3)`,
        [orgId, id, learnerId],
      );
      const r = rows[0];
      return r === undefined ? null : { ...toCard(r, learnerId), parts: json(r.rounds) as ExperienceFull["parts"], tips: r.tips, status: r.status, voted: r.voted, flagged: r.flagged };
    });
  }

  async draft(orgId: OrgId, learnerId: string): Promise<{ readonly body: unknown; readonly updatedAt: string } | null> {
    const rows = await learnScoped(this.sql, learnerScope(orgId, learnerId), (tx) =>
      tx.query<{ body: unknown; updated_at: string | Date }>(`SELECT body, updated_at FROM learn_experience_drafts WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
    );
    return rows[0] === undefined ? null : { body: json(rows[0].body), updatedAt: iso(rows[0].updated_at) };
  }

  /** Keeps the draft; null throws it away. */
  async saveDraft(orgId: OrgId, learnerId: string, body: unknown): Promise<string | null> {
    return learnScoped(this.sql, learnerScope(orgId, learnerId), async (tx) => {
      if (body === null) {
        await tx.query(`DELETE FROM learn_experience_drafts WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
        return null;
      }
      const rows = await tx.query<{ updated_at: string | Date }>(
        `INSERT INTO learn_experience_drafts (org_id, learner_id, body) VALUES ($1, $2, $3::jsonb)
         ON CONFLICT (org_id, learner_id) DO UPDATE SET body = EXCLUDED.body, updated_at = now() RETURNING updated_at`,
        [orgId, learnerId, JSON.stringify(body)],
      );
      return iso(rows[0]!.updated_at);
    });
  }

  // --- my posts ------------------------------------------------------------------------------------

  /** What the learner wrote for others, newest first: write-ups, listed solutions, comments and stories. */
  async posts(orgId: OrgId, learnerId: string, kind: PostKind | null, limit: number, offset: number): Promise<{ readonly counts: Readonly<Record<PostKind, number>>; readonly posts: readonly PostRow[] }> {
    // The staff scope: a learner's does not read a comment of theirs that was hidden. Every line names the learner.
    const all = `SELECT 'experience' AS kind, e.id, c.name || ', ' || e.role AS title, coalesce(e.excerpt, '') AS body, e.status, e.created_at AS at, NULL AS problem, NULL AS lesson, e.author_name = 'Anonymous' AS anonymous
         FROM prep_experiences e JOIN prep_companies c ON c.org_id = e.org_id AND c.id = e.company_id WHERE e.org_id = $1 AND e.learner_id = $2
       UNION ALL SELECT 'solution', s.id, p.title, s.language, CASE WHEN s.hidden_at IS NULL THEN 'published' ELSE 'hidden' END, s.created_at, p.slug, NULL, false
         FROM prep_code_shares s JOIN practice_problems p ON p.org_id = s.org_id AND p.id = s.problem_id WHERE s.org_id = $1 AND s.learner_id = $2 AND s.listed
       UNION ALL SELECT 'comment', m.id, coalesce(p.title, l.title, ''), left(m.body, 240),
              CASE WHEN m.hidden_at IS NOT NULL THEN 'hidden' WHEN m.held_at IS NOT NULL THEN 'held' ELSE 'published' END, m.created_at, p.slug, l.slug, false
         FROM practice_comments m LEFT JOIN practice_problems p ON p.org_id = m.org_id AND p.id = m.problem_id LEFT JOIN prep_lessons l ON l.org_id = m.org_id AND l.id = m.lesson_id
        WHERE m.org_id = $1 AND m.learner_id = $2 AND m.deleted_at IS NULL
       UNION ALL SELECT 'story', t.id, t.company || ', ' || t.role, left(t.story, 240), t.status, t.created_at, NULL, NULL, t.author_name = 'Anonymous'
         FROM prep_stories t WHERE t.org_id = $1 AND t.learner_id = $2`;
    return learnScoped(this.sql, staff(orgId), async (tx) => {
      const counts: Record<PostKind, number> = { experience: 0, solution: 0, comment: 0, story: 0 };
      for (const r of await tx.query<{ kind: PostKind; n: string }>(`SELECT kind, count(*) AS n FROM (${all}) x GROUP BY kind`, [orgId, learnerId])) counts[r.kind] = Number(r.n);
      const rows = await tx.query<{ kind: PostKind; id: string; title: string; body: string; status: string; at: string | Date; problem: string | null; lesson: string | null; anonymous: boolean }>(
        `SELECT * FROM (${all}) x WHERE $3::text IS NULL OR kind = $3 ORDER BY at DESC, id LIMIT $4 OFFSET $5`,
        [orgId, learnerId, kind, limit, offset],
      );
      // A comment, whose thread has replies they have not read.
      const comments = rows.filter((r) => r.kind === "comment").map((r) => r.id);
      const threads = new Map((comments.length === 0 ? [] : await tx.query<{ id: string; thread: string }>(`SELECT id, coalesce(parent_id, id) AS thread FROM practice_comments WHERE org_id = $1 AND id = ANY($2::text[])`, [orgId, comments])).map((r) => [r.id, r.thread]));
      const news = await threadsWithNews(tx, orgId, learnerId, [...new Set(threads.values())]);
      return { counts, posts: rows.map(({ body, at, ...r }) => ({ ...r, text: body, at: iso(at), news: r.kind === "comment" && news.has(threads.get(r.id) ?? "") })) };
    });
  }

  /** Deletes a write-up of the learner's that is not published. False when it is, or is not theirs. */
  async deleteExperience(orgId: OrgId, learnerId: string, id: string): Promise<boolean> {
    return learnScoped(this.sql, staff(orgId), async (tx) => {
      const mine = await tx.query(`SELECT 1 FROM prep_experiences WHERE org_id = $1 AND id = $2 AND learner_id = $3 AND status IN ('pending', 'rejected') FOR UPDATE`, [orgId, id, learnerId]);
      if (mine.length === 0) return false;
      await tx.query(`DELETE FROM prep_experience_votes WHERE org_id = $1 AND experience_id = $2`, [orgId, id]);
      await tx.query(`DELETE FROM prep_experience_flags WHERE org_id = $1 AND experience_id = $2`, [orgId, id]);
      await tx.query(`DELETE FROM prep_experiences WHERE org_id = $1 AND id = $2`, [orgId, id]);
      return true;
    });
  }

  /** Takes the learner's name off a write-up of theirs, whatever its state. */
  async unnameExperience(orgId: OrgId, learnerId: string, id: string): Promise<boolean> {
    const rows = await learnScoped(this.sql, staff(orgId), (tx) => tx.query(`UPDATE prep_experiences SET author_name = 'Anonymous' WHERE org_id = $1 AND id = $2 AND learner_id = $3 RETURNING id`, [orgId, id, learnerId]));
    return rows.length > 0;
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_SPACE_DATA: LearnerDataPart = {
  key: "space",
  erase: async (tx, orgId, learnerId) => {
    for (const table of ["learn_lists", "learn_profiles", "learn_experience_drafts"]) await tx.query(`DELETE FROM ${table} WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  read: async (tx, orgId, learnerId) => {
    const lists = await tx.query(`SELECT name, note, rule, created_at FROM learn_lists WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at`, [orgId, learnerId]);
    const profile = (await tx.query(`SELECT body, public, adult_declared, notice_version, opened_at, views, hidden_at, hidden_reason FROM learn_profiles WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]))[0] ?? null;
    const draft = (await tx.query(`SELECT body, updated_at FROM learn_experience_drafts WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]))[0] ?? null;
    return lists.length === 0 && profile === null && draft === null ? null : { lists, profile, draft };
  },
};
