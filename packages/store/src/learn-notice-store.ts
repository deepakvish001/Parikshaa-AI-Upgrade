import { DEFAULT_NOTICE_CHOICES, NOTICE_KINDS, type NoticeKind, type OrgId, type PostTarget, type ReportStatus } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner, practiceStaff } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * What is new for a learner, and telling them (migration 0112). A store that answers somebody calls `tellLearners` or
 * `tellThread` in the transaction of the answer itself, so there is a notice exactly when there is an answer. A notice
 * holds ids and no words. The outbox item that sends it waits a few minutes, so that several answers go as one message
 * and a learner who is reading gets none (`facts` leaves out what they have seen, and what is hidden by then).
 */

/** Notices written within one window go together, once it is over and `WAIT` more has passed. */
export const NOTICE_WINDOW_MS = 10 * 60_000;
const WAIT_MS = 2 * 60_000;
/** One not sent by then (the mail was down) says nothing new any more. */
const STALE_MS = 7 * 86_400_000;
const KEPT_DAYS = 90;

export type NoticeAbout = "message" | "status" | "post" | "comment" | "experience" | "story" | "solution" | "proctored" | "practice";
export type NoticeOutcome = "hidden" | "shown" | "published" | "rejected" | "removed" | ReportStatus;
export interface NewNotice {
  /** The same thing is one notice: a second one with this id is not written. */
  readonly id: string;
  readonly kind: NoticeKind;
  readonly about: NoticeAbout;
  readonly refId: string;
  readonly outcome?: NoticeOutcome;
}
export interface Notice extends Omit<NewNotice, "outcome"> {
  readonly outcome: string | null;
  readonly createdAt: string;
}

/** A learner's own choice; without one, the default. `p` is learn_notice_prefs, `kind` a parameter. */
const CHOSEN = (kind: string) => `CASE ${kind} ${NOTICE_KINDS.map((k) => `WHEN '${k}' THEN coalesce(p.${k}, ${DEFAULT_NOTICE_CHOICES[k]})`).join(" ")} ELSE false END`;

/** Notes something for these learners, those who want to hear of it, and queues the message that will say it. In the staff scope of the caller's transaction. */
export async function tellLearners(tx: SqlExecutor, orgId: OrgId, learnerIds: readonly string[], notice: NewNotice, at: Date): Promise<void> {
  if (learnerIds.length === 0) return;
  const told = await tx.query<{ learner_id: string }>(
    `INSERT INTO learn_notices (org_id, learner_id, id, kind, about, ref_id, outcome, created_at)
     SELECT l.org_id, l.id, $3, $4, $5, $6, $7, $8::timestamptz
       FROM learners l LEFT JOIN learn_notice_prefs p ON p.org_id = l.org_id AND p.learner_id = l.id
      WHERE l.org_id = $1 AND l.id = ANY($2::text[]) AND l.erased_at IS NULL AND ${CHOSEN("$4::text")}
     ON CONFLICT DO NOTHING RETURNING learner_id`,
    [orgId, [...learnerIds], notice.id, notice.kind, notice.about, notice.refId, notice.outcome ?? null, at.toISOString()],
  );
  if (told.length === 0) return;
  const window = Math.floor(at.getTime() / NOTICE_WINDOW_MS) + 1;
  // One item for a learner and a window: its fixed id folds the rest of the window into it. Written in one order, or two
  // answers to the same people at once could wait for each other.
  await tx.query(
    `INSERT INTO outbox (id, org_id, kind, subject, purpose, send_after)
     SELECT 'learn_notice:' || $1 || ':' || t.id || ':' || $3::text, $1, 'learner_email', jsonb_build_object('learnerId', t.id), 'learn_notice', $4::timestamptz FROM unnest($2::text[]) AS t (id)
     ON CONFLICT (id) DO NOTHING`,
    [orgId, told.map((r) => r.learner_id).sort(), String(window), new Date(window * NOTICE_WINDOW_MS + WAIT_MS).toISOString()],
  );
}

const UP = (c: string) => `(${c}.hidden_at IS NULL AND ${c}.held_at IS NULL AND ${c}.deleted_at IS NULL)`;
/** A thread with a reply by somebody else, up now, that the learner of the row `f` has not read; its page still published. */
const THREAD_NEWS = (f: string) => `(${f}.news_at > ${f}.seen_at AND EXISTS (
  SELECT 1 FROM practice_comments n LEFT JOIN practice_problems np ON np.org_id = n.org_id AND np.id = n.problem_id LEFT JOIN prep_lessons nl ON nl.org_id = n.org_id AND nl.id = n.lesson_id
   WHERE n.org_id = ${f}.org_id AND n.parent_id = ${f}.thread_id AND n.learner_id IS DISTINCT FROM ${f}.learner_id AND n.created_at > ${f}.seen_at AND ${UP("n")} AND coalesce(np.published, nl.published)))`;

/** A reply in a discussion: news to everyone else who wrote in it. The caller holds the thread's row, so two replies wait for each other. */
export async function tellThread(tx: SqlExecutor, orgId: OrgId, reply: { readonly id: string; readonly threadId: string; readonly authorId: string | null }, at: Date): Promise<void> {
  if (reply.authorId !== null) await tx.query(`UPDATE learn_thread_follows SET seen_at = greatest(seen_at, $4) WHERE org_id = $1 AND learner_id = $2 AND thread_id = $3`, [orgId, reply.authorId, reply.threadId, at]);
  const others = await tx.query<{ learner_id: string }>(
    `INSERT INTO learn_thread_follows (org_id, learner_id, thread_id, seen_at, news_at)
     SELECT c.org_id, c.learner_id, $2, least(max(c.created_at), $4::timestamptz - interval '1 millisecond'), $4 FROM practice_comments c
      WHERE c.org_id = $1 AND (c.id = $2 OR c.parent_id = $2) AND c.learner_id IS NOT NULL AND c.learner_id IS DISTINCT FROM $3 AND c.deleted_at IS NULL
      GROUP BY c.org_id, c.learner_id ORDER BY c.learner_id
     ON CONFLICT (org_id, learner_id, thread_id) DO UPDATE SET news_at = greatest(learn_thread_follows.news_at, excluded.news_at) RETURNING learner_id`,
    [orgId, reply.threadId, reply.authorId, at],
  );
  await tellLearners(tx, orgId, others.map((r) => r.learner_id), { id: `reply:${reply.id}`, kind: "replies", about: "post", refId: reply.id }, at);
}

/** A learner took back a post: with none left of theirs in the thread it is not theirs to follow. */
export async function leaveThread(tx: SqlExecutor, orgId: OrgId, learnerId: string, threadId: string): Promise<void> {
  await tx.query(
    `DELETE FROM learn_thread_follows f WHERE f.org_id = $1 AND f.learner_id = $2 AND f.thread_id = $3
        AND NOT EXISTS (SELECT 1 FROM practice_comments c WHERE c.org_id = $1 AND c.learner_id = $2 AND (c.id = $3 OR c.parent_id = $3) AND c.deleted_at IS NULL)`,
    [orgId, learnerId, threadId],
  );
}

/** Those of these threads with replies the learner has not read. In the staff scope. */
export async function threadsWithNews(tx: SqlExecutor, orgId: OrgId, learnerId: string, threads: readonly string[]): Promise<ReadonlySet<string>> {
  if (threads.length === 0 || learnerId === "") return new Set();
  const rows = await tx.query<{ thread_id: string }>(`SELECT f.thread_id FROM learn_thread_follows f WHERE f.org_id = $1 AND f.learner_id = $2 AND f.thread_id = ANY($3::text[]) AND ${THREAD_NEWS("f")}`, [orgId, learnerId, [...threads]]);
  return new Set(rows.map((r) => r.thread_id));
}

/** What a moderator decided about something a learner wrote. */
export const tellDecision = (tx: SqlExecutor, orgId: OrgId, learnerId: string | null, about: Extract<NoticeAbout, "comment" | "experience" | "story" | "solution">, refId: string, outcome: NoticeOutcome, at: Date): Promise<void> =>
  learnerId === null ? Promise.resolve() : tellLearners(tx, orgId, [learnerId], { id: `${about}:${refId}:${outcome}:${at.getTime()}`, kind: "decisions", about, refId, outcome }, at);

/** One thing to say, as it stands when the message goes. */
export type NoticeFact =
  | { readonly kind: "help"; readonly reportId: string; readonly title: string | null; readonly reply: string | null; readonly status: ReportStatus | null }
  | { readonly kind: "replies"; readonly threadId: string; readonly postId: string; readonly on: { readonly kind: PostTarget; readonly id: string; readonly slug: string; readonly title: string }; readonly body: string; readonly spoiler: boolean }
  | { readonly kind: "decisions"; readonly about: "comment" | "experience" | "story" | "solution"; readonly refId: string; readonly outcome: string; readonly title: string; readonly reason: string | null }
  | { readonly kind: "editorials"; readonly contest: "proctored" | "practice"; readonly slug: string; readonly title: string };

export interface News {
  /** Reports with a reply or a new status not opened yet. */
  readonly reports: number;
  /** Discussions they wrote in, with replies by others they have not read. */
  readonly posts: number;
}

export class LearnNoticeStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.sql = sql;
  }

  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.sql, practiceStaff(orgId), fn);
  }

  /** One read for both counts, each by its own index; `shut`, problems whose discussion is closed now (a contest runs with them). */
  news(orgId: OrgId, learnerId: string, want: { readonly reports: boolean; readonly posts: boolean }, shut: readonly string[]): Promise<News> {
    return this.#staff(orgId, async (tx) => {
      const [r] = await tx.query<{ reports: number; posts: number }>(
        `SELECT CASE WHEN $3 THEN (SELECT count(*) FROM learn_reports r WHERE r.org_id = $1 AND r.learner_id = $2 AND r.news_at > r.seen_at) ELSE 0 END::int AS reports,
                CASE WHEN $4 THEN (SELECT count(*) FROM learn_thread_follows f JOIN practice_comments t ON t.org_id = f.org_id AND t.id = f.thread_id
                                    WHERE f.org_id = $1 AND f.learner_id = $2 AND ${THREAD_NEWS("f")} AND (t.problem_id IS NULL OR t.problem_id <> ALL ($5::text[]))) ELSE 0 END::int AS posts`,
        [orgId, learnerId, want.reports, want.posts, [...shut]],
      );
      return { reports: Number(r!.reports), posts: Number(r!.posts) };
    });
  }

  /** The learner has read this thread up to one of its posts. False: they follow no such thread. */
  async threadSeen(orgId: OrgId, learnerId: string, threadId: string, upTo: string): Promise<boolean> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query(
        `UPDATE learn_thread_follows f SET seen_at = greatest(f.seen_at, c.created_at) FROM practice_comments c
          WHERE f.org_id = $1 AND f.learner_id = $2 AND f.thread_id = $3 AND c.org_id = f.org_id AND c.id = $4 AND coalesce(c.parent_id, c.id) = f.thread_id RETURNING f.thread_id`,
        [orgId, learnerId, threadId, upTo],
      ),
    );
    return rows.length > 0;
  }

  // --- a learner's choices ----------------------------------------------------------------------------------------

  async choices(orgId: OrgId, learnerId: string): Promise<Readonly<Record<NoticeKind, boolean>>> {
    const [row] = await learnScoped(this.sql, practiceLearner(orgId, learnerId), (tx) => tx.query<Record<NoticeKind, boolean>>(`SELECT help, replies, decisions, editorials FROM learn_notice_prefs WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]));
    return row ?? DEFAULT_NOTICE_CHOICES;
  }

  /** Sets one or more kinds; the others stay as they are. False: no such learner. */
  async choose(orgId: OrgId, learnerId: string, change: Partial<Record<NoticeKind, boolean>>): Promise<boolean> {
    const to = NOTICE_KINDS.map((k) => change[k] ?? null);
    const rows = await this.#staff(orgId, (tx) =>
      tx.query(
        `INSERT INTO learn_notice_prefs (org_id, learner_id, ${NOTICE_KINDS.join(", ")})
         SELECT $1, l.id, ${NOTICE_KINDS.map((k, i) => `coalesce($${i + 3}::boolean, ${DEFAULT_NOTICE_CHOICES[k]})`).join(", ")} FROM learners l WHERE l.org_id = $1 AND l.id = $2 AND l.erased_at IS NULL
         ON CONFLICT (org_id, learner_id) DO UPDATE SET ${NOTICE_KINDS.map((k, i) => `${k} = coalesce($${i + 3}::boolean, learn_notice_prefs.${k})`).join(", ")}, updated_at = now() RETURNING learner_id`,
        [orgId, learnerId, ...to],
      ),
    );
    return rows.length > 0;
  }

  // --- the message ------------------------------------------------------------------------------------------------

  /**
   * Takes what waits for a learner into one message, `mailId` (the outbox item's id). The same item again gets the same
   * notices. "full": the day's messages are used up, and what waits goes on waiting.
   */
  take(orgId: OrgId, learnerId: string, mailId: string, at: { readonly now: Date; readonly day: string; readonly perDay: number }): Promise<readonly Notice[] | "full"> {
    const fields = `id, kind, about, ref_id AS "refId", outcome, created_at`;
    const read = (rows: readonly (Omit<Notice, "createdAt"> & { created_at: string | Date })[]) => rows.map(({ created_at, ...n }): Notice => ({ ...n, createdAt: new Date(created_at).toISOString() })).sort((a, b) => a.createdAt.localeCompare(b.createdAt) || a.id.localeCompare(b.id));
    return this.#staff(orgId, async (tx) => {
      // Two workers with two items of one learner: one at a time, or both would find room in the day.
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`learn_notice:${orgId}:${learnerId}`]);
      const mine = await tx.query(`SELECT id FROM learn_notice_mails WHERE org_id = $1 AND id = $2`, [orgId, mailId]);
      if (mine.length > 0) return read(await tx.query(`SELECT ${fields} FROM learn_notices WHERE org_id = $1 AND learner_id = $2 AND mail_id = $3`, [orgId, learnerId, mailId]));
      const waiting = await tx.query(`SELECT 1 FROM learn_notices WHERE org_id = $1 AND learner_id = $2 AND mail_id IS NULL LIMIT 1`, [orgId, learnerId]);
      if (waiting.length === 0) return [];
      const [sent] = await tx.query<{ n: number }>(`SELECT count(*)::int AS n FROM learn_notice_mails WHERE org_id = $1 AND learner_id = $2 AND day = $3::date`, [orgId, learnerId, at.day]);
      if (Number(sent!.n) >= at.perDay) return "full";
      await tx.query(`INSERT INTO learn_notice_mails (org_id, id, learner_id, day, created_at) VALUES ($1, $2, $3, $4::date, $5)`, [orgId, mailId, learnerId, at.day, at.now]);
      const taken = read(await tx.query(`UPDATE learn_notices SET mail_id = $3 WHERE org_id = $1 AND learner_id = $2 AND mail_id IS NULL RETURNING ${fields}`, [orgId, learnerId, mailId]));
      return taken.filter((n) => Date.parse(n.createdAt) > at.now.getTime() - STALE_MS);
    });
  }

  /** Nothing was left to say: the message does not count among the day's. */
  async drop(orgId: OrgId, mailId: string): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`DELETE FROM learn_notice_mails WHERE org_id = $1 AND id = $2 AND emailed_at IS NULL AND pushed_at IS NULL`, [orgId, mailId]));
  }

  /** Marks a way of sending as tried, before it is; false when it was already. A server that stops in between sends nothing twice. */
  async begin(orgId: OrgId, mailId: string, way: "emailed_at" | "pushed_at", at: Date): Promise<boolean> {
    return (await this.#staff(orgId, (tx) => tx.query(`UPDATE learn_notice_mails SET ${way} = $3 WHERE org_id = $1 AND id = $2 AND ${way} IS NULL RETURNING id`, [orgId, mailId, at]))).length > 0;
  }

  /** It was refused: the next try may send it. */
  async undo(orgId: OrgId, mailId: string, way: "emailed_at" | "pushed_at"): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE learn_notice_mails SET ${way} = NULL WHERE org_id = $1 AND id = $2`, [orgId, mailId]));
  }

  /** What each notice says now, in their order: nothing the learner has read since, that was taken back, or that is hidden. */
  facts(orgId: OrgId, learnerId: string, notices: readonly Notice[]): Promise<readonly NoticeFact[]> {
    const refs = (...about: readonly NoticeAbout[]) => notices.filter((n) => about.includes(n.about)).map((n) => n.refId);
    return this.#staff(orgId, async (tx) => {
      const found = new Map<string, NoticeFact>();
      const messages = refs("message");
      if (messages.length > 0) {
        const rows = await tx.query<{ id: string; body: string; report_id: string; title: string | null }>(
          `SELECT m.id, m.body, r.id AS report_id, r.ref_title AS title FROM learn_report_messages m JOIN learn_reports r ON r.org_id = m.org_id AND r.id = m.report_id
            WHERE m.org_id = $1 AND r.learner_id = $2 AND m.id = ANY($3::text[]) AND m.author = 'staff' AND NOT m.internal AND m.created_at > r.seen_at`,
          [orgId, learnerId, messages],
        );
        for (const r of rows) found.set(`message:${r.id}`, { kind: "help", reportId: r.report_id, title: r.title, reply: r.body, status: null });
      }
      const statuses = refs("status");
      if (statuses.length > 0) {
        const rows = await tx.query<{ id: string; status: ReportStatus; title: string | null; seen_at: string | Date }>(`SELECT id, status, ref_title AS title, seen_at FROM learn_reports WHERE org_id = $1 AND learner_id = $2 AND id = ANY($3::text[])`, [orgId, learnerId, statuses]);
        const by = new Map(rows.map((r) => [r.id, r]));
        for (const n of notices) {
          const r = n.about === "status" ? by.get(n.refId) : undefined;
          if (r !== undefined && r.status === n.outcome && Date.parse(n.createdAt) > new Date(r.seen_at).getTime()) found.set(`status:${n.refId}`, { kind: "help", reportId: r.id, title: r.title, reply: null, status: r.status });
        }
      }
      const posts = refs("post");
      if (posts.length > 0) {
        const rows = await tx.query<{ id: string; thread_id: string; body: string; spoiler: boolean; kind: PostTarget; target: string; slug: string; title: string }>(
          `SELECT c.id, c.parent_id AS thread_id, left(c.body, 2000) AS body, c.spoiler, CASE WHEN c.problem_id IS NULL THEN 'lesson' ELSE 'problem' END AS kind, coalesce(p.id, l.id) AS target, coalesce(p.slug, l.slug) AS slug, coalesce(p.title, l.title) AS title
             FROM practice_comments c JOIN learn_thread_follows f ON f.org_id = c.org_id AND f.thread_id = c.parent_id AND f.learner_id = $2
             LEFT JOIN practice_problems p ON p.org_id = c.org_id AND p.id = c.problem_id LEFT JOIN prep_lessons l ON l.org_id = c.org_id AND l.id = c.lesson_id
            WHERE c.org_id = $1 AND c.id = ANY($3::text[]) AND ${UP("c")} AND c.created_at > f.seen_at AND coalesce(p.published, l.published)`,
          [orgId, learnerId, posts],
        );
        for (const r of rows) found.set(`post:${r.id}`, { kind: "replies", threadId: r.thread_id, postId: r.id, on: { kind: r.kind, id: r.target, slug: r.slug, title: r.title }, body: r.body, spoiler: r.spoiler });
      }
      const decided = refs("comment", "experience", "story", "solution");
      if (decided.length > 0) {
        // As My posts names them; `outcome` is where each stands now.
        const rows = await tx.query<{ about: "comment" | "experience" | "story" | "solution"; id: string; title: string; now: string; reason: string | null }>(
          `SELECT 'comment' AS about, m.id, coalesce(p.title, l.title, '') AS title, CASE WHEN m.hidden_at IS NOT NULL THEN 'hidden' WHEN m.held_at IS NOT NULL THEN 'held' ELSE 'up' END AS now, m.hidden_reason AS reason
             FROM practice_comments m LEFT JOIN practice_problems p ON p.org_id = m.org_id AND p.id = m.problem_id LEFT JOIN prep_lessons l ON l.org_id = m.org_id AND l.id = m.lesson_id
            WHERE m.org_id = $1 AND m.learner_id = $2 AND m.deleted_at IS NULL AND m.id = ANY($3::text[])
           UNION ALL SELECT 'experience', e.id, c.name || ', ' || e.role, CASE e.status WHEN 'published' THEN 'up' WHEN 'rejected' THEN 'hidden' ELSE e.status END, NULL
             FROM prep_experiences e JOIN prep_companies c ON c.org_id = e.org_id AND c.id = e.company_id WHERE e.org_id = $1 AND e.learner_id = $2 AND e.id = ANY($3::text[])
           UNION ALL SELECT 'story', t.id, t.company || ', ' || t.role, CASE t.status WHEN 'published' THEN 'up' WHEN 'rejected' THEN 'hidden' ELSE t.status END, NULL
             FROM prep_stories t WHERE t.org_id = $1 AND t.learner_id = $2 AND t.id = ANY($3::text[])
           UNION ALL SELECT 'solution', s.id, p.title, CASE WHEN s.hidden_at IS NULL THEN 'up' ELSE 'hidden' END, NULL
             FROM prep_code_shares s JOIN practice_problems p ON p.org_id = s.org_id AND p.id = s.problem_id WHERE s.org_id = $1 AND s.learner_id = $2 AND s.listed AND s.id = ANY($3::text[])`,
          [orgId, learnerId, decided],
        );
        const by = new Map(rows.map((r) => [`${r.about}:${r.id}`, r]));
        for (const n of notices) {
          const r = by.get(`${n.about}:${n.refId}`);
          if (r === undefined || n.outcome === null) continue;
          // Decided again since: only the decision that stands is told.
          if ((n.outcome === "shown" || n.outcome === "published" ? "up" : "hidden") !== r.now) continue;
          found.set(`${n.about}:${n.refId}`, { kind: "decisions", about: r.about, refId: r.id, outcome: n.outcome, title: r.title, reason: n.outcome === "hidden" ? r.reason : null });
        }
      }
      for (const contest of ["proctored", "practice"] as const) {
        const ids = refs(contest);
        if (ids.length === 0) continue;
        const rows = await tx.query<{ id: string; slug: string; title: string }>(
          `SELECT c.id, c.slug, c.title FROM ${contest === "proctored" ? "exam_contests" : "contests"} c JOIN learn_contest_after a ON a.org_id = c.org_id AND a.kind = $3 AND a.contest_id = c.id AND a.released_at IS NOT NULL
            WHERE c.org_id = $1 AND c.id = ANY($2::text[])`,
          [orgId, ids, contest],
        );
        for (const r of rows) found.set(`${contest}:${r.id}`, { kind: "editorials", contest, slug: r.slug, title: r.title });
      }
      const said = new Set<string>();
      return notices.flatMap((n) => {
        const key = `${n.about}:${n.refId}`;
        const fact = found.get(key);
        if (fact === undefined || said.has(key)) return [];
        said.add(key);
        return [fact];
      });
    });
  }

  /** Old notices and messages go: they are kept against sending twice, and for the learner's own download. */
  async sweep(orgId: OrgId, now: Date): Promise<void> {
    const before = new Date(now.getTime() - KEPT_DAYS * 86_400_000);
    await this.#staff(orgId, async (tx) => {
      await tx.query(`DELETE FROM learn_notices WHERE org_id = $1 AND created_at < $2`, [orgId, before]);
      await tx.query(`DELETE FROM learn_notice_mails WHERE org_id = $1 AND created_at < $2`, [orgId, before]);
    });
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_NOTICES_DATA: LearnerDataPart = {
  key: "notices",
  erase: async (tx, orgId, learnerId) => {
    for (const table of ["learn_notice_prefs", "learn_notices", "learn_notice_mails", "learn_thread_follows"]) await tx.query(`DELETE FROM ${table} WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  read: async (tx, orgId, learnerId) => {
    const choices = (await tx.query(`SELECT help, replies, decisions, editorials, updated_at FROM learn_notice_prefs WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]))[0] ?? null;
    const notices = await tx.query(`SELECT kind, about, outcome, created_at FROM learn_notices WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at DESC LIMIT 2000`, [orgId, learnerId]);
    const messages = await tx.query(`SELECT emailed_at, pushed_at FROM learn_notice_mails WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at DESC LIMIT 2000`, [orgId, learnerId]);
    const threadsRead = await tx.query(`SELECT thread_id AS thread, seen_at FROM learn_thread_follows WHERE org_id = $1 AND learner_id = $2 ORDER BY seen_at DESC LIMIT 2000`, [orgId, learnerId]);
    return choices === null && notices.length === 0 && messages.length === 0 && threadsRead.length === 0 ? null : { choices, notices, messages, threadsRead };
  },
};
