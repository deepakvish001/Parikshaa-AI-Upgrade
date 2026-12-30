import { createHash, randomBytes } from "node:crypto";
import { REVISION_GAP_DAYS, type BoardMemberRow, type BoardWork, type OrgId, type SocialSettings } from "@parikshaa/core";
import { CODE_PROBLEM_SQL, learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import type { SqlExecutor } from "./sql.js";
import { recountReplies } from "./learn-discussion-store.js";

export * from "./learn-discussion-store.js";

/**
 * Leaderboard and discussion (TP2): its tables (migration 0102). Lane B's own file (docs/learn/launch/tp-all/SEAM.md): the settings and the
 * leaderboard; the discussion's posts are in learn-discussion-store.ts. Every read and write runs in
 * `learnScoped` (learn-catalog-store.ts), in the staff scope: who may see what is in each query, since row-level
 * security lets a learner read only their own.
 */

export interface StoredSocialSettings extends SocialSettings {
  readonly version: number;
  readonly updatedBy: string | null;
  readonly updatedAt: string | null;
}

export interface BoardMember {
  readonly name: string;
  readonly nameChangedAt: string;
  readonly renameAsked: boolean;
  readonly joinedAt: string;
  /** They left: `name` is then no name of theirs, and the row is kept for the hide or for the date of their last name. */
  readonly left: boolean;
  readonly hiddenReason: string | null;
  /** The version of the words they agreed to. */
  readonly noticeVersion: number;
}

/** A place on the board by contest rating; the learner's id is for the server alone. */
export interface RatingPlace {
  readonly learnerId: string;
  readonly rank: number;
  readonly name: string;
  readonly rating: number;
  readonly change: number;
  readonly contests: number;
}

/** A place on the board: the learner's id for the server alone, to mark their own row. */
export interface BoardPlace {
  readonly learnerId: string;
  readonly rank: number;
  readonly name: string;
  readonly points: number;
  readonly days: number;
}

/** Most places worked out for a period; a rank past it is not shown. */
export const BOARD_PLACES = 1000;

/** `other_name`: they left within the days in which a name may not change, and this is not the name they had. */
export type JoinRefusal = "age_locked" | "name_taken" | "too_soon" | "other_name";

const iso = (at: string | Date): string => new Date(at).toISOString();
const dayOf = (at: string | Date): string => (at instanceof Date ? at.toISOString() : String(at)).slice(0, 10);

/** Who has said in a contest's registration that they are under 18 (`l` the learner's id). */
const UNDER_18 = (org: string, l: string) => `EXISTS (SELECT 1 FROM contest_registrations r WHERE r.org_id = ${org} AND r.learner_id = ${l} AND NOT r.adult_declared)`;
/** The one rule for who others may see on the board (`m` its row, `l` the account's): TP2-PLAN §8.3. */
export const BOARD_SHOWN = `m.hidden_at IS NULL AND m.left_at IS NULL AND l.erased_at IS NULL AND NOT ${UNDER_18("m.org_id", "m.learner_id")}`;
/** Whether a row someone left is still needed (`m` its row; `$days` the days in which a name may not change; `$now` the moment). */
const STILL_HELD = (now: string, days: string) => `(m.hidden_at IS NOT NULL OR greatest(m.name_changed_at, m.rename_asked_at) > ${now}::timestamptz - ${days}::int * interval '1 day')`;
/** The name of one who left, as their row keeps it: enough to tell it from another, and not a name anyone can read. */
const leftKey = (orgId: string, learnerId: string, key: string): string => createHash("sha256").update(JSON.stringify(["board-name", orgId, learnerId, key]), "utf8").digest("hex");
export const BOARD_FROM = `learn_board_members m JOIN learners l ON l.id = m.learner_id AND l.org_id = m.org_id`;

export class LearnSocialStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.sql = sql;
  }

  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.sql, { orgId, actor: "staff" }, fn);
  }

  // --- settings ----------------------------------------------------------------------------------------------------

  /** The site's settings, or null while staff have saved none. */
  settings(orgId: OrgId): Promise<StoredSocialSettings | null> {
    return this.#staff(orgId, async (tx) => {
      const [r] = await tx.query<{ min_members: number; read_only: boolean; house_rules: string; version: number; updated_by: string; updated_at: string | Date }>(
        `SELECT min_members, read_only, house_rules, version, updated_by, updated_at FROM learn_social_settings WHERE org_id = $1`,
        [orgId],
      );
      return r === undefined ? null : { minMembers: r.min_members, readOnly: r.read_only, houseRules: r.house_rules, version: r.version, updatedBy: r.updated_by, updatedAt: iso(r.updated_at) };
    });
  }

  /** Saves them over the version that was read (0: none yet); false when someone else saved since. */
  saveSettings(orgId: OrgId, s: SocialSettings, version: number, by: string): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const rows =
        version === 0
          ? await tx.query(
              `INSERT INTO learn_social_settings (org_id, min_members, read_only, house_rules, updated_by) VALUES ($1, $2, $3, $4, $5)
               ON CONFLICT (org_id) DO NOTHING RETURNING org_id`,
              [orgId, s.minMembers, s.readOnly, s.houseRules, by],
            )
          : await tx.query(
              `UPDATE learn_social_settings SET min_members = $2, read_only = $3, house_rules = $4, updated_by = $5, updated_at = now(), version = version + 1
                WHERE org_id = $1 AND version = $6 RETURNING org_id`,
              [orgId, s.minMembers, s.readOnly, s.houseRules, by, version],
            );
      return rows.length > 0;
    });
  }

  // --- the leaderboard ---------------------------------------------------------------------------------------------

  /** Whether a learner is on the board or was (their row is kept while a moderator's hide stands): one read by primary key, after every step. */
  joined(orgId: OrgId, learnerId: string): Promise<boolean> {
    return this.#staff(orgId, async (tx) => (await tx.query(`SELECT 1 FROM learn_board_members WHERE org_id = $1 AND learner_id = $2 AND left_at IS NULL`, [orgId, learnerId])).length > 0);
  }

  member(orgId: OrgId, learnerId: string): Promise<BoardMember | null> {
    return this.#staff(orgId, async (tx) => {
      const [r] = await tx.query<{ name: string; name_changed_at: string | Date; rename_asked_at: string | Date | null; joined_at: string | Date; left_at: string | Date | null; hidden_reason: string | null; notice_version: number }>(
        `SELECT name, name_changed_at, rename_asked_at, joined_at, left_at, hidden_reason, notice_version FROM learn_board_members WHERE org_id = $1 AND learner_id = $2`,
        [orgId, learnerId],
      );
      return r === undefined
        ? null
        : { name: r.name, nameChangedAt: iso(r.name_changed_at), renameAsked: r.rename_asked_at !== null, joinedAt: iso(r.joined_at), left: r.left_at !== null, hiddenReason: r.hidden_reason, noticeVersion: Number(r.notice_version) };
    });
  }

  /** Whether a contest's registration says the learner is under 18. */
  underAge(orgId: OrgId, learnerId: string): Promise<boolean> {
    return this.#staff(orgId, async (tx) => (await tx.query<{ yes: boolean }>(`SELECT ${UNDER_18("$1", "$2")} AS yes`, [orgId, learnerId]))[0]!.yes);
  }

  /**
   * Joins the board, or changes the name on it. The name is checked already (core `boardNameProblem`). `too_soon`:
   * the name changed within `renameDays` and no moderator asked for another; `other_name`: the same for one who left
   * and comes back. A moderator's hide stays as it was, and one who is hidden may come back under a better name.
   */
  async join(orgId: OrgId, learnerId: string, name: string, key: string, noticeVersion: number, now: Date, renameDays: number): Promise<JoinRefusal | "joined" | "renamed" | "same"> {
    try {
      return await this.#staff(orgId, async (tx) => {
        await tx.query(`SELECT 1 FROM learners WHERE org_id = $1 AND id = $2 FOR NO KEY UPDATE`, [orgId, learnerId]);
        if ((await tx.query<{ yes: boolean }>(`SELECT ${UNDER_18("$1", "$2")} AS yes`, [orgId, learnerId]))[0]!.yes) return "age_locked";
        const [was] = await tx.query<{ name: string; name_changed_at: string | Date; rename_asked_at: string | Date | null; left_at: string | Date | null; left_key: string | null; hidden: boolean }>(
          `SELECT name, name_changed_at, rename_asked_at, left_at, left_key, hidden_at IS NOT NULL AS hidden FROM learn_board_members WHERE org_id = $1 AND learner_id = $2 FOR UPDATE`,
          [orgId, learnerId],
        );
        const soon = was !== undefined && was.rename_asked_at === null && now.getTime() - Date.parse(iso(was.name_changed_at)) < renameDays * 86_400_000;
        if (was === undefined || was.left_at !== null) {
          // The name they had, from what is kept of it: then its date, and a moderator's wish for another, stay as they were.
          const same = was !== undefined && was.left_key === leftKey(orgId, learnerId, key);
          if (soon && !same && !was!.hidden) return "other_name";
          if (same && (await tx.query(`SELECT 1 FROM learn_board_members WHERE org_id = $1 AND name_key = $2 AND learner_id <> $3`, [orgId, key, learnerId])).length > 0) {
            // Someone took it since: they are not held to a name they cannot have.
            await tx.query(`DELETE FROM learn_board_members WHERE org_id = $1 AND learner_id = $2 AND hidden_at IS NULL`, [orgId, learnerId]);
            return "name_taken";
          }
          await tx.query(
            `INSERT INTO learn_board_members AS m (org_id, learner_id, name, name_key, name_changed_at, adult_at, notice_version, joined_at) VALUES ($1, $2, $3, $4, $5, $5, $6, $5)
             ON CONFLICT (org_id, learner_id) DO UPDATE SET name = EXCLUDED.name, name_key = EXCLUDED.name_key,
               name_changed_at = CASE WHEN $7 THEN m.name_changed_at ELSE EXCLUDED.name_changed_at END, rename_asked_at = CASE WHEN $7 THEN m.rename_asked_at END,
               adult_at = EXCLUDED.adult_at, notice_version = EXCLUDED.notice_version, joined_at = EXCLUDED.joined_at, left_at = NULL, left_key = NULL`,
            [orgId, learnerId, name, key, now.toISOString(), noticeVersion, same],
          );
          return "joined";
        }
        if (was.name === name) {
          // The same name with newer words agreed to: what others may see of them follows.
          await tx.query(`UPDATE learn_board_members SET notice_version = $3 WHERE org_id = $1 AND learner_id = $2 AND notice_version < $3`, [orgId, learnerId, noticeVersion]);
          return "same";
        }
        if (soon) return "too_soon";
        await tx.query(`UPDATE learn_board_members SET name = $3, name_key = $4, name_changed_at = $5, rename_asked_at = NULL, notice_version = greatest(notice_version, $6) WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId, name, key, now.toISOString(), noticeVersion]);
        return "renamed";
      });
    } catch (error) {
      if (/learn_board_members_name_idx/.test(error instanceof Error ? error.message : String(error))) return "name_taken";
      throw error;
    }
  }

  /**
   * Off the board: the name and the points go at once. The row goes too, unless joining again would undo a
   * moderator's hide or get around `renameDays`: then it stays without either, `tidy` deletes it when neither needs it.
   */
  leave(orgId: OrgId, learnerId: string, now: Date, renameDays: number): Promise<void> {
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT 1 FROM learners WHERE org_id = $1 AND id = $2 FOR NO KEY UPDATE`, [orgId, learnerId]);
      await tx.query(`DELETE FROM learn_board_members m WHERE m.org_id = $1 AND m.learner_id = $2 AND NOT ${STILL_HELD("$3", "$4")}`, [orgId, learnerId, now.toISOString(), renameDays]);
      await tx.query(`DELETE FROM learn_board_points WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      const [kept] = await tx.query<{ name_key: string }>(`SELECT name_key FROM learn_board_members WHERE org_id = $1 AND learner_id = $2 AND left_at IS NULL FOR UPDATE`, [orgId, learnerId]);
      if (kept !== undefined) {
        await tx.query(`UPDATE learn_board_members SET name = 'Learner', name_key = learner_id, left_at = $3, left_key = $4 WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId, now.toISOString(), leftKey(orgId, learnerId, kept.name_key)]);
      }
    });
  }

  /**
   * Works out a member's points of each day from `from` to `to` again and keeps them: `points` gives the days with any.
   * The member's row is locked before their work is read, so of two steps at once the later one reads all the earlier
   * one saw, and no older total is written over a newer one. Nothing for one who is not on the board.
   */
  workOut(orgId: OrgId, learnerId: string, from: string, to: string, points: (work: BoardWork) => ReadonlyMap<string, number>): Promise<void> {
    return this.#staff(orgId, async (tx) => {
      const on = await tx.query(`SELECT 1 FROM learn_board_members WHERE org_id = $1 AND learner_id = $2 AND left_at IS NULL FOR UPDATE`, [orgId, learnerId]);
      if (on.length > 0) await this.#setPoints(tx, orgId, learnerId, from, to, points(await this.#work(tx, orgId, learnerId, from, to)));
    });
  }

  /**
   * What a learner did that may give points from `from` to `to` (days in India): their accepted answers to each problem
   * they had accepted in those days, the lessons they finished in them, and the problems of those days. An answer less
   * than a week after the one before it gives nothing (core `boardPoints`) and stays in the database, however many there are.
   */
  async #work(tx: SqlExecutor, orgId: OrgId, learnerId: string, from: string, to: string): Promise<BoardWork> {
    const since = `($3::date::timestamp AT TIME ZONE 'Asia/Kolkata')`;
    const until = `(($4::date + 1)::timestamp AT TIME ZONE 'Asia/Kolkata')`;
    const passed = await tx.query<{ problem_id: string; at: (string | Date)[] }>(
      `SELECT a.problem_id, array_agg(a.created_at ORDER BY a.created_at) AS at
         FROM (SELECT s.problem_id, s.created_at, lag(s.created_at) OVER (PARTITION BY s.problem_id ORDER BY s.created_at) AS before
                 FROM practice_submissions s
                WHERE s.org_id = $1 AND s.learner_id = $2 AND s.status = 'passed' AND s.created_at < ${until}
                  AND s.problem_id IN (SELECT x.problem_id FROM practice_submissions x
                                        WHERE x.org_id = $1 AND x.learner_id = $2 AND x.status = 'passed' AND x.created_at >= ${since} AND x.created_at < ${until})) a
        WHERE a.before IS NULL OR a.created_at - a.before >= $5::int * interval '1 day'
        GROUP BY a.problem_id`,
      [orgId, learnerId, from, to, REVISION_GAP_DAYS],
    );
    const problems = new Map(
      passed.length === 0
        ? []
        : (
            await tx.query<{ id: string; difficulty: "easy" | "medium" | "hard"; code: boolean }>(`SELECT p.id, p.difficulty, ${CODE_PROBLEM_SQL("p")} AS code FROM practice_problems p WHERE p.org_id = $1 AND p.id = ANY($2::text[])`, [
              orgId,
              passed.map((p) => p.problem_id),
            ])
          ).map((p) => [p.id, p]),
    );
    const lessons = await tx.query<{ done_at: string | Date }>(`SELECT done_at FROM prep_lessons_done WHERE org_id = $1 AND learner_id = $2 AND done_at >= ${since} AND done_at < ${until}`, [orgId, learnerId, from, to]);
    const potd = await tx.query<{ day: string | Date; problem_id: string }>(`SELECT day::text AS day, problem_id FROM prep_potd WHERE org_id = $1 AND day BETWEEN $2::date AND $3::date`, [orgId, from, to]);
    return {
      solves: passed.flatMap((p) => {
        const about = problems.get(p.problem_id);
        return about === undefined ? [] : [{ problemId: p.problem_id, difficulty: about.difficulty, code: about.code, passedAt: p.at.map(iso) }];
      }),
      lessons: lessons.map((l) => iso(l.done_at)),
      potd: Object.fromEntries(potd.map((p) => [dayOf(p.day), p.problem_id])),
    };
  }

  async #setPoints(tx: SqlExecutor, orgId: OrgId, learnerId: string, from: string, to: string, points: ReadonlyMap<string, number>): Promise<void> {
    const days = [...points.keys()];
    await tx.query(`DELETE FROM learn_board_points WHERE org_id = $1 AND learner_id = $2 AND day BETWEEN $3::date AND $4::date AND NOT (day = ANY($5::date[]))`, [orgId, learnerId, from, to, days]);
    if (days.length > 0) {
      await tx.query(
        `INSERT INTO learn_board_points (org_id, learner_id, day, points) SELECT $1, $2, d, p FROM unnest($3::date[], $4::smallint[]) AS x(d, p)
         ON CONFLICT (org_id, learner_id, day) DO UPDATE SET points = EXCLUDED.points`,
        [orgId, learnerId, days, [...points.values()]],
      );
    }
  }

  /** A period's places, best first, and how many members others may see at all. Every condition of who appears is here. */
  places(orgId: OrgId, from: string, to: string): Promise<{ readonly members: number; readonly places: readonly BoardPlace[] }> {
    return this.#staff(orgId, async (tx) => {
      const [n] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM ${BOARD_FROM} WHERE m.org_id = $1 AND ${BOARD_SHOWN}`, [orgId]);
      const rows = await tx.query<{ learner_id: string; name: string; points: number; days: number; rank: number }>(
        `WITH p AS (SELECT learner_id, sum(points)::int AS points, count(*)::int AS days FROM learn_board_points WHERE org_id = $1 AND day BETWEEN $2::date AND $3::date GROUP BY learner_id)
         SELECT m.learner_id, m.name, p.points, p.days, (rank() OVER (ORDER BY p.points DESC, p.days DESC))::int AS rank
           FROM p JOIN ${BOARD_FROM} ON m.org_id = $1 AND m.learner_id = p.learner_id
          WHERE ${BOARD_SHOWN} ORDER BY rank, m.name_key LIMIT ${BOARD_PLACES}`,
        [orgId, from, to],
      );
      return { members: n?.n ?? 0, places: rows.map((r) => ({ learnerId: r.learner_id, rank: r.rank, name: r.name, points: r.points, days: r.days })) };
    });
  }

  /** The places by contest rating, best first, and how many are on it: members who agreed to words of at least `notice` and have a rating. */
  ratingPlaces(orgId: OrgId, notice: number): Promise<{ readonly people: number; readonly places: readonly RatingPlace[] }> {
    return this.#staff(orgId, async (tx) => {
      // The count is over every place, before the limit cuts the list.
      const rows = await tx.query<{ learner_id: string; name: string; rating: number; change: number; contests: string; rank: string; people: string }>(
        `SELECT m.learner_id, m.name, r.rating, r.change, r.contests, rank() OVER (ORDER BY r.rating DESC) AS rank, count(*) OVER () AS people
           FROM ${BOARD_FROM} CROSS JOIN LATERAL (
             SELECT x.after AS rating, x.after - x.before AS change, count(*) OVER () AS contests FROM prep_ratings x
              WHERE x.org_id = m.org_id AND x.learner_id = m.learner_id ORDER BY x.rated_at DESC, x.contest_id DESC LIMIT 1) r
          WHERE m.org_id = $1 AND m.notice_version >= $2 AND ${BOARD_SHOWN} ORDER BY rank, m.name_key LIMIT ${BOARD_PLACES}`,
        [orgId, notice],
      );
      return { people: Number(rows[0]?.people ?? 0), places: rows.map((r) => ({ learnerId: r.learner_id, rank: Number(r.rank), name: r.name, rating: Number(r.rating), change: Number(r.change), contests: Number(r.contests) })) };
    });
  }

  /** A learner's own rating, the last contest's; null before their first. */
  ownRating(orgId: OrgId, learnerId: string): Promise<{ readonly rating: number; readonly contests: number } | null> {
    return this.#staff(orgId, async (tx) => {
      const [r] = await tx.query<{ rating: number; contests: string }>(`SELECT after AS rating, count(*) OVER () AS contests FROM prep_ratings WHERE org_id = $1 AND learner_id = $2 ORDER BY rated_at DESC, contest_id DESC LIMIT 1`, [orgId, learnerId]);
      return r === undefined ? null : { rating: Number(r.rating), contests: Number(r.contests) };
    });
  }

  /** A learner's own points of a period. */
  ownPoints(orgId: OrgId, learnerId: string, from: string, to: string): Promise<{ readonly points: number; readonly days: number }> {
    return this.#staff(orgId, async (tx) => {
      const [r] = await tx.query<{ points: number; days: number }>(
        `SELECT coalesce(sum(points), 0)::int AS points, count(*)::int AS days FROM learn_board_points WHERE org_id = $1 AND learner_id = $2 AND day BETWEEN $3::date AND $4::date`,
        [orgId, learnerId, from, to],
      );
      return r ?? { points: 0, days: 0 };
    });
  }

  /** Staff's list of who joined, by board name: `after` is the last one's key. */
  members(orgId: OrgId, options: { readonly q?: string; readonly after?: string; readonly limit: number; readonly from: string; readonly to: string }): Promise<{ readonly members: readonly BoardMemberRow[]; readonly next: string | null }> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<{
        learner_id: string; name: string; name_key: string; account: string; points: number; joined_at: string | Date; left_at: string | Date | null; hidden_at: string | Date | null; hidden_by: string | null; hidden_reason: string | null; asked: boolean; under: boolean;
      }>(
        `SELECT m.learner_id, m.name, m.name_key, l.name AS account, m.joined_at, m.left_at, m.hidden_at, m.hidden_by, m.hidden_reason, m.rename_asked_at IS NOT NULL AS asked,
                ${UNDER_18("m.org_id", "m.learner_id")} AS under,
                (SELECT coalesce(sum(points), 0)::int FROM learn_board_points p WHERE p.org_id = m.org_id AND p.learner_id = m.learner_id AND p.day BETWEEN $4::date AND $5::date) AS points
           FROM ${BOARD_FROM}
          WHERE m.org_id = $1 AND l.erased_at IS NULL AND (m.left_at IS NULL OR m.hidden_at IS NOT NULL) AND ($2::text IS NULL OR strpos(lower(m.name), lower($2)) > 0 OR strpos(lower(l.name), lower($2)) > 0) AND ($3::text IS NULL OR m.name_key > $3)
          ORDER BY m.name_key LIMIT $6`,
        [orgId, options.q ?? null, options.after ?? null, options.from, options.to, options.limit + 1],
      );
      const page = rows.slice(0, options.limit);
      return {
        members: page.map((r) => ({
          learnerId: r.learner_id,
          name: r.name,
          learner: r.account,
          points: r.points,
          joinedAt: iso(r.joined_at),
          state: r.left_at !== null ? "left" : r.hidden_at !== null ? "hidden" : r.under ? "under_18" : "shown",
          hiddenBy: r.hidden_by,
          hiddenReason: r.hidden_reason,
          renameAsked: r.asked,
        })),
        next: rows.length > options.limit ? page.at(-1)!.name_key : null,
      };
    });
  }

  /** Hides a member (with who and why), or shows them again. False: no such member. */
  setHidden(orgId: OrgId, learnerId: string, hide: { readonly by: string; readonly reason: string } | null): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      if (hide !== null) {
        const rows = await tx.query(`UPDATE learn_board_members SET hidden_at = now(), hidden_by = $3, hidden_reason = $4 WHERE org_id = $1 AND learner_id = $2 RETURNING learner_id`, [orgId, learnerId, hide.by, hide.reason]);
        return rows.length > 0;
      }
      // The row of one who had left goes with the next `tidy`, unless their name's days still run.
      const rows = await tx.query(`UPDATE learn_board_members SET hidden_at = NULL, hidden_by = NULL, hidden_reason = NULL WHERE org_id = $1 AND learner_id = $2 RETURNING learner_id`, [orgId, learnerId]);
      return rows.length > 0;
    });
  }

  /** Lets a member change their name at once, because a moderator asked. False: no such member. */
  askRename(orgId: OrgId, learnerId: string): Promise<boolean> {
    return this.#staff(orgId, async (tx) => (await tx.query(`UPDATE learn_board_members SET rename_asked_at = now() WHERE org_id = $1 AND learner_id = $2 AND left_at IS NULL RETURNING learner_id`, [orgId, learnerId])).length > 0);
  }

  // --- the hourly sweep --------------------------------------------------------------------------------------------

  /**
   * Members with an accepted answer or a finished lesson since a moment, or who joined since it (`joined`), for the
   * sweep to work out again: what a failed step or join missed. By id, `limit` at a time, from after `after` on.
   */
  activeMembers(orgId: OrgId, since: Date, after: string | null, limit: number): Promise<readonly { readonly learnerId: string; readonly joined: boolean }[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ learner_id: string; joined: boolean }>(
          `SELECT m.learner_id, m.joined_at >= $2 AS joined FROM learn_board_members m WHERE m.org_id = $1 AND m.left_at IS NULL AND ($3::text IS NULL OR m.learner_id > $3)
              AND (m.joined_at >= $2 OR EXISTS (SELECT 1 FROM practice_submissions s WHERE s.org_id = $1 AND s.learner_id = m.learner_id AND s.created_at >= $2 AND s.status = 'passed')
                OR EXISTS (SELECT 1 FROM prep_lessons_done d WHERE d.org_id = $1 AND d.learner_id = m.learner_id AND d.done_at >= $2))
            ORDER BY m.learner_id LIMIT $4`,
          [orgId, since.toISOString(), after, limit],
        )
      ).map((r) => ({ learnerId: r.learner_id, joined: r.joined })),
    );
  }

  /** Deletes points of days before `day`, which no period shows any more; rows of those who left that nothing needs now; and what an account erased by an older server left here. */
  async tidy(orgId: OrgId, day: string, now: Date, renameDays: number): Promise<void> {
    await this.#staff(orgId, async (tx) => {
      await tx.query(`DELETE FROM learn_board_members m WHERE m.org_id = $1 AND m.left_at IS NOT NULL AND NOT ${STILL_HELD("$2", "$3")}`, [orgId, now.toISOString(), renameDays]);
      await tx.query(`DELETE FROM learn_board_points WHERE org_id = $1 AND day < $2::date`, [orgId, day]);
      const left = await tx.query<{ id: string }>(
        `SELECT l.id FROM learners l WHERE l.org_id = $1 AND l.erased_at IS NOT NULL
            AND (EXISTS (SELECT 1 FROM learn_board_members m WHERE m.org_id = $1 AND m.learner_id = l.id)
              OR EXISTS (SELECT 1 FROM practice_comments c WHERE c.org_id = $1 AND c.learner_id = l.id AND (c.deleted_at IS NULL OR c.body <> 'Deleted'))
              OR EXISTS (SELECT 1 FROM learn_comment_reports r WHERE r.org_id = $1 AND r.learner_id = l.id)
              OR EXISTS (SELECT 1 FROM learn_mutes u WHERE u.org_id = $1 AND u.learner_id = l.id)) LIMIT 200`,
        [orgId],
      );
      for (const { id } of left) await LEARN_SOCIAL_DATA.erase(tx, orgId, id);
    });
  }
}

/** An id no other row has. */
export const socialId = (): string => randomBytes(9).toString("base64url");

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_SOCIAL_DATA: LearnerDataPart = {
  key: "social",
  erase: async (tx, orgId, learnerId) => {
    const at = [orgId, learnerId];
    await tx.query(`DELETE FROM learn_board_members WHERE org_id = $1 AND learner_id = $2`, at);
    // Their likes, and the counts that held them.
    await tx.query(
      `WITH gone AS (DELETE FROM learn_reactions WHERE org_id = $1 AND learner_id = $2 AND kind = 'comment' RETURNING ref_id)
       UPDATE practice_comments c SET like_count = greatest(0, c.like_count - 1) FROM gone WHERE c.org_id = $1 AND c.id = gone.ref_id`,
      at,
    );
    await tx.query(`DELETE FROM learn_comment_reports WHERE org_id = $1 AND learner_id = $2`, at);
    await tx.query(`DELETE FROM learn_mutes WHERE org_id = $1 AND learner_id = $2`, at);
    // What they wrote goes from every post, reported or not; the row stays for the replies under it.
    const posts = await tx.query<{ parent_id: string | null }>(
      `UPDATE practice_comments SET body = 'Deleted', author_name = 'Learner', as_profile = false, client_key = NULL, deleted_at = coalesce(deleted_at, now())
        WHERE org_id = $1 AND learner_id = $2 RETURNING parent_id`,
      at,
    );
    // Nothing is left in them for a moderator to decide.
    await tx.query(
      `UPDATE learn_comment_reports r SET resolved_at = now(), resolved_by = 'Account deleted', outcome = 'hidden' FROM practice_comments c
        WHERE r.org_id = $1 AND r.resolved_at IS NULL AND c.org_id = r.org_id AND c.id = r.comment_id AND c.learner_id = $2`,
      at,
    );
    await recountReplies(tx, orgId, [...new Set(posts.flatMap((p) => p.parent_id ?? []))]);
  },
  read: async (tx, orgId, learnerId) => {
    const at = [orgId, learnerId];
    const board = await tx.query<{ name: string; joined_at: string | Date; left_at: string | Date | null; name_changed_at: string | Date }>(`SELECT name, joined_at, left_at, name_changed_at FROM learn_board_members WHERE org_id = $1 AND learner_id = $2`, at);
    const points = await tx.query<{ day: string; points: number }>(`SELECT day::text AS day, points FROM learn_board_points WHERE org_id = $1 AND learner_id = $2 ORDER BY day`, at);
    const posts = await tx.query<{ problem: string | null; lesson: string | null; body: string; created_at: string | Date; edited_at: string | Date | null; hidden_reason: string | null }>(
      `SELECT p.slug AS problem, l.slug AS lesson, c.body, c.created_at, c.edited_at, c.hidden_reason FROM practice_comments c
         LEFT JOIN practice_problems p ON p.org_id = c.org_id AND p.id = c.problem_id LEFT JOIN prep_lessons l ON l.org_id = c.org_id AND l.id = c.lesson_id
        WHERE c.org_id = $1 AND c.learner_id = $2 AND c.deleted_at IS NULL ORDER BY c.created_at`,
      at,
    );
    const reports = await tx.query<{ reason: string; note: string; created_at: string | Date }>(`SELECT reason, note, created_at FROM learn_comment_reports WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at`, at);
    const mutes = await tx.query<{ reason: string; starts_at: string | Date; ends_at: string | Date }>(`SELECT reason, starts_at, ends_at FROM learn_mutes WHERE org_id = $1 AND learner_id = $2 ORDER BY starts_at`, at);
    if (board.length + points.length + posts.length + reports.length + mutes.length === 0) return null;
    return {
      leaderboard:
        board[0] === undefined
          ? null
          : board[0].left_at !== null
            ? { leftAt: iso(board[0].left_at), nameChosenAt: iso(board[0].name_changed_at) }
            : { name: board[0].name, joinedAt: iso(board[0].joined_at), points },
      posts: posts.map((p) => ({ on: p.problem ?? p.lesson, body: p.body, at: iso(p.created_at), editedAt: p.edited_at === null ? null : iso(p.edited_at), hiddenBecause: p.hidden_reason })),
      reports: reports.map((r) => ({ reason: r.reason, note: r.note, at: iso(r.created_at) })),
      mutes: mutes.map((m) => ({ reason: m.reason, from: iso(m.starts_at), until: iso(m.ends_at) })),
    };
  },
};

