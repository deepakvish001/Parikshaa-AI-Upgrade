import { DEFAULT_CONTEST_LEARN_SETTINGS, type ContestKind, type ContestLearnSettings, type OrgId, type RatingPoint } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { tellLearners } from "./learn-notice-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Contests, the rest (TP6): its tables (migration 0111). Lane F's own file (docs/learn/launch/tp-all/SEAM.md). Every read and write runs in
 * `learnScoped` (learn-catalog-store.ts): the learner's own scope, or the staff scope for what a site keeps.
 */

const iso = (at: string | Date): string => new Date(at).toISOString();
const isoOrNull = (at: string | Date | null): string | null => (at === null ? null : iso(at));

/** Someone else saved since the version that was read: the route's 409 `stale`. */
export class ContestSettingsChanged extends Error {
  constructor(readonly version: number) {
    super("Someone else saved this since you opened it. Reload to see their changes.");
    this.name = "ContestSettingsChanged";
  }
}

export interface StoredContestSettings extends ContestLearnSettings {
  /** 0: never saved, the defaults. */
  readonly version: number;
  readonly updatedBy: string | null;
  readonly updatedAt: string | null;
}

/** What a contest has open once it is over; the defaults where staff have set nothing. */
export interface ContestAfter {
  readonly releasedAt: string | null;
  readonly releasedBy: string | null;
  readonly runsOpen: boolean;
  readonly ratedAt: string | null;
  readonly ratedField: number | null;
  readonly ratingHeld: boolean;
}

const NOTHING_AFTER: ContestAfter = { releasedAt: null, releasedBy: null, runsOpen: true, ratedAt: null, ratedField: null, ratingHeld: false };

/** A contest of either kind that is over (or, `endsAt` ahead, not yet), as staff list it. */
export interface StaffContestAfter extends ContestAfter {
  readonly kind: ContestKind;
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly startsAt: string;
  readonly endsAt: string;
  /** A proctored contest's own state; a practice one is `published` once over. */
  readonly state: string;
  /** Whether it changes ratings: every practice contest does. */
  readonly rated: boolean;
  readonly problemIds: readonly (string | null)[];
}

/** A contest's problem in the bank, small: never its question, translations or editorial. */
export interface AfterProblem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard";
  readonly published: boolean;
  readonly hasEditorial: boolean;
}

export interface ContestRun {
  readonly id: string;
  readonly kind: ContestKind;
  readonly contestId: string;
  readonly startedAt: string;
  readonly endsAt: string;
  readonly finishedAt: string | null;
}

/** The learner has a run under way (one at a time): the route's 409 `run_open`. */
export class RunOpen extends Error {
  constructor() {
    super("You have a run under way: finish it first");
    this.name = "RunOpen";
  }
}

/** What a rating change is worked out from, inside the rating's lock. */
export interface RatedPlace {
  readonly learnerId: string;
  readonly rank: number;
}
export type RateField = (rows: readonly (RatedPlace & { readonly before: number })[]) => readonly (RatedPlace & { readonly before: number; readonly after: number })[];

interface RunSql {
  readonly id: string;
  readonly kind: ContestKind;
  readonly contest_id: string;
  readonly started_at: string | Date;
  readonly ends_at: string | Date;
  readonly finished_at: string | Date | null;
}
const RUN = "id, kind, contest_id, started_at, ends_at, finished_at";
const toRun = (r: RunSql): ContestRun => ({ id: r.id, kind: r.kind, contestId: r.contest_id, startedAt: iso(r.started_at), endsAt: iso(r.ends_at), finishedAt: isoOrNull(r.finished_at) });

interface AfterSql {
  readonly released_at: string | Date | null;
  readonly released_by: string | null;
  readonly runs_open: boolean | null;
  readonly rated_at: string | Date | null;
  readonly rated_field: number | null;
  readonly rating_held: boolean | null;
}
const AFTER = "a.released_at, a.released_by, a.runs_open, a.rated_at, a.rated_field, a.rating_held";
const toAfter = (r: AfterSql): ContestAfter => ({
  releasedAt: isoOrNull(r.released_at),
  releasedBy: r.released_by,
  runsOpen: r.runs_open ?? NOTHING_AFTER.runsOpen,
  ratedAt: isoOrNull(r.rated_at),
  ratedField: r.rated_field === null ? null : Number(r.rated_field),
  ratingHeld: r.rating_held ?? false,
});

/** One learner's rated contests of both kinds, oldest first, with each contest's name and how many were rated. */
const HISTORY = `SELECT r.contest_id, r.proctored, coalesce(e.slug, c.slug) AS slug, coalesce(e.title, c.title) AS title, r.rank, r.before, r.after, r.rated_at,
       (SELECT count(*) FROM prep_ratings f WHERE f.org_id = r.org_id AND f.contest_id = r.contest_id) AS field
  FROM prep_ratings r
  LEFT JOIN contests c ON c.org_id = r.org_id AND c.id = r.practice_contest_id
  LEFT JOIN exam_contests e ON e.org_id = r.org_id AND e.id = r.proctored_contest_id
 WHERE r.org_id = $1 AND r.learner_id = $2 ORDER BY r.rated_at, r.contest_id`;

export class LearnContestsStore {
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

  // --- settings ------------------------------------------------------------------------------------------------------

  async settings(orgId: OrgId): Promise<StoredContestSettings> {
    const [row] = await this.#staff(orgId, (tx) =>
      tx.query<{ title: string; lede: string; auto_rate: boolean; min_field: number; rank_coins: number[]; version: number; updated_by: string; updated_at: string | Date }>(
        `SELECT title, lede, auto_rate, min_field, rank_coins, version, updated_by, updated_at FROM learn_contest_settings WHERE org_id = $1`,
        [orgId],
      ),
    );
    if (row === undefined) return { ...DEFAULT_CONTEST_LEARN_SETTINGS, version: 0, updatedBy: null, updatedAt: null };
    return { title: row.title, lede: row.lede, autoRate: row.auto_rate, minField: Number(row.min_field), rankCoins: row.rank_coins.map(Number), version: Number(row.version), updatedBy: row.updated_by, updatedAt: iso(row.updated_at) };
  }

  /** Save the settings read at `version` (0: none yet); `ContestSettingsChanged` when someone saved since. */
  async saveSettings(orgId: OrgId, s: ContestLearnSettings, version: number, by: string, at: Date): Promise<StoredContestSettings> {
    const saved = await this.#staff(orgId, (tx) =>
      version === 0
        ? tx.query(
            `INSERT INTO learn_contest_settings (org_id, title, lede, auto_rate, min_field, rank_coins, updated_by, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
             ON CONFLICT (org_id) DO NOTHING RETURNING version`,
            [orgId, s.title, s.lede, s.autoRate, s.minField, [...s.rankCoins], by, at],
          )
        : tx.query(
            `UPDATE learn_contest_settings SET title = $2, lede = $3, auto_rate = $4, min_field = $5, rank_coins = $6, updated_by = $7, updated_at = $8, version = version + 1
              WHERE org_id = $1 AND version = $9 RETURNING version`,
            [orgId, s.title, s.lede, s.autoRate, s.minField, [...s.rankCoins], by, at, version],
          ),
    );
    const now = await this.settings(orgId);
    if (saved.length === 0) throw new ContestSettingsChanged(now.version);
    return now;
  }

  // --- the rating ----------------------------------------------------------------------------------------------------

  /** A learner's own rated contests, oldest first; the last one's `after` is their rating. Theirs alone is read. */
  async history(orgId: OrgId, learnerId: string): Promise<readonly (RatingPoint & { readonly contestId: string })[]> {
    return this.#staff(orgId, (tx) => readHistory(tx, orgId, learnerId));
  }

  /** Proctored contests whose results are published and whose rating is due, in the order they were published. */
  async due(orgId: OrgId): Promise<readonly { readonly id: string; readonly title: string }[]> {
    return this.#staff(orgId, (tx) =>
      tx.query<{ id: string; title: string }>(
        `SELECT c.id, c.title FROM exam_contests c LEFT JOIN learn_contest_after a ON a.org_id = c.org_id AND a.kind = 'proctored' AND a.contest_id = c.id
          WHERE c.org_id = $1 AND c.state = 'published' AND c.rated AND a.rated_at IS NULL AND NOT coalesce(a.rating_held, false)
          ORDER BY c.results_published_at, c.starts_at, c.id LIMIT 50`,
        [orgId],
      ),
    );
  }

  /** Organisations with a rating due, for the hourly sweep. Reads names of nothing. */
  async orgsWithSites(): Promise<readonly OrgId[]> {
    return (await this.sql.query<{ org_id: string }>(`SELECT org_id FROM practice_sites ORDER BY org_id LIMIT 1000`)).map((r) => r.org_id as OrgId);
  }

  /**
   * Rate a proctored contest, once: every place's rating before it is read, and the changes written, inside the lock
   * that the practice contests' rating takes too (prep-community-store.ts `rate`). False when it was rated already or
   * staff hold it. `rated_at` is after every earlier rating's, so "the latest" is always the chain's last.
   */
  async rate(orgId: OrgId, contestId: string, places: readonly RatedPlace[], start: number, compute: RateField, at: Date): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`prep-rating:${orgId}`]);
      const [marked] = await tx.query<{ rated_at: unknown; rating_held: boolean }>(`SELECT rated_at, rating_held FROM learn_contest_after WHERE org_id = $1 AND kind = 'proctored' AND contest_id = $2`, [orgId, contestId]);
      if (marked !== undefined && (marked.rated_at !== null || marked.rating_held)) return false;
      const [last] = await tx.query<{ at: string | Date | null }>(`SELECT max(rated_at) AS at FROM prep_ratings WHERE org_id = $1`, [orgId]);
      const when = new Date(Math.max(at.getTime(), last?.at == null ? 0 : new Date(last.at).getTime() + 1));
      const before = new Map(
        (
          await tx.query<{ learner_id: string; after: number }>(
            `SELECT DISTINCT ON (learner_id) learner_id, after FROM prep_ratings WHERE org_id = $1 AND learner_id = ANY($2::text[]) ORDER BY learner_id, rated_at DESC, contest_id DESC`,
            [orgId, places.map((p) => p.learnerId)],
          )
        ).map((r) => [r.learner_id, Number(r.after)]),
      );
      // An account deleted since has no rating to move, and none is written for it again.
      const kept = new Set((await tx.query<{ id: string }>(`SELECT id FROM learners WHERE org_id = $1 AND id = ANY($2::text[]) AND erased_at IS NULL`, [orgId, places.map((p) => p.learnerId)])).map((r) => r.id));
      const changes = compute(places.filter((p) => kept.has(p.learnerId)).map((p) => ({ ...p, before: before.get(p.learnerId) ?? start })));
      if (changes.length > 0) {
        await tx.query(
          `INSERT INTO prep_ratings (org_id, contest_id, proctored, learner_id, rank, before, after, rated_at)
           SELECT $1, $2, true, x.learner_id, x.rank, x.before, x.after, $7::timestamptz
             FROM unnest($3::text[], $4::integer[], $5::integer[], $6::integer[]) AS x(learner_id, rank, before, after)`,
          [orgId, contestId, changes.map((c) => c.learnerId), changes.map((c) => c.rank), changes.map((c) => c.before), changes.map((c) => c.after), when],
        );
      }
      await tx.query(
        `INSERT INTO learn_contest_after (org_id, kind, contest_id, rated_at, rated_field) VALUES ($1, 'proctored', $2, $3, $4)
         ON CONFLICT (org_id, kind, contest_id) DO UPDATE SET rated_at = excluded.rated_at, rated_field = excluded.rated_field, updated_at = now()`,
        [orgId, contestId, when, changes.length],
      );
      return true;
    });
  }

  /** Take the latest rated contest's changes back, and hold it. How many learners' ratings went back; null when a later contest was rated since. */
  async undoRating(orgId: OrgId, contestId: string): Promise<number | null> {
    return this.#staff(orgId, async (tx) => {
      const [row] = await tx.query<{ gone: number }>(`SELECT contest_rating_undo($1, $2) AS gone`, [orgId, contestId]);
      if (Number(row!.gone) < 0) return null;
      await tx.query(`UPDATE learn_contest_after SET rated_at = NULL, rated_field = NULL, rating_held = true, updated_at = now() WHERE org_id = $1 AND kind = 'proctored' AND contest_id = $2`, [orgId, contestId]);
      return Number(row!.gone);
    });
  }

  async holdRating(orgId: OrgId, contestId: string, held: boolean): Promise<void> {
    await this.#staff(orgId, (tx) =>
      tx.query(
        `INSERT INTO learn_contest_after (org_id, kind, contest_id, rating_held) VALUES ($1, 'proctored', $2, $3)
         ON CONFLICT (org_id, kind, contest_id) DO UPDATE SET rating_held = excluded.rating_held, updated_at = now()`,
        [orgId, contestId, held],
      ),
    );
  }

  /** A rated contest's changes with who they are, best place first: staff's. */
  async changes(orgId: OrgId, contestId: string, limit: number): Promise<readonly { readonly name: string; readonly rank: number; readonly before: number; readonly after: number }[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ name: string; rank: number; before: number; after: number }>(
          `SELECT l.name, r.rank, r.before, r.after FROM prep_ratings r JOIN learners l ON l.org_id = r.org_id AND l.id = r.learner_id
            WHERE r.org_id = $1 AND r.contest_id = $2 ORDER BY r.rank, l.name LIMIT $3`,
          [orgId, contestId, limit],
        )
      ).map((r) => ({ name: r.name, rank: Number(r.rank), before: Number(r.before), after: Number(r.after) })),
    );
  }

  /** How many learners stand in each band of `width`, by their latest rating: counts, no one named. */
  async spread(orgId: OrgId, width: number): Promise<readonly { readonly from: number; readonly learners: number }[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ from: number; learners: string }>(
          `SELECT (x.after / $2) * $2 AS "from", count(*) AS learners FROM (
             SELECT DISTINCT ON (learner_id) learner_id, after FROM prep_ratings WHERE org_id = $1 ORDER BY learner_id, rated_at DESC, contest_id DESC) x
            GROUP BY 1 ORDER BY 1`,
          [orgId, width],
        )
      ).map((r) => ({ from: Number(r.from), learners: Number(r.learners) })),
    );
  }

  // --- once a contest is over ------------------------------------------------------------------------------------------

  /** Every contest of both kinds that has ended (a proctored one: whose state says so), newest first. */
  async over(orgId: OrgId, now: Date, limit = 200): Promise<readonly StaffContestAfter[]> {
    return this.#staff(orgId, (tx) => readContests(tx, orgId, `over`, [now], limit));
  }

  /** One contest of a kind, by id or by the slug learners have; null when there is none. In any state. */
  async one(orgId: OrgId, kind: ContestKind, key: { readonly id: string } | { readonly slug: string }): Promise<StaffContestAfter | null> {
    const rows = await this.#staff(orgId, (tx) => readContests(tx, orgId, kind, ["id" in key ? key.id : null, "slug" in key ? key.slug : null], 1));
    return rows[0] ?? null;
  }

  /** A proctored contest's letters, points and names (the contest's own copy), in order. Never its tests. */
  async letters(orgId: OrgId, contestId: string): Promise<readonly { readonly letter: string; readonly points: number; readonly problemId: string | null; readonly title: string | null }[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ letter: string; points: number; source_problem_id: string | null; title: string | null }>(
          `SELECT letter, points, source_problem_id, text_hi_latn->>'title' AS title FROM exam_contest_problems WHERE org_id = $1 AND contest_id = $2 ORDER BY position, letter`,
          [orgId, contestId],
        )
      ).map((r) => ({ letter: r.letter, points: Number(r.points), problemId: r.source_problem_id, title: r.title })),
    );
  }

  async problems(orgId: OrgId, ids: readonly string[]): Promise<ReadonlyMap<string, AfterProblem>> {
    if (ids.length === 0) return new Map();
    return this.#staff(orgId, async (tx) =>
      new Map(
        (
          await tx.query<{ id: string; slug: string; title: string; difficulty: AfterProblem["difficulty"]; published: boolean; has_editorial: boolean }>(
            `SELECT id, slug, title, difficulty, published, editorial <> '' AS has_editorial FROM practice_problems WHERE org_id = $1 AND id = ANY($2::text[])`,
            [orgId, [...ids]],
          )
        ).map((r) => [r.id, { id: r.id, slug: r.slug, title: r.title, difficulty: r.difficulty, published: r.published, hasEditorial: r.has_editorial }]),
      ),
    );
  }

  /** The titles of contests, not over yet, that have one of these problems, a copied multiple-choice question too: showing it would give it away. */
  async inUse(orgId: OrgId, ids: readonly string[], now: Date): Promise<readonly string[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ title: string }>(
          `SELECT DISTINCT title FROM (
             SELECT c.title FROM exam_contest_problems p JOIN exam_contests c ON c.org_id = p.org_id AND c.id = p.contest_id
              WHERE p.org_id = $1 AND p.source_problem_id = ANY($2::text[]) AND c.state IN ('draft', 'scheduled', 'live')
             UNION ALL SELECT c.title FROM learn_contest_mcq_sources m JOIN exam_contests c ON c.org_id = m.org_id AND c.id = m.contest_id
              WHERE m.org_id = $1 AND m.problem_id = ANY($2::text[]) AND c.state IN ('draft', 'scheduled', 'live')
             UNION ALL SELECT title FROM contests WHERE org_id = $1 AND problem_ids && $2::text[] AND ends_at > $3) x ORDER BY title LIMIT 5`,
          [orgId, [...ids], now],
        )
      ).map((r) => r.title),
    );
  }

  /** Show the contest's problems in practice, editorials with them, and say it is released: together or not at all. How many were hidden until now. */
  async release(orgId: OrgId, kind: ContestKind, contestId: string, ids: readonly string[], by: string, at: Date): Promise<number> {
    return this.#staff(orgId, async (tx) => {
      const before = await tx.query(`SELECT 1 FROM learn_contest_after WHERE org_id = $1 AND kind = $2 AND contest_id = $3 AND released_at IS NOT NULL`, [orgId, kind, contestId]);
      const shown = await tx.query(`UPDATE practice_problems SET published = true, updated_at = $3 WHERE org_id = $1 AND id = ANY($2::text[]) AND NOT published AND NOT reserved RETURNING id`, [orgId, [...ids], at]);
      await tx.query(
        `INSERT INTO learn_contest_after (org_id, kind, contest_id, released_at, released_by) VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (org_id, kind, contest_id) DO UPDATE SET released_at = coalesce(learn_contest_after.released_at, excluded.released_at),
           released_by = coalesce(learn_contest_after.released_by, excluded.released_by), updated_at = now()`,
        [orgId, kind, contestId, at, by],
      );
      // Those who took part are told, once, and only when there is an editorial to read.
      const [out] = before.length > 0 ? [] : await tx.query(`SELECT 1 FROM practice_problems WHERE org_id = $1 AND id = ANY($2::text[]) AND btrim(editorial) <> '' LIMIT 1`, [orgId, [...ids]]);
      if (out !== undefined) {
        const took = await tx.query<{ learner_id: string }>(
          kind === "proctored"
            ? `SELECT learner_id FROM contest_registrations WHERE org_id = $1 AND contest_id = $2 AND attempt_id IS NOT NULL AND state = 'registered'`
            : `SELECT DISTINCT learner_id FROM practice_submissions WHERE org_id = $1 AND contest_id = $2`,
          [orgId, contestId],
        );
        await tellLearners(tx, orgId, took.map((r) => r.learner_id), { id: `editorial:${kind}:${contestId}`, kind: "editorials", about: kind, refId: contestId }, at);
      }
      return shown.length;
    });
  }

  async setRuns(orgId: OrgId, kind: ContestKind, contestId: string, open: boolean): Promise<void> {
    await this.#staff(orgId, (tx) =>
      tx.query(
        `INSERT INTO learn_contest_after (org_id, kind, contest_id, runs_open) VALUES ($1, $2, $3, $4)
         ON CONFLICT (org_id, kind, contest_id) DO UPDATE SET runs_open = excluded.runs_open, updated_at = now()`,
        [orgId, kind, contestId, open],
      ),
    );
  }

  /** The released problems of a proctored contest, by letter: the practice page each opened as. Empty until released. */
  async releasedLetters(orgId: OrgId, contestId: string): Promise<ReadonlyMap<string, string>> {
    return this.#staff(orgId, async (tx) =>
      new Map(
        (
          await tx.query<{ letter: string; slug: string }>(
            `SELECT p.letter, q.slug FROM exam_contest_problems p
               JOIN learn_contest_after a ON a.org_id = p.org_id AND a.kind = 'proctored' AND a.contest_id = p.contest_id AND a.released_at IS NOT NULL
               JOIN practice_problems q ON q.org_id = p.org_id AND q.id = p.source_problem_id AND q.published
              WHERE p.org_id = $1 AND p.contest_id = $2`,
            [orgId, contestId],
          )
        ).map((r) => [r.letter, r.slug]),
      ),
    );
  }

  // --- the one list ------------------------------------------------------------------------------------------------------

  /** The site's practice contests, each with how many took part and whether this learner did. */
  async practiceContests(orgId: OrgId, learnerId: string | null): Promise<readonly { readonly id: string; readonly slug: string; readonly title: string; readonly startsAt: string; readonly endsAt: string; readonly problems: number; readonly took: number; readonly mine: boolean }[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ id: string; slug: string; title: string; starts_at: string | Date; ends_at: string | Date; problems: number; took: string; mine: boolean | null }>(
          `SELECT c.id, c.slug, c.title, c.starts_at, c.ends_at, cardinality(c.problem_ids) AS problems, coalesce(s.took, 0) AS took, s.mine
             FROM contests c LEFT JOIN (
               SELECT contest_id, count(DISTINCT learner_id) AS took, bool_or(learner_id = $2) AS mine FROM practice_submissions
                WHERE org_id = $1 AND contest_id IS NOT NULL GROUP BY contest_id) s ON s.contest_id = c.id
            WHERE c.org_id = $1 ORDER BY c.starts_at DESC LIMIT 200`,
          [orgId, learnerId],
        )
      ).map((r) => ({ id: r.id, slug: r.slug, title: r.title, startsAt: iso(r.starts_at), endsAt: iso(r.ends_at), problems: Number(r.problems), took: Number(r.took), mine: r.mine === true })),
    );
  }

  /** What is open after each contest that has a row, by `kind:slug`. */
  async afters(orgId: OrgId): Promise<ReadonlyMap<string, ContestAfter>> {
    return this.#staff(orgId, async (tx) =>
      new Map(
        (
          await tx.query<AfterSql & { kind: ContestKind; slug: string }>(
            `SELECT a.kind, coalesce(e.slug, c.slug) AS slug, ${AFTER} FROM learn_contest_after a
               LEFT JOIN exam_contests e ON a.kind = 'proctored' AND e.org_id = a.org_id AND e.id = a.contest_id
               LEFT JOIN contests c ON a.kind = 'practice' AND c.org_id = a.org_id AND c.id = a.contest_id
              WHERE a.org_id = $1`,
            [orgId],
          )
        ).map((r) => [`${r.kind}:${r.slug}`, toAfter(r)]),
      ),
    );
  }

  // --- runs ----------------------------------------------------------------------------------------------------------------

  /** Start a run: one whose clock has run out is closed first; `RunOpen` while another is under way. */
  async startRun(orgId: OrgId, learnerId: string, kind: ContestKind, contestId: string, minutes: number, at: Date): Promise<ContestRun> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) => {
      await tx.query(`UPDATE learn_contest_runs SET finished_at = ends_at WHERE org_id = $1 AND learner_id = $2 AND finished_at IS NULL AND ends_at <= $3`, [orgId, learnerId, at]);
      const [row] = await tx.query<RunSql>(
        `INSERT INTO learn_contest_runs (org_id, id, learner_id, kind, contest_id, started_at, ends_at) VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (org_id, learner_id) WHERE finished_at IS NULL DO NOTHING RETURNING ${RUN}`,
        [orgId, this.#newId(), learnerId, kind, contestId, at, new Date(at.getTime() + minutes * 60_000)],
      );
      if (row === undefined) throw new RunOpen();
      return toRun(row);
    });
  }

  /** End the learner's own run now; ending it twice changes nothing. Null when it is not theirs. */
  async finishRun(orgId: OrgId, learnerId: string, id: string, at: Date): Promise<ContestRun | null> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) => {
      const [row] = await tx.query<RunSql>(
        `UPDATE learn_contest_runs SET finished_at = coalesce(finished_at, least(ends_at, greatest(started_at, $4::timestamptz))) WHERE org_id = $1 AND learner_id = $2 AND id = $3 RETURNING ${RUN}`,
        [orgId, learnerId, id, at],
      );
      return row === undefined ? null : toRun(row);
    });
  }

  /** The learner's runs, newest first: of one contest, or every one still under way. */
  async runs(orgId: OrgId, learnerId: string, of: { readonly kind: ContestKind; readonly contestId: string } | null, now: Date): Promise<readonly ContestRun[]> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) =>
      (
        await tx.query<RunSql>(
          `SELECT ${RUN} FROM learn_contest_runs WHERE org_id = $1 AND learner_id = $2
              AND CASE WHEN $3::text IS NULL THEN finished_at IS NULL AND ends_at > $5 ELSE kind = $3 AND contest_id = $4 END
            ORDER BY started_at DESC LIMIT 20`,
          [orgId, learnerId, of?.kind ?? null, of?.contestId ?? null, now],
        )
      ).map(toRun),
    );
  }

  /** The learner's submissions on these problems since a time, oldest first: what a run counts. Never the code. */
  async submissionsSince(orgId: OrgId, learnerId: string, problemIds: readonly string[], since: string): Promise<readonly { readonly problemId: string; readonly status: string; readonly at: number }[]> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) =>
      (
        await tx.query<{ problem_id: string; status: string; created_at: string | Date }>(
          `SELECT problem_id, status, created_at FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND problem_id = ANY($3::text[]) AND created_at >= $4 ORDER BY created_at LIMIT 5000`,
          [orgId, learnerId, [...problemIds], since],
        )
      ).map((r) => ({ problemId: r.problem_id, status: r.status, at: new Date(r.created_at).getTime() })),
    );
  }
}

async function readHistory(tx: SqlExecutor, orgId: OrgId, learnerId: string) {
  return (
    await tx.query<{ contest_id: string; proctored: boolean; slug: string; title: string; rank: number; field: string; before: number; after: number; rated_at: string | Date }>(HISTORY, [orgId, learnerId])
  ).map((r) => ({
    contestId: r.contest_id,
    kind: (r.proctored ? "proctored" : "practice") as ContestKind,
    slug: r.slug,
    title: r.title,
    rank: Number(r.rank),
    field: Number(r.field),
    before: Number(r.before),
    after: Number(r.after),
    at: iso(r.rated_at),
  }));
}

/** Contests of both kinds as one shape. `which`: every one that is over ($2 now), or one kind's by id ($2) or slug ($3). */
async function readContests(tx: SqlExecutor, orgId: OrgId, which: "over" | ContestKind, params: readonly unknown[], limit: number): Promise<readonly StaffContestAfter[]> {
  const proctored = `SELECT 'proctored' AS kind, c.id, c.slug, c.title, c.starts_at, c.ends_at, c.state, c.rated,
           ARRAY(SELECT p.source_problem_id FROM exam_contest_problems p WHERE p.org_id = c.org_id AND p.contest_id = c.id ORDER BY p.position, p.letter) AS problem_ids, ${AFTER}
      FROM exam_contests c LEFT JOIN learn_contest_after a ON a.org_id = c.org_id AND a.kind = 'proctored' AND a.contest_id = c.id WHERE c.org_id = $1`;
  const practice = `SELECT 'practice' AS kind, c.id, c.slug, c.title, c.starts_at, c.ends_at, 'published' AS state, true AS rated, c.problem_ids, ${AFTER}
      FROM contests c LEFT JOIN learn_contest_after a ON a.org_id = c.org_id AND a.kind = 'practice' AND a.contest_id = c.id WHERE c.org_id = $1`;
  const by = " AND ($2::text IS NULL OR c.id = $2) AND ($3::text IS NULL OR c.slug = $3)";
  const from = which === "over" ? `${proctored} AND c.state IN ('ended', 'reviewing', 'published') UNION ALL ${practice} AND c.ends_at <= $2` : `${which === "proctored" ? proctored : practice}${by}`;
  const rows = await tx.query<AfterSql & { kind: ContestKind; id: string; slug: string; title: string; starts_at: string | Date; ends_at: string | Date; state: string; rated: boolean; problem_ids: (string | null)[] }>(
    `SELECT * FROM (${from}) x ORDER BY starts_at DESC, id LIMIT ${limit}`,
    [orgId, ...params],
  );
  return rows.map((r) => ({ kind: r.kind, id: r.id, slug: r.slug, title: r.title, startsAt: iso(r.starts_at), endsAt: iso(r.ends_at), state: r.state, rated: r.rated, problemIds: r.problem_ids, ...toAfter(r) }));
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_CONTESTS_DATA: LearnerDataPart = {
  key: "contests",
  // Their ratings go with prep_erase_study (0054), in eraseLearner's own transaction.
  erase: (tx, orgId, learnerId) => tx.query(`DELETE FROM learn_contest_runs WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]),
  read: async (tx, orgId, learnerId) => {
    const runs = (await tx.query<RunSql & { title: string | null }>(
      `SELECT r.id, r.kind, r.contest_id, r.started_at, r.ends_at, r.finished_at, coalesce(e.title, c.title) AS title FROM learn_contest_runs r
         LEFT JOIN exam_contests e ON r.kind = 'proctored' AND e.org_id = r.org_id AND e.id = r.contest_id
         LEFT JOIN contests c ON r.kind = 'practice' AND c.org_id = r.org_id AND c.id = r.contest_id
        WHERE r.org_id = $1 AND r.learner_id = $2 ORDER BY r.started_at`,
      [orgId, learnerId],
    )).map((r) => ({ contest: r.title ?? "", kind: r.kind, startedAt: iso(r.started_at), endsAt: iso(r.ends_at), finishedAt: isoOrNull(r.finished_at) }));
    const rating = (await readHistory(tx, orgId, learnerId)).map(({ contestId: _, ...r }) => r);
    return runs.length === 0 && rating.length === 0 ? null : { runs, rating };
  },
};
