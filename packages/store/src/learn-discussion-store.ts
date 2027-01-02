import type { ModeratedPost, ModerationSummary, ModerationView, Mute, OrgId, PostSort, PostTarget, ReportReason } from "@parikshaa/core";
import { CODE_PROBLEM_SQL, learnScoped } from "./learn-catalog-store.js";
import { leaveThread, tellDecision, tellThread, threadsWithNews } from "./learn-notice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The discussion's posts (TP2; migration 0102, on 0013's practice_comments): threads and their one level of replies on
 * a problem or a lesson, likes, reports, holds, mutes. Lane B's own file. In the staff scope, because a reply changes
 * its thread's row and others' posts are read with their state: what a learner may see of it is decided in
 * packages/api learn-discussion.ts.
 *
 * Locks, always in this order: the learner's row, the thread, the reply.
 */

/** Seen by every reader. */
const UP = (c: string) => `(${c}.hidden_at IS NULL AND ${c}.held_at IS NULL AND ${c}.deleted_at IS NULL)`;
/** Seen by its author too while it is held or hidden. `$me` names the parameter with the reader's id. */
const SEEN = (c: string, me: string) => `(${UP(c)} OR (${c}.learner_id = ${me} AND ${c}.deleted_at IS NULL))`;
const iso = (at: string | Date): string => new Date(at).toISOString();
const isoOrNull = (at: string | Date | null): string | null => (at === null ? null : iso(at));

export interface TalkTarget {
  readonly kind: PostTarget;
  readonly id: string;
  readonly slug: string;
  readonly title: string;
}

/** A post as it is stored, for the service to show or refuse. */
export interface StoredPost {
  readonly id: string;
  readonly problemId: string | null;
  readonly lessonId: string | null;
  readonly parentId: string | null;
  /** Null: written by staff. */
  readonly learnerId: string | null;
  readonly body: string;
  readonly spoiler: boolean;
  readonly asProfile: boolean;
  readonly likes: number;
  readonly liked: boolean;
  /** Replies every reader sees. */
  readonly replies: number;
  readonly state: "up" | "deleted" | "hidden" | "held";
  readonly hiddenReason: string | null;
  /** Someone has reported it, whenever that was. */
  readonly reported: boolean;
  readonly createdAt: string;
  readonly editedAt: string | null;
  /** Its place in a list, for the next page. */
  readonly cursor: { readonly at: string; readonly likes: number; readonly id: string };
}

interface PostRow {
  id: string; problem_id: string | null; lesson_id: string | null; parent_id: string | null; learner_id: string | null; body: string; spoiler: boolean; as_profile: boolean; like_count: number; liked: boolean; reply_count: number;
  hidden_at: string | Date | null; held_at: string | Date | null; deleted_at: string | Date | null; hidden_reason: string | null; reported: boolean; created_at: string | Date; at_text: string; edited_at: string | Date | null;
}
const stateOf = (r: Pick<PostRow, "hidden_at" | "held_at" | "deleted_at">) => (r.deleted_at !== null ? "deleted" : r.hidden_at !== null ? "hidden" : r.held_at !== null ? "held" : "up");
const toPost = (r: PostRow): StoredPost => ({
  id: r.id,
  problemId: r.problem_id,
  lessonId: r.lesson_id,
  parentId: r.parent_id,
  learnerId: r.learner_id,
  body: r.body,
  spoiler: r.spoiler,
  asProfile: r.as_profile,
  likes: r.like_count,
  liked: r.liked,
  replies: r.reply_count,
  state: stateOf(r),
  hiddenReason: r.hidden_reason,
  reported: r.reported,
  createdAt: iso(r.created_at),
  editedAt: isoOrNull(r.edited_at),
  cursor: { at: r.at_text, likes: r.like_count, id: r.id },
});
/** `me`: the parameter with the reader's id ('' for staff). The time as text too: a page starts from it to the microsecond. */
const COLUMNS = (me: string) => `c.id, c.problem_id, c.lesson_id, c.parent_id, c.learner_id, c.body, c.spoiler, c.as_profile, c.like_count, c.reply_count, c.hidden_at, c.held_at, c.deleted_at, c.hidden_reason, c.created_at,
  (c.created_at AT TIME ZONE 'UTC')::text AS at_text, c.edited_at,
  EXISTS (SELECT 1 FROM learn_reactions x WHERE x.org_id = c.org_id AND x.learner_id = ${me} AND x.kind = 'comment' AND x.ref_id = c.id) AS liked,
  (c.learner_id = ${me} AND EXISTS (SELECT 1 FROM learn_comment_reports r WHERE r.org_id = c.org_id AND r.comment_id = c.id)) IS TRUE AS reported`;

/** Counts each thread's replies again: those every reader sees. Its caller holds the thread's row. */
export async function recountReplies(tx: SqlExecutor, orgId: OrgId, threads: readonly string[]): Promise<void> {
  if (threads.length === 0) return;
  await tx.query(
    `UPDATE practice_comments t SET reply_count = (SELECT count(*) FROM practice_comments c WHERE c.org_id = t.org_id AND c.parent_id = t.id AND ${UP("c")})
      WHERE t.org_id = $1 AND t.id = ANY($2::text[])`,
    [orgId, [...threads]],
  );
}

/** Holds a post and, before it, its thread; null when there is none. */
async function lockPost(tx: SqlExecutor, orgId: OrgId, id: string): Promise<(PostRow & { staff: boolean }) | null> {
  const [found] = await tx.query<{ parent_id: string | null }>(`SELECT parent_id FROM practice_comments WHERE org_id = $1 AND id = $2`, [orgId, id]);
  if (found === undefined) return null;
  if (found.parent_id !== null) await tx.query(`SELECT 1 FROM practice_comments WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, found.parent_id]);
  const [row] = await tx.query<PostRow>(`SELECT ${COLUMNS("c.learner_id")} FROM practice_comments c WHERE c.org_id = $1 AND c.id = $2 FOR UPDATE OF c`, [orgId, id]);
  return row === undefined ? null : { ...row, staff: row.learner_id === null };
}

export type PostRefusal =
  | { readonly kind: "muted"; readonly until: string; readonly reason: string }
  | { readonly kind: "too_many"; readonly max: number }
  | { readonly kind: "same_again" | "thread_closed" | "thread_full" };
export interface NewPost {
  readonly id: string;
  readonly target: Pick<TalkTarget, "kind" | "id">;
  readonly parentId: string | null;
  readonly body: string;
  readonly spoiler: boolean;
  readonly asProfile: boolean;
  readonly clientKey: string;
}

export class LearnDiscussionStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.#sql, { orgId, actor: "staff" }, fn);
  }

  // --- where a discussion is ----------------------------------------------------------------------------------------

  /** A published code problem or a published lesson by its address; null when there is none (a quiz question has no discussion). */
  target(orgId: OrgId, kind: PostTarget, slug: string): Promise<TalkTarget | null> {
    return this.#staff(orgId, async (tx) => {
      const [row] = await tx.query<{ id: string; slug: string; title: string }>(
        kind === "problem"
          ? `SELECT p.id, p.slug, p.title FROM practice_problems p WHERE p.org_id = $1 AND p.slug = $2 AND p.published AND ${CODE_PROBLEM_SQL("p")}`
          : `SELECT id, slug, title FROM prep_lessons WHERE org_id = $1 AND slug = $2 AND published`,
        [orgId, slug],
      );
      return row === undefined ? null : { kind, ...row };
    });
  }

  /** The same by a post's own problem or lesson, published or not. */
  targetOf(orgId: OrgId, post: Pick<StoredPost, "problemId" | "lessonId">): Promise<(TalkTarget & { readonly published: boolean }) | null> {
    return this.#staff(orgId, async (tx) => {
      const kind = post.problemId === null ? "lesson" : "problem";
      const [row] = await tx.query<{ id: string; slug: string; title: string; published: boolean }>(`SELECT id, slug, title, published FROM ${kind === "problem" ? "practice_problems" : "prep_lessons"} WHERE org_id = $1 AND id = $2`, [
        orgId,
        post.problemId ?? post.lessonId,
      ]);
      return row === undefined ? null : { kind, ...row };
    });
  }

  /** Whether a learner solved a problem, and how often they failed it: a solution in a post opens to them as the editorial does. */
  tries(orgId: OrgId, learnerId: string, problemId: string): Promise<{ readonly solved: boolean; readonly failed: number }> {
    return this.#staff(orgId, async (tx) => {
      const [r] = await tx.query<{ solved: boolean; failed: number }>(
        `SELECT coalesce(bool_or(status = 'passed'), false) AS solved, (count(*) FILTER (WHERE status <> 'passed'))::int AS failed FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3`,
        [orgId, learnerId, problemId],
      );
      return r ?? { solved: false, failed: 0 };
    });
  }

  // --- reading ------------------------------------------------------------------------------------------------------

  /**
   * A page of threads as one learner reads them: those everyone sees, their own held or hidden ones, and, in place, one
   * that is gone while it has replies. With each its first `preview` replies and how many there are, and every
   * thread's learners in the order they first wrote (for "Learner 2").
   */
  threads(
    orgId: OrgId,
    target: Pick<TalkTarget, "kind" | "id">,
    me: string,
    options: { readonly sort: PostSort; readonly after: StoredPost["cursor"] | null; readonly limit: number; readonly preview: number },
  ): Promise<{ readonly total: number; readonly threads: readonly StoredPost[]; readonly more: boolean; readonly replies: readonly StoredPost[]; readonly replyCounts: ReadonlyMap<string, number>; readonly authors: ReadonlyMap<string, readonly string[]>; readonly news: ReadonlySet<string> }> {
    const column = target.kind === "problem" ? "problem_id" : "lesson_id";
    const { after } = options;
    return this.#staff(orgId, async (tx) => {
      const [n] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM practice_comments c WHERE c.org_id = $1 AND c.${column} = $2 AND c.parent_id IS NULL AND ${UP("c")}`, [orgId, target.id]);
      const before =
        options.sort === "new"
          ? `($4::text IS NULL OR (c.created_at, c.id) < (($4::text)::timestamp AT TIME ZONE 'UTC', $5::text)) AND $6::int IS NOT DISTINCT FROM $6::int`
          : `($4::text IS NULL OR (c.like_count, c.created_at, c.id) < ($6::int, ($4::text)::timestamp AT TIME ZONE 'UTC', $5::text))`;
      const rows = await tx.query<PostRow>(
        `SELECT ${COLUMNS("$3")} FROM practice_comments c
          WHERE c.org_id = $1 AND c.${column} = $2 AND c.parent_id IS NULL AND (${SEEN("c", "$3")} OR c.reply_count > 0) AND ${before}
          ORDER BY ${options.sort === "new" ? "" : "c.like_count DESC, "}c.created_at DESC, c.id DESC LIMIT $7`,
        [orgId, target.id, me, after?.at ?? null, after?.id ?? null, after?.likes ?? null, options.limit + 1],
      );
      const threads = rows.slice(0, options.limit).map(toPost);
      const ids = threads.map((t) => t.id);
      const replies =
        ids.length === 0
          ? []
          : await tx.query<PostRow & { of_n: number }>(
              `SELECT * FROM (SELECT ${COLUMNS("$3")}, row_number() OVER w AS nth, (count(*) OVER (PARTITION BY c.parent_id))::int AS of_n FROM practice_comments c
                 WHERE c.org_id = $1 AND c.parent_id = ANY($2::text[]) AND ${SEEN("c", "$3")} WINDOW w AS (PARTITION BY c.parent_id ORDER BY c.created_at, c.id)) r
                WHERE nth <= $4 ORDER BY created_at, id`,
              [orgId, ids, me, options.preview],
            );
      return {
        total: n?.n ?? 0,
        threads,
        more: rows.length > options.limit,
        replies: replies.map(toPost),
        replyCounts: new Map(replies.map((r) => [r.parent_id!, r.of_n])),
        authors: await this.#authors(tx, orgId, ids),
        news: await threadsWithNews(tx, orgId, me, ids),
      };
    });
  }

  /**
   * Every learner who wrote in each thread without their name, in the order they first did, those of deleted and hidden
   * posts too. Posts under a name are left out: they would hold a place, and the place would say whose the others are.
   */
  async #authors(tx: SqlExecutor, orgId: OrgId, ids: readonly string[]): Promise<ReadonlyMap<string, readonly string[]>> {
    if (ids.length === 0) return new Map();
    const rows = await tx.query<{ thread: string; learner_id: string }>(
      `SELECT coalesce(c.parent_id, c.id) AS thread, c.learner_id FROM practice_comments c
        WHERE c.org_id = $1 AND c.learner_id IS NOT NULL AND NOT c.as_profile AND (c.id = ANY($2::text[]) OR c.parent_id = ANY($2::text[]))
        GROUP BY 1, 2 ORDER BY min(c.created_at), min(c.id)`,
      [orgId, [...ids]],
    );
    const out = new Map<string, string[]>();
    for (const r of rows) {
      const list = out.get(r.thread);
      if (list === undefined) out.set(r.thread, [r.learner_id]);
      else list.push(r.learner_id);
    }
    return out;
  }

  /** The whole thread a post is in, as one learner reads it; null when there is none they may see. */
  thread(orgId: OrgId, id: string, me: string): Promise<{ readonly thread: StoredPost; readonly replies: readonly StoredPost[]; readonly authors: readonly string[]; readonly news: boolean } | null> {
    return this.#staff(orgId, async (tx) => {
      const [root] = await tx.query<PostRow>(
        `SELECT ${COLUMNS("$3")} FROM practice_comments c
          WHERE c.org_id = $1 AND c.id = (SELECT coalesce(parent_id, id) FROM practice_comments WHERE org_id = $1 AND id = $2) AND (${SEEN("c", "$3")} OR c.reply_count > 0)`,
        [orgId, id, me],
      );
      if (root === undefined) return null;
      const replies = await tx.query<PostRow>(`SELECT ${COLUMNS("$3")} FROM practice_comments c WHERE c.org_id = $1 AND c.parent_id = $2 AND ${SEEN("c", "$3")} ORDER BY c.created_at, c.id`, [orgId, root.id, me]);
      return { thread: toPost(root), replies: replies.map(toPost), authors: (await this.#authors(tx, orgId, [root.id])).get(root.id) ?? [], news: (await threadsWithNews(tx, orgId, me, [root.id])).size > 0 };
    });
  }

  /** One post, whatever its state; null when there is none. */
  post(orgId: OrgId, id: string, me: string): Promise<StoredPost | null> {
    return this.#staff(orgId, async (tx) => {
      const [row] = await tx.query<PostRow>(`SELECT ${COLUMNS("$3")} FROM practice_comments c WHERE c.org_id = $1 AND c.id = $2`, [orgId, id, me]);
      return row === undefined ? null : toPost(row);
    });
  }

  /** A learner's own posts, newest first, for their profile's pages (lane D): what is deleted is not among them. */
  postsOf(orgId: OrgId, learnerId: string, after: Pick<StoredPost["cursor"], "at" | "id"> | null, limit: number): Promise<readonly (StoredPost & { readonly on: Pick<TalkTarget, "kind" | "slug" | "title"> })[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<PostRow & { slug: string; title: string }>(
          `SELECT ${COLUMNS("$2")}, coalesce(p.slug, l.slug) AS slug, coalesce(p.title, l.title) AS title FROM practice_comments c
             LEFT JOIN practice_problems p ON p.org_id = c.org_id AND p.id = c.problem_id LEFT JOIN prep_lessons l ON l.org_id = c.org_id AND l.id = c.lesson_id
            WHERE c.org_id = $1 AND c.learner_id = $2 AND c.deleted_at IS NULL AND ($3::text IS NULL OR (c.created_at, c.id) < (($3::text)::timestamp AT TIME ZONE 'UTC', $4::text))
            ORDER BY c.created_at DESC, c.id DESC LIMIT $5`,
          [orgId, learnerId, after?.at ?? null, after?.id ?? null, limit],
        )
      ).map((r) => ({ ...toPost(r), on: { kind: r.problem_id === null ? ("lesson" as const) : ("problem" as const), slug: r.slug, title: r.title } })),
    );
  }

  // --- writing ------------------------------------------------------------------------------------------------------

  /** The mute that stops a learner now, the longest; null when none does. */
  mute(orgId: OrgId, learnerId: string, now: Date): Promise<{ readonly until: string; readonly reason: string } | null> {
    return this.#staff(orgId, (tx) => this.#mute(tx, orgId, learnerId, now));
  }

  async #mute(tx: SqlExecutor, orgId: OrgId, learnerId: string, now: Date) {
    const [m] = await tx.query<{ ends_at: string | Date; reason: string }>(`SELECT ends_at, reason FROM learn_mutes WHERE org_id = $1 AND learner_id = $2 AND lifted_at IS NULL AND ends_at > $3 ORDER BY ends_at DESC LIMIT 1`, [
      orgId,
      learnerId,
      now.toISOString(),
    ]);
    return m === undefined ? null : { until: iso(m.ends_at), reason: m.reason };
  }

  /**
   * The usernames others may be shown, of these learners: the older pages' profile is open, or Learn's is (`learnOpen`:
   * the site lets profiles open there). Never of one who told a contest that they are under 18, or whom a moderator hid.
   */
  usernames(orgId: OrgId, learnerIds: readonly string[], learnOpen: boolean): Promise<ReadonlyMap<string, string>> {
    if (learnerIds.length === 0) return Promise.resolve(new Map());
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<{ learner_id: string; username: string }>(
        `SELECT u.learner_id, u.username FROM prep_profiles u LEFT JOIN learn_profiles p ON p.org_id = u.org_id AND p.learner_id = u.learner_id
          WHERE u.org_id = $1 AND u.learner_id = ANY($2::text[]) AND (u.public OR ($3 AND coalesce(p.public, false))) AND p.hidden_at IS NULL
            AND NOT EXISTS (SELECT 1 FROM contest_registrations c WHERE c.org_id = u.org_id AND c.learner_id = u.learner_id AND NOT c.adult_declared)`,
        [orgId, [...new Set(learnerIds)], learnOpen],
      );
      return new Map(rows.map((r) => [r.learner_id, r.username]));
    });
  }

  /**
   * Adds a learner's post, one at a time for each learner, so two at once cannot pass a limit together. The same
   * `clientKey` again gives the first post back. `asProfile` is the caller's to allow (`usernames`); each reading asks again.
   */
  add(orgId: OrgId, learnerId: string, post: NewPost, limits: { readonly now: Date; readonly aDay: number; readonly replies: number }): Promise<{ readonly kind: "posted"; readonly id: string } | PostRefusal> {
    const now = limits.now;
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT 1 FROM learners WHERE org_id = $1 AND id = $2 FOR NO KEY UPDATE`, [orgId, learnerId]);
      const [same] = await tx.query<{ id: string }>(`SELECT id FROM practice_comments WHERE org_id = $1 AND learner_id = $2 AND client_key = $3`, [orgId, learnerId, post.clientKey]);
      if (same !== undefined) return { kind: "posted", id: same.id };
      const mute = await this.#mute(tx, orgId, learnerId, now);
      if (mute !== null) return { kind: "muted", ...mute };
      const [n] = await tx.query<{ day: number; again: boolean }>(
        `SELECT count(*)::int AS day, coalesce(bool_or(body = $3 AND created_at > $4 AND deleted_at IS NULL), false) AS again FROM practice_comments WHERE org_id = $1 AND learner_id = $2 AND created_at > $5`,
        [orgId, learnerId, post.body, new Date(now.getTime() - 600_000).toISOString(), new Date(now.getTime() - 86_400_000).toISOString()],
      );
      if (n!.again) return { kind: "same_again" };
      if (n!.day >= limits.aDay) return { kind: "too_many", max: limits.aDay };
      const column = post.target.kind === "problem" ? "problem_id" : "lesson_id";
      if (post.parentId !== null) {
        const [thread] = await tx.query<{ open: boolean }>(`SELECT ${UP("c")} AS open FROM practice_comments c WHERE c.org_id = $1 AND c.id = $2 AND c.parent_id IS NULL AND c.${column} = $3 FOR UPDATE`, [orgId, post.parentId, post.target.id]);
        if (thread === undefined || !thread.open) return { kind: "thread_closed" };
        const [r] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM practice_comments WHERE org_id = $1 AND parent_id = $2`, [orgId, post.parentId]);
        if (r!.n >= limits.replies) return { kind: "thread_full" };
      }
      await tx.query(
        `INSERT INTO practice_comments (org_id, id, ${column}, parent_id, learner_id, author_name, body, spoiler, as_profile, client_key, created_at)
         VALUES ($1, $2, $3, $4, $5, 'Learner', $6, $7, $8, $9, $10)`,
        [orgId, post.id, post.target.id, post.parentId, learnerId, post.body, post.spoiler, post.asProfile, post.clientKey, now.toISOString()],
      );
      if (post.parentId !== null) {
        await recountReplies(tx, orgId, [post.parentId]);
        await tellThread(tx, orgId, { id: post.id, threadId: post.parentId, authorId: learnerId }, now);
      }
      return { kind: "posted", id: post.id };
    });
  }

  /** Changes a learner's own post; `unname` takes their username off it. `reported`: someone has reported it, and it stays as they saw it. */
  edit(orgId: OrgId, learnerId: string, id: string, change: { readonly body: string; readonly spoiler: boolean; readonly unname?: boolean }, now: Date): Promise<"edited" | "not_found" | "reported" | { readonly until: string; readonly reason: string }> {
    return this.#staff(orgId, async (tx) => {
      const row = await lockPost(tx, orgId, id);
      if (row === null || row.learner_id !== learnerId || stateOf(row) !== "up") return "not_found";
      if (row.reported) return "reported";
      const mute = await this.#mute(tx, orgId, learnerId, now);
      if (mute !== null) return mute;
      await tx.query(`UPDATE practice_comments SET body = $3, spoiler = $4, as_profile = as_profile AND NOT $6, edited_at = CASE WHEN body = $3 THEN edited_at ELSE $5 END WHERE org_id = $1 AND id = $2`, [orgId, id, change.body, change.spoiler, now.toISOString(), change.unname === true]);
      return "edited";
    });
  }

  /** Takes a learner's own post off the page. Its text goes at once, unless a report is open: a moderator decides first. */
  remove(orgId: OrgId, learnerId: string, id: string): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const row = await lockPost(tx, orgId, id);
      if (row === null || row.learner_id !== learnerId || row.deleted_at !== null) return false;
      await tx.query(
        `UPDATE practice_comments c SET deleted_at = now(),
                body = CASE WHEN EXISTS (SELECT 1 FROM learn_comment_reports r WHERE r.org_id = $1 AND r.comment_id = $2 AND r.resolved_at IS NULL) THEN body ELSE 'Deleted' END
          WHERE c.org_id = $1 AND c.id = $2`,
        [orgId, id],
      );
      if (row.parent_id !== null) await recountReplies(tx, orgId, [row.parent_id]);
      await leaveThread(tx, orgId, learnerId, row.parent_id ?? id);
      return true;
    });
  }

  /** Likes a post or takes that back; its likes now. `own`: nobody likes their own. */
  like(orgId: OrgId, learnerId: string, id: string, on: boolean): Promise<"not_found" | "own" | { readonly likes: number }> {
    return this.#staff(orgId, async (tx) => {
      const [row] = await tx.query<{ learner_id: string | null; up: boolean; like_count: number }>(`SELECT learner_id, ${UP("c")} AS up, like_count FROM practice_comments c WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
      if (row === undefined || !row.up) return "not_found";
      if (row.learner_id === learnerId) return "own";
      const changed = on
        ? await tx.query(`INSERT INTO learn_reactions (org_id, learner_id, kind, ref_id, value) VALUES ($1, $2, 'comment', $3, 1) ON CONFLICT (org_id, learner_id, kind, ref_id) DO NOTHING RETURNING ref_id`, [orgId, learnerId, id])
        : await tx.query(`DELETE FROM learn_reactions WHERE org_id = $1 AND learner_id = $2 AND kind = 'comment' AND ref_id = $3 RETURNING ref_id`, [orgId, learnerId, id]);
      if (changed.length === 0) return { likes: row.like_count };
      const [now] = await tx.query<{ like_count: number }>(`UPDATE practice_comments SET like_count = greatest(0, like_count + $3) WHERE org_id = $1 AND id = $2 RETURNING like_count`, [orgId, id, on ? 1 : -1]);
      return { likes: now!.like_count };
    });
  }

  /**
   * Reports a post, once for each learner. Enough open reports hold it out of sight until a moderator decides:
   * `hold` of them, or one for personal details; only those of accounts a day old with a confirmed address count.
   */
  report(orgId: OrgId, learnerId: string, id: string, reason: ReportReason, note: string, limits: { readonly now: Date; readonly aDay: number; readonly hold: number }): Promise<"reported" | "not_found" | "own" | "team" | "too_many"> {
    const day = new Date(limits.now.getTime() - 86_400_000).toISOString();
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT 1 FROM learners WHERE org_id = $1 AND id = $2 FOR NO KEY UPDATE`, [orgId, learnerId]);
      const row = await lockPost(tx, orgId, id);
      if (row === null || stateOf(row) !== "up") return "not_found";
      if (row.staff) return "team";
      if (row.learner_id === learnerId) return "own";
      const [n] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM learn_comment_reports WHERE org_id = $1 AND learner_id = $2 AND created_at > $3`, [orgId, learnerId, day]);
      if (n!.n >= limits.aDay) return "too_many";
      const added = await tx.query(`INSERT INTO learn_comment_reports (org_id, comment_id, learner_id, reason, note, created_at) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT DO NOTHING RETURNING comment_id`, [
        orgId,
        id,
        learnerId,
        reason,
        note,
        limits.now.toISOString(),
      ]);
      if (added.length === 0) return "reported";
      const [open] = await tx.query<{ n: number; personal: number }>(
        `SELECT count(*)::int AS n, (count(*) FILTER (WHERE r.reason = 'personal_details'))::int AS personal FROM learn_comment_reports r JOIN learners l ON l.id = r.learner_id
          WHERE r.org_id = $1 AND r.comment_id = $2 AND r.resolved_at IS NULL AND l.email_verified_at IS NOT NULL AND l.created_at <= $3`,
        [orgId, id, day],
      );
      if (open!.n >= limits.hold || open!.personal > 0) {
        await tx.query(`UPDATE practice_comments SET held_at = $3 WHERE org_id = $1 AND id = $2`, [orgId, id, limits.now.toISOString()]);
        if (row.parent_id !== null) await recountReplies(tx, orgId, [row.parent_id]);
      }
      return "reported";
    });
  }

  // --- moderation ---------------------------------------------------------------------------------------------------

  summary(orgId: OrgId): Promise<ModerationSummary> {
    return this.#staff(orgId, async (tx) => {
      const [r] = await tx.query<{ open: number; oldest: string | Date | null }>(`SELECT count(DISTINCT comment_id)::int AS open, min(created_at) AS oldest FROM learn_comment_reports WHERE org_id = $1 AND resolved_at IS NULL`, [orgId]);
      const [h] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM practice_comments WHERE org_id = $1 AND held_at IS NOT NULL AND deleted_at IS NULL`, [orgId]);
      const [w] = await tx.query<{ open: number; oldest: string | Date | null }>(`SELECT count(DISTINCT experience_id)::int AS open, min(created_at) AS oldest FROM prep_experience_flags WHERE org_id = $1 AND resolved_at IS NULL`, [orgId]);
      const [s] = await tx.query<{ open: number; oldest: string | Date | null }>(`SELECT count(*)::int AS open, min(created_at) AS oldest FROM prep_stories WHERE org_id = $1 AND status = 'pending'`, [orgId]);
      const waiting = (row: { open: number; oldest: string | Date | null } | undefined) => ({ open: row?.open ?? 0, oldestAt: isoOrNull(row?.oldest ?? null) });
      return { ...waiting(r), held: h?.n ?? 0, writeUps: waiting(w), stories: waiting(s) };
    });
  }

  /**
   * Posts for a moderator: `reported` (with an open report: personal details first, then the most, then the oldest)
   * and `held`, 100 at most; `all`, newest first, from `after` on. `q`: in the text, or the account's name.
   */
  queue(orgId: OrgId, view: ModerationView, options: { readonly q?: string; readonly after: { readonly at: string; readonly id: string } | null; readonly limit: number }): Promise<{ readonly posts: readonly ModeratedPost[]; readonly next: { readonly at: string; readonly id: string } | null }> {
    return this.#staff(orgId, async (tx) => {
      const where =
        view === "all"
          ? `($3::text IS NULL OR (c.created_at, c.id) < (($3::text)::timestamp AT TIME ZONE 'UTC', $4::text))`
          : view === "held"
            ? `c.held_at IS NOT NULL AND c.deleted_at IS NULL AND $3::text IS NULL AND $4::text IS NULL`
            : `EXISTS (SELECT 1 FROM learn_comment_reports r WHERE r.org_id = c.org_id AND r.comment_id = c.id AND r.resolved_at IS NULL) AND $3::text IS NULL AND $4::text IS NULL`;
      const order = view === "reported" ? `(q.personal > 0) DESC, q.open DESC, q.oldest, c.id` : view === "held" ? `c.held_at, c.id` : `c.created_at DESC, c.id DESC`;
      const rows = await tx.query<{ id: string; at_text: string }>(
        `SELECT c.id, (c.created_at AT TIME ZONE 'UTC')::text AS at_text FROM practice_comments c LEFT JOIN learners l ON l.id = c.learner_id
           ${view === "reported" ? `CROSS JOIN LATERAL (SELECT count(*) AS open, count(*) FILTER (WHERE r.reason = 'personal_details') AS personal, min(r.created_at) AS oldest FROM learn_comment_reports r WHERE r.org_id = c.org_id AND r.comment_id = c.id AND r.resolved_at IS NULL) q` : ""}
          WHERE c.org_id = $1 AND ($2::text IS NULL OR strpos(lower(c.body), lower($2)) > 0 OR strpos(lower(coalesce(l.name, c.author_name)), lower($2)) > 0) AND ${where}
          ORDER BY ${order} LIMIT $5`,
        [orgId, options.q ?? null, options.after?.at ?? null, options.after?.id ?? null, options.limit + 1],
      );
      const page = rows.slice(0, options.limit);
      const last = page.at(-1);
      return { posts: await this.#moderated(tx, orgId, page.map((r) => r.id)), next: view === "all" && rows.length > options.limit && last !== undefined ? { at: last.at_text, id: last.id } : null };
    });
  }

  /** A post with its whole thread, for a moderator. */
  moderatedThread(orgId: OrgId, id: string): Promise<readonly ModeratedPost[]> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `SELECT c.id FROM practice_comments c, (SELECT coalesce(parent_id, id) AS root FROM practice_comments WHERE org_id = $1 AND id = $2) t
          WHERE c.org_id = $1 AND (c.id = t.root OR c.parent_id = t.root) ORDER BY c.parent_id NULLS FIRST, c.created_at, c.id`,
        [orgId, id],
      );
      return this.#moderated(tx, orgId, rows.map((r) => r.id));
    });
  }

  /** Posts whole, in the order of `ids`. */
  async #moderated(tx: SqlExecutor, orgId: OrgId, ids: readonly string[]): Promise<readonly ModeratedPost[]> {
    if (ids.length === 0) return [];
    const rows = await tx.query<PostRow & { author: string; hidden_by: string | null; slug: string; title: string }>(
      `SELECT ${COLUMNS("''")}, coalesce(l.name, c.author_name) AS author, c.hidden_by, coalesce(p.slug, s.slug) AS slug, coalesce(p.title, s.title) AS title
         FROM practice_comments c LEFT JOIN learners l ON l.id = c.learner_id
         LEFT JOIN practice_problems p ON p.org_id = c.org_id AND p.id = c.problem_id LEFT JOIN prep_lessons s ON s.org_id = c.org_id AND s.id = c.lesson_id
        WHERE c.org_id = $1 AND c.id = ANY($2::text[])`,
      [orgId, [...ids]],
    );
    const reports = await tx.query<{ comment_id: string; reason: ReportReason; note: string; created_at: string | Date; open: boolean }>(
      `SELECT comment_id, reason, note, created_at, resolved_at IS NULL AS open FROM learn_comment_reports WHERE org_id = $1 AND comment_id = ANY($2::text[]) ORDER BY created_at`,
      [orgId, [...ids]],
    );
    const byId = new Map(rows.map((r) => [r.id, r]));
    return ids.flatMap((id) => {
      const r = byId.get(id);
      if (r === undefined) return [];
      return [
        {
          id: r.id,
          kind: r.problem_id === null ? ("lesson" as const) : ("problem" as const),
          slug: r.slug,
          title: r.title,
          threadId: r.parent_id ?? r.id,
          isReply: r.parent_id !== null,
          author: { learnerId: r.learner_id, name: r.author, team: r.learner_id === null },
          body: r.body,
          state: stateOf(r),
          spoiler: r.spoiler,
          hiddenBy: r.hidden_by,
          hiddenReason: r.hidden_reason,
          likes: r.like_count,
          replies: r.reply_count,
          createdAt: iso(r.created_at),
          editedAt: isoOrNull(r.edited_at),
          reports: reports.filter((x) => x.comment_id === id).map((x) => ({ reason: x.reason, note: x.note, at: iso(x.created_at), open: x.open })),
        },
      ];
    });
  }

  /**
   * A moderator's decision on a post. `keep` closes its reports and lifts a hold; `hide` closes them and takes it down
   * with a reason its author reads; `show` lifts a hide. The text of one its author deleted meanwhile goes with either
   * of the first two. False: no such post.
   */
  decide(orgId: OrgId, id: string, by: string, decision: { readonly kind: "keep" | "show" } | { readonly kind: "hide"; readonly reason: string } | { readonly kind: "spoiler"; readonly on: boolean }, at: Date = new Date()): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const row = await lockPost(tx, orgId, id);
      if (row === null) return false;
      const resolve = (outcome: "kept" | "hidden") => tx.query(`UPDATE learn_comment_reports SET resolved_at = now(), resolved_by = $3, outcome = $4 WHERE org_id = $1 AND comment_id = $2 AND resolved_at IS NULL`, [orgId, id, by, outcome]);
      const wipe = `body = CASE WHEN deleted_at IS NULL THEN body ELSE 'Deleted' END`;
      if (decision.kind === "spoiler") await tx.query(`UPDATE practice_comments SET spoiler = $3 WHERE org_id = $1 AND id = $2`, [orgId, id, decision.on]);
      else if (decision.kind === "keep") {
        await resolve("kept");
        await tx.query(`UPDATE practice_comments SET held_at = NULL, ${wipe} WHERE org_id = $1 AND id = $2`, [orgId, id]);
      } else if (decision.kind !== "hide") await tx.query(`UPDATE practice_comments SET hidden_at = NULL, hidden_by = NULL, hidden_reason = NULL WHERE org_id = $1 AND id = $2`, [orgId, id]);
      else {
        await resolve("hidden");
        await tx.query(`UPDATE practice_comments SET hidden_at = now(), hidden_by = $3, hidden_reason = $4, held_at = NULL, ${wipe} WHERE org_id = $1 AND id = $2`, [orgId, id, by, decision.reason]);
      }
      if (row.parent_id !== null) await recountReplies(tx, orgId, [row.parent_id]);
      // Told when it changes what others see of the post: one kept that never left the page is nothing to its author.
      const [now] = decision.kind === "spoiler" || row.deleted_at !== null ? [] : await tx.query<{ up: boolean }>(`SELECT ${UP("c")} AS up FROM practice_comments c WHERE c.org_id = $1 AND c.id = $2`, [orgId, id]);
      if (now !== undefined && (decision.kind === "hide" ? row.hidden_at === null : now.up && stateOf(row) !== "up")) await tellDecision(tx, orgId, row.learner_id, "comment", id, now.up ? "shown" : "hidden", at);
      return true;
    });
  }

  /** A reply by the site's team, in the thread a post is in. Null: no such thread, or it is not open. */
  addAsStaff(orgId: OrgId, post: { readonly id: string; readonly to: string; readonly staffUserId: string; readonly name: string; readonly body: string; readonly spoiler: boolean }, at: Date = new Date()): Promise<string | null> {
    return this.#staff(orgId, async (tx) => {
      const [t] = await tx.query<{ id: string; problem_id: string | null; lesson_id: string | null; open: boolean }>(
        `SELECT c.id, c.problem_id, c.lesson_id, ${UP("c")} AS open FROM practice_comments c WHERE c.org_id = $1 AND c.id = (SELECT coalesce(parent_id, id) FROM practice_comments WHERE org_id = $1 AND id = $2) FOR UPDATE`,
        [orgId, post.to],
      );
      if (t === undefined || !t.open) return null;
      await tx.query(`INSERT INTO practice_comments (org_id, id, problem_id, lesson_id, parent_id, staff_user_id, author_name, body, spoiler, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, [
        orgId,
        post.id,
        t.problem_id,
        t.lesson_id,
        t.id,
        post.staffUserId,
        post.name,
        post.body,
        post.spoiler,
        at.toISOString(),
      ]);
      await recountReplies(tx, orgId, [t.id]);
      await tellThread(tx, orgId, { id: post.id, threadId: t.id, authorId: null }, at);
      return post.id;
    });
  }

  /** Mutes in force, those that end last first. */
  mutes(orgId: OrgId, now: Date, learnerId?: string): Promise<readonly Mute[]> {
    return this.#staff(orgId, async (tx) =>
      (
        await tx.query<{ id: string; learner_id: string; name: string; reason: string; starts_at: string | Date; ends_at: string | Date; created_by: string }>(
          `SELECT m.id, m.learner_id, l.name, m.reason, m.starts_at, m.ends_at, m.created_by FROM learn_mutes m JOIN learners l ON l.id = m.learner_id
            WHERE m.org_id = $1 AND m.lifted_at IS NULL AND m.ends_at > $2 AND ($3::text IS NULL OR m.learner_id = $3) ORDER BY m.ends_at DESC, m.id LIMIT 200`,
          [orgId, now.toISOString(), learnerId ?? null],
        )
      ).map((m) => ({ id: m.id, learnerId: m.learner_id, name: m.name, reason: m.reason, startsAt: iso(m.starts_at), endsAt: iso(m.ends_at), by: m.created_by })),
    );
  }

  /** False: no such learner. */
  addMute(orgId: OrgId, mute: { readonly id: string; readonly learnerId: string; readonly reason: string; readonly from: Date; readonly until: Date; readonly by: string }): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query(
        `INSERT INTO learn_mutes (org_id, id, learner_id, reason, starts_at, ends_at, created_by) SELECT $1, $2, l.id, $4, $5, $6, $7 FROM learners l WHERE l.org_id = $1 AND l.id = $3 AND l.erased_at IS NULL RETURNING id`,
        [orgId, mute.id, mute.learnerId, mute.reason, mute.from.toISOString(), mute.until.toISOString(), mute.by],
      );
      return rows.length > 0;
    });
  }

  /** The learner it was on; null when there is no such mute in force. */
  liftMute(orgId: OrgId, id: string, by: string): Promise<string | null> {
    return this.#staff(orgId, async (tx) => (await tx.query<{ learner_id: string }>(`UPDATE learn_mutes SET lifted_at = now(), lifted_by = $3 WHERE org_id = $1 AND id = $2 AND lifted_at IS NULL RETURNING learner_id`, [orgId, id, by]))[0]?.learner_id ?? null);
  }
}
