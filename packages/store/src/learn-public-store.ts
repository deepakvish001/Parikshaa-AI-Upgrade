import type { BlogDraft, HallStatus, OrgId, PublicPage, PublicPageId, PublicText, ReferralRewardState } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceStaff } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Landing, blog, pricing, referral, hall of fame (TP8): its tables (migration 0109). Lane H's own file (docs/learn/launch/tp-all/SEAM.md). Every read and write runs in
 * `learnScoped` (learn-catalog-store.ts), in the staff scope: the server reads for a visitor what is published, and
 * only that. The shapes are core's (learn-public.ts), checked by the API before a save.
 */

/** A save or a publish that named a version the page or post no longer has: someone else saved in between. */
export class PublicChanged extends Error {
  constructor(readonly current: number) {
    super("Someone else changed this since you opened it; reload it and save again");
  }
}
/** Staff put up a story by a name, or a yes, that is no longer the one they read: the learner changed it in between. */
export class HallEntryChanged extends Error {
  constructor() {
    super("The learner changed this since you opened it. Read it again before it goes up");
  }
}
/** Another post has the address. */
export class BlogSlugTaken extends Error {
  constructor() {
    super("Another post has that address");
  }
}

export interface StoredPage {
  readonly id: PublicPageId;
  readonly draft: PublicPage;
  readonly live: PublicPage | null;
  readonly version: number;
  readonly liveVersion: number | null;
  readonly updatedBy: string;
  readonly updatedAt: string;
  readonly publishedBy: string | null;
  readonly publishedAt: string | null;
}
export type StoredPageRow = Omit<StoredPage, "draft" | "live">;

/** A post's words without its body: what `draft` and `card` hold. */
export type BlogHead = Omit<BlogDraft, "body"> & { readonly minutes: number };

export interface StoredBlogPost {
  readonly id: string;
  readonly draft: BlogHead;
  readonly card: BlogHead | null;
  readonly version: number;
  readonly liveVersion: number | null;
  readonly views: number;
  readonly firstPublishedAt: string | null;
  readonly publishedAt: string | null;
  readonly updatedBy: string;
  readonly updatedAt: string;
}

export interface HallEntry {
  readonly storyId: string;
  readonly learnerId: string;
  readonly shownName: string;
  readonly company: string;
  readonly role: string;
  readonly story: string;
  readonly consentVersion: number;
  readonly consentAt: string;
  readonly status: HallStatus;
  readonly position: number;
  readonly decidedBy: string | null;
}

/** A learner's request to be rung about a plan. */
export interface CallbackRow {
  readonly id: string;
  readonly name: string;
  readonly phone: string;
  readonly question: string;
  readonly askedAt: string;
  readonly doneAt: string | null;
  readonly doneBy: string | null;
}

export interface HallMine {
  readonly storyId: string;
  readonly company: string;
  readonly role: string;
  readonly authorName: string;
  readonly storyStatus: "pending" | "published" | "rejected";
  readonly shownName: string | null;
  readonly status: HallStatus | null;
  readonly consentAt: string | null;
}

export interface ReferralCode {
  readonly learnerId: string;
  readonly code: string;
  readonly createdAt: string;
  readonly stoppedAt: string | null;
}

export interface ReferralRewardRow {
  readonly orderId: string;
  readonly amountPaise: number;
  readonly state: ReferralRewardState;
  readonly earnedAt: string;
  readonly dueAt: string;
  readonly note: string;
}
export interface StaffRewardRow extends ReferralRewardRow {
  readonly learnerId: string | null;
  readonly learner: string | null;
  readonly decidedBy: string | null;
}
export interface StaffCodeRow extends ReferralCode {
  readonly learner: string;
  readonly friends: number;
}

/** What marks an invite code's coupon among staff's own (prep-plus-store.ts leaves these out of the list of coupons). */
export const REFERRAL_AFFILIATE = "Learner referral";

const json = (value: unknown): unknown => (typeof value === "string" ? (JSON.parse(value) as unknown) : value);
const iso = (value: string | Date) => new Date(value).toISOString();
const isoOrNull = (value: string | Date | null) => (value === null ? null : iso(value));

interface PageRow {
  id: PublicPageId;
  version: number;
  live_version: number | null;
  updated_by: string;
  updated_at: string | Date;
  published_by: string | null;
  published_at: string | Date | null;
}
const PAGE_HEAD = "id, version, live_version, updated_by, updated_at, published_by, published_at";
const pageHead = (r: PageRow): StoredPageRow => ({
  id: r.id,
  version: Number(r.version),
  liveVersion: r.live_version === null ? null : Number(r.live_version),
  updatedBy: r.updated_by,
  updatedAt: iso(r.updated_at),
  publishedBy: r.published_by,
  publishedAt: isoOrNull(r.published_at),
});
const toPage = (r: PageRow & { draft: unknown; live: unknown }): StoredPage => ({ ...pageHead(r), draft: json(r.draft) as PublicPage, live: (json(r.live) ?? null) as PublicPage | null });

interface PostRow {
  id: string;
  draft: unknown;
  card: unknown;
  version: number;
  live_version: number | null;
  views: number;
  first_published_at: string | Date | null;
  published_at: string | Date | null;
  updated_by: string;
  updated_at: string | Date;
}
const POST_HEAD = "id, draft, card, version, live_version, views, first_published_at, published_at, updated_by, updated_at";
const toPost = (r: PostRow): StoredBlogPost => ({
  id: r.id,
  draft: json(r.draft) as BlogHead,
  card: (json(r.card) ?? null) as BlogHead | null,
  version: Number(r.version),
  liveVersion: r.live_version === null ? null : Number(r.live_version),
  views: Number(r.views),
  firstPublishedAt: isoOrNull(r.first_published_at),
  publishedAt: isoOrNull(r.published_at),
  updatedBy: r.updated_by,
  updatedAt: iso(r.updated_at),
});
const headOf = (draft: BlogDraft, minutes: number): BlogHead => {
  const { body: _, ...head } = draft;
  return { ...head, minutes };
};
const isUnique = (error: unknown) => (error as { code?: string }).code === "23505";

export class LearnPublicStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.sql = sql;
  }

  #staff<T>(orgId: OrgId, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return learnScoped(this.sql, practiceStaff(orgId), fn);
  }

  // --- pages ---------------------------------------------------------------------------------------

  /** Every page that was ever saved, without its words. */
  async pages(orgId: OrgId): Promise<readonly StoredPageRow[]> {
    return (await this.#staff(orgId, (tx) => tx.query<PageRow>(`SELECT ${PAGE_HEAD} FROM learn_public_pages WHERE org_id = $1 ORDER BY id`, [orgId]))).map(pageHead);
  }

  async page(orgId: OrgId, id: PublicPageId): Promise<StoredPage | null> {
    const rows = await this.#staff(orgId, (tx) => tx.query<PageRow & { draft: unknown; live: unknown }>(`SELECT ${PAGE_HEAD}, draft, live FROM learn_public_pages WHERE org_id = $1 AND id = $2`, [orgId, id]));
    return rows[0] === undefined ? null : toPage(rows[0]);
  }

  /** What is published of a page, and when; null when nothing is. */
  async livePage(orgId: OrgId, id: PublicPageId): Promise<{ readonly page: PublicPage; readonly publishedAt: string; readonly publishedBy: string | null } | null> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ live: unknown; published_at: string | Date; published_by: string | null }>(`SELECT live, published_at, published_by FROM learn_public_pages WHERE org_id = $1 AND id = $2 AND live IS NOT NULL`, [orgId, id]),
    );
    return rows[0] === undefined ? null : { page: json(rows[0].live) as PublicPage, publishedAt: iso(rows[0].published_at), publishedBy: rows[0].published_by };
  }

  /** Save the draft. `expected`: the version it was read at, 0 for a page never saved. */
  async savePage(orgId: OrgId, id: PublicPageId, draft: PublicPage, expected: number, by: string): Promise<StoredPage> {
    return this.#staff(orgId, async (tx) => {
      const rows =
        expected === 0
          ? await tx.query<PageRow & { draft: unknown; live: unknown }>(
              `INSERT INTO learn_public_pages (org_id, id, draft, updated_by) VALUES ($1, $2, $3::jsonb, $4) ON CONFLICT (org_id, id) DO NOTHING RETURNING ${PAGE_HEAD}, draft, live`,
              [orgId, id, JSON.stringify(draft), by],
            )
          : await tx.query<PageRow & { draft: unknown; live: unknown }>(
              `UPDATE learn_public_pages SET draft = $3::jsonb, updated_by = $4, updated_at = now(), version = version + 1
                WHERE org_id = $1 AND id = $2 AND version = $5 RETURNING ${PAGE_HEAD}, draft, live`,
              [orgId, id, JSON.stringify(draft), by, expected],
            );
      if (rows[0] === undefined) throw new PublicChanged(await versionOf(tx, orgId, "learn_public_pages", id));
      return toPage(rows[0]);
    });
  }

  /** Publish the draft as it is at `expected`, or take the page down. Null when it was never saved. */
  async setPageLive(orgId: OrgId, id: PublicPageId, live: boolean, expected: number, by: string, at: Date): Promise<StoredPage | null> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<PageRow & { draft: unknown; live: unknown }>(
        live
          ? `UPDATE learn_public_pages SET live = draft, live_version = version, published_by = $4, published_at = $5 WHERE org_id = $1 AND id = $2 AND version = $3 RETURNING ${PAGE_HEAD}, draft, live`
          : `UPDATE learn_public_pages SET live = NULL, live_version = NULL, published_by = $4, published_at = NULL
              WHERE org_id = $1 AND id = $2 AND version = $3 RETURNING ${PAGE_HEAD}, draft, live`,
        live ? [orgId, id, expected, by, at] : [orgId, id, expected, by],
      );
      if (rows[0] !== undefined) return toPage(rows[0]);
      const current = await versionOf(tx, orgId, "learn_public_pages", id);
      if (current === 0) return null;
      throw new PublicChanged(current);
    });
  }

  // --- the blog ------------------------------------------------------------------------------------

  /** Every post as staff see it, without a body, last changed first. */
  async posts(orgId: OrgId): Promise<readonly StoredBlogPost[]> {
    return (await this.#staff(orgId, (tx) => tx.query<PostRow>(`SELECT ${POST_HEAD} FROM learn_blog_posts WHERE org_id = $1 ORDER BY updated_at DESC, id LIMIT 1000`, [orgId]))).map(toPost);
  }

  async post(orgId: OrgId, id: string): Promise<{ readonly post: StoredBlogPost; readonly body: PublicText } | null> {
    const rows = await this.#staff(orgId, (tx) => tx.query<PostRow & { draft_body: unknown }>(`SELECT ${POST_HEAD}, draft_body FROM learn_blog_posts WHERE org_id = $1 AND id = $2`, [orgId, id]));
    return rows[0] === undefined ? null : { post: toPost(rows[0]), body: json(rows[0].draft_body) as PublicText };
  }

  /** Null when the site already has `limit` posts. */
  async addPost(orgId: OrgId, id: string, draft: BlogDraft, minutes: number, by: string, limit: number): Promise<StoredBlogPost | null> {
    try {
      return await this.#staff(orgId, async (tx) => {
        await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`learn-blog:${orgId}`]);
        const [had] = await tx.query<{ n: number | string }>(`SELECT count(*) AS n FROM learn_blog_posts WHERE org_id = $1`, [orgId]);
        if (Number(had?.n ?? 0) >= limit) return null;
        const rows = await tx.query<PostRow>(
          `INSERT INTO learn_blog_posts (org_id, id, slug, draft, draft_body, updated_by) VALUES ($1, $2, $3, $4::jsonb, $5::jsonb, $6) RETURNING ${POST_HEAD}`,
          [orgId, id, draft.slug, JSON.stringify(headOf(draft, minutes)), JSON.stringify(draft.body), by],
        );
        return toPost(rows[0]!);
      });
    } catch (error) {
      if (isUnique(error)) throw new BlogSlugTaken();
      throw error;
    }
  }

  /** Save a draft. A published post keeps its slug whatever the draft says. Null when there is no such post. */
  async savePost(orgId: OrgId, id: string, draft: BlogDraft, minutes: number, expected: number, by: string): Promise<StoredBlogPost | null> {
    try {
      return await this.#staff(orgId, async (tx) => {
        const [was] = await tx.query<{ slug: string; version: number; ever: boolean }>(`SELECT slug, version, first_published_at IS NOT NULL AS ever FROM learn_blog_posts WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
        if (was === undefined) return null;
        if (Number(was.version) !== expected) throw new PublicChanged(Number(was.version));
        const kept = was.ever ? { ...draft, slug: was.slug } : draft;
        const rows = await tx.query<PostRow>(
          `UPDATE learn_blog_posts SET slug = $3, draft = $4::jsonb, draft_body = $5::jsonb, updated_by = $6, updated_at = now(), version = version + 1
            WHERE org_id = $1 AND id = $2 RETURNING ${POST_HEAD}`,
          [orgId, id, kept.slug, JSON.stringify(headOf(kept, minutes)), JSON.stringify(kept.body), by],
        );
        return toPost(rows[0]!);
      });
    } catch (error) {
      if (isUnique(error)) throw new BlogSlugTaken();
      throw error;
    }
  }

  async setPostLive(orgId: OrgId, id: string, live: boolean, expected: number, by: string, at: Date): Promise<StoredBlogPost | null> {
    return this.#staff(orgId, async (tx) => {
      const rows = await tx.query<PostRow>(
        live
          ? `UPDATE learn_blog_posts SET card = draft, live_body = draft_body, live_version = version, published_by = $4, published_at = $5,
                    first_published_at = COALESCE(first_published_at, $5), featured = COALESCE((draft ->> 'featured')::boolean, false),
                    tags = ARRAY(SELECT jsonb_array_elements_text(draft -> 'tags'))
              WHERE org_id = $1 AND id = $2 AND version = $3 RETURNING ${POST_HEAD}`
          : `UPDATE learn_blog_posts SET card = NULL, live_body = NULL, live_version = NULL, featured = false, tags = '{}', published_by = $4, published_at = NULL
              WHERE org_id = $1 AND id = $2 AND version = $3 RETURNING ${POST_HEAD}`,
        live ? [orgId, id, expected, by, at] : [orgId, id, expected, by],
      );
      if (rows[0] !== undefined) return toPost(rows[0]);
      const current = await versionOf(tx, orgId, "learn_blog_posts", id);
      if (current === 0) return null;
      throw new PublicChanged(current);
    });
  }

  /** Delete a post that is not published; false when there is none such. */
  async deletePost(orgId: OrgId, id: string): Promise<boolean> {
    return (await this.#staff(orgId, (tx) => tx.query(`DELETE FROM learn_blog_posts WHERE org_id = $1 AND id = $2 AND card IS NULL RETURNING id`, [orgId, id]))).length > 0;
  }

  /** The published posts, first published last first, without a body: at most 1000, which the API keeps a short while. */
  async livePosts(orgId: OrgId): Promise<readonly { readonly card: BlogHead; readonly views: number; readonly firstPublishedAt: string; readonly publishedAt: string }[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ card: unknown; views: number; first_published_at: string | Date; published_at: string | Date }>(
        `SELECT card, views, first_published_at, published_at FROM learn_blog_posts WHERE org_id = $1 AND card IS NOT NULL ORDER BY first_published_at DESC, id LIMIT 1000`,
        [orgId],
      ),
    );
    return rows.map((r) => ({ card: json(r.card) as BlogHead, views: Number(r.views), firstPublishedAt: iso(r.first_published_at), publishedAt: iso(r.published_at) }));
  }

  async liveBody(orgId: OrgId, slug: string): Promise<PublicText | null> {
    const rows = await this.#staff(orgId, (tx) => tx.query<{ live_body: unknown }>(`SELECT live_body FROM learn_blog_posts WHERE org_id = $1 AND slug = $2 AND card IS NOT NULL`, [orgId, slug]));
    return rows[0] === undefined ? null : (json(rows[0].live_body) as PublicText);
  }

  async countView(orgId: OrgId, slug: string): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`UPDATE learn_blog_posts SET views = views + 1 WHERE org_id = $1 AND slug = $2 AND card IS NOT NULL`, [orgId, slug]));
  }

  // --- hall of fame --------------------------------------------------------------------------------

  /** Entries with their stories; `shownOnly`: what a visitor may see (staff showed it, and the story is still published). */
  async hall(orgId: OrgId, shownOnly: boolean): Promise<readonly HallEntry[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{
        story_id: string;
        learner_id: string;
        shown_name: string;
        company: string;
        role: string;
        story: string;
        consent_version: number;
        consent_at: string | Date;
        status: HallStatus;
        position: number;
        decided_by: string | null;
      }>(
        `SELECT e.story_id, e.learner_id, e.shown_name, s.company, s.role, s.story, e.consent_version, e.consent_at, e.status, e.position, e.decided_by
           FROM learn_hall_entries e JOIN prep_stories s ON s.org_id = e.org_id AND s.id = e.story_id
          WHERE e.org_id = $1 AND s.status = 'published' AND (NOT $2::boolean OR e.status = 'shown')
          ORDER BY (e.status = 'waiting') DESC, e.position, e.consent_at DESC, e.story_id LIMIT 500`,
        [orgId, shownOnly],
      ),
    );
    return rows.map((r) => ({
      storyId: r.story_id,
      learnerId: r.learner_id,
      shownName: r.shown_name,
      company: r.company,
      role: r.role,
      story: r.story,
      consentVersion: Number(r.consent_version),
      consentAt: iso(r.consent_at),
      status: r.status,
      position: Number(r.position),
      decidedBy: r.decided_by,
    }));
  }

  /** A learner's stories, and what they agreed to for each. */
  async hallMine(orgId: OrgId, learnerId: string): Promise<readonly HallMine[]> {
    const rows = await learnScoped(this.sql, { orgId, actor: "learner", learnerId }, (tx) =>
      tx.query<{ id: string; company: string; role: string; author_name: string; story_status: HallMine["storyStatus"]; shown_name: string | null; status: HallStatus | null; consent_at: string | Date | null }>(
        `SELECT s.id, s.company, s.role, s.author_name, s.status AS story_status, e.shown_name, e.status, e.consent_at
           FROM prep_stories s LEFT JOIN learn_hall_entries e ON e.org_id = s.org_id AND e.story_id = s.id
          WHERE s.org_id = $1 AND s.learner_id = $2 ORDER BY s.created_at DESC LIMIT 50`,
        [orgId, learnerId],
      ),
    );
    return rows.map((r) => ({
      storyId: r.id,
      company: r.company,
      role: r.role,
      authorName: r.author_name,
      storyStatus: r.story_status,
      shownName: r.shown_name,
      status: r.status,
      consentAt: isoOrNull(r.consent_at),
    }));
  }

  /**
   * A learner says yes to showing a published story of theirs, by the name they chose. Saying it again with another
   * name waits for staff again; with the same name it changes nothing. False when there is no such story of theirs.
   */
  async agreeToHall(orgId: OrgId, learnerId: string, storyId: string, shownName: string, consentVersion: number, at: Date): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const [story] = await tx.query(`SELECT id FROM prep_stories WHERE org_id = $1 AND id = $2 AND learner_id = $3 AND status = 'published'`, [orgId, storyId, learnerId]);
      if (story === undefined) return false;
      await tx.query(
        `INSERT INTO learn_hall_entries (org_id, story_id, learner_id, shown_name, consent_version, consent_at) VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (org_id, story_id) DO UPDATE SET shown_name = $4, consent_version = $5, consent_at = $6, status = 'waiting', decided_by = NULL, decided_at = NULL
          WHERE learn_hall_entries.shown_name <> $4 OR learn_hall_entries.consent_version <> $5`,
        [orgId, storyId, learnerId, shownName, consentVersion, at],
      );
      return true;
    });
  }

  /** The learner takes it back: not shown from now on. False when there was nothing. */
  async leaveHall(orgId: OrgId, learnerId: string, storyId: string): Promise<boolean> {
    return (await this.#staff(orgId, (tx) => tx.query(`DELETE FROM learn_hall_entries WHERE org_id = $1 AND story_id = $2 AND learner_id = $3 RETURNING story_id`, [orgId, storyId, learnerId]))).length > 0;
  }

  /**
   * Staff show or hide what a learner agreed to; never without their yes. False when there is no entry. To show one is
   * to show the name and the yes staff read (`seen`): HallEntryChanged when the learner gave another since. Hiding is
   * always taken.
   */
  async decideHall(orgId: OrgId, storyId: string, status: "shown" | "hidden", position: number, seen: { readonly shownName: string; readonly consentAt: Date }, by: string, at: Date): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const done = await tx.query(
        `UPDATE learn_hall_entries SET status = $3, position = $4, decided_by = $5, decided_at = $6
          WHERE org_id = $1 AND story_id = $2 AND ($3 = 'hidden' OR (shown_name = $7 AND consent_at = $8)) RETURNING story_id`,
        [orgId, storyId, status, position, by, at, seen.shownName, seen.consentAt],
      );
      if (done.length > 0) return true;
      if ((await tx.query(`SELECT 1 FROM learn_hall_entries WHERE org_id = $1 AND story_id = $2`, [orgId, storyId])).length > 0) throw new HallEntryChanged();
      return false;
    });
  }

  // --- callbacks -----------------------------------------------------------------------------------

  /** A learner asks to be rung; asking again while one is open changes that one. */
  async askCallback(orgId: OrgId, learnerId: string, id: string, asked: Pick<CallbackRow, "name" | "phone" | "question">, at: Date): Promise<void> {
    await this.#staff(orgId, (tx) =>
      tx.query(
        `INSERT INTO learn_callbacks (org_id, id, learner_id, name, phone, question, asked_at) VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (org_id, learner_id) WHERE done_at IS NULL DO UPDATE SET name = $4, phone = $5, question = $6, asked_at = $7`,
        [orgId, id, learnerId, asked.name, asked.phone, asked.question, at],
      ),
    );
  }

  /** The learner's open request, or null. */
  async myCallback(orgId: OrgId, learnerId: string): Promise<CallbackRow | null> {
    const [row] = await learnScoped(this.sql, { orgId, actor: "learner", learnerId }, (tx) => tx.query<CallbackSql>(`SELECT ${CALLBACK} FROM learn_callbacks WHERE org_id = $1 AND learner_id = $2 AND done_at IS NULL`, [orgId, learnerId]));
    return row === undefined ? null : toCallback(row);
  }

  /** The learner takes their open request back. */
  async dropCallback(orgId: OrgId, learnerId: string): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`DELETE FROM learn_callbacks WHERE org_id = $1 AND learner_id = $2 AND done_at IS NULL`, [orgId, learnerId]));
  }

  /** The open requests, the longest waiting first, then the answered ones still kept. */
  async callbacks(orgId: OrgId): Promise<readonly CallbackRow[]> {
    return (await this.#staff(orgId, (tx) => tx.query<CallbackSql>(`SELECT ${CALLBACK} FROM learn_callbacks WHERE org_id = $1 ORDER BY (done_at IS NULL) DESC, asked_at, id LIMIT 500`, [orgId]))).map(toCallback);
  }

  async openCallbacks(orgId: OrgId): Promise<number> {
    const [row] = await this.#staff(orgId, (tx) => tx.query<{ n: number | string }>(`SELECT count(*) AS n FROM learn_callbacks WHERE org_id = $1 AND done_at IS NULL`, [orgId]));
    return Number(row?.n ?? 0);
  }

  /** Staff rang them. False when there is no such open request. */
  async closeCallback(orgId: OrgId, id: string, by: string, at: Date): Promise<boolean> {
    return (await this.#staff(orgId, (tx) => tx.query(`UPDATE learn_callbacks SET done_at = $3, done_by = $4 WHERE org_id = $1 AND id = $2 AND done_at IS NULL RETURNING id`, [orgId, id, at, by]))).length > 0;
  }

  /** Lets go of the numbers: of those answered before `done`, and of those asked before `asked` whatever became of them. */
  async forgetCallbacks(orgId: OrgId, before: { readonly done: Date; readonly asked: Date }): Promise<void> {
    await this.#staff(orgId, (tx) => tx.query(`DELETE FROM learn_callbacks WHERE org_id = $1 AND (done_at < $2 OR asked_at < $3)`, [orgId, before.done, before.asked]));
  }

  // --- referral ------------------------------------------------------------------------------------

  async referralCode(orgId: OrgId, by: { readonly learnerId: string } | { readonly code: string }): Promise<ReferralCode | null> {
    const [column, value] = "code" in by ? ["code", by.code] : ["learner_id", by.learnerId];
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ learner_id: string; code: string; created_at: string | Date; stopped_at: string | Date | null }>(`SELECT learner_id, code, created_at, stopped_at FROM learn_referral_codes WHERE org_id = $1 AND ${column} = $2`, [orgId, value]),
    );
    return rows[0] === undefined ? null : { learnerId: rows[0].learner_id, code: rows[0].code, createdAt: iso(rows[0].created_at), stoppedAt: isoOrNull(rows[0].stopped_at) };
  }

  /** The learner's code, made with its coupon the first time; two requests at once make one. Null when `code` is taken: try another. */
  async makeReferralCode(orgId: OrgId, learnerId: string, code: string, friendPercent: number): Promise<string | null> {
    return this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`learn-referral:${orgId}:${learnerId}`]);
      const [had] = await tx.query<{ code: string }>(`SELECT code FROM learn_referral_codes WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      if (had !== undefined) return had.code;
      const made = await tx.query(
        `INSERT INTO prep_coupons (org_id, code, kind, value, product_id, max_uses, ends_at, affiliate, active) VALUES ($1, $2, 'percent', $3, NULL, NULL, NULL, $4, true)
         ON CONFLICT DO NOTHING RETURNING code`,
        [orgId, code, friendPercent, REFERRAL_AFFILIATE],
      );
      if (made.length === 0) return null;
      await tx.query(`INSERT INTO learn_referral_codes (org_id, learner_id, code) VALUES ($1, $2, $3)`, [orgId, learnerId, code]);
      return code;
    });
  }

  /** Every referral coupon takes the new share off (a published change of the rules). */
  async setFriendPercent(orgId: OrgId, percent: number): Promise<void> {
    await this.#staff(orgId, (tx) =>
      tx.query(`UPDATE prep_coupons c SET value = $2 FROM learn_referral_codes r WHERE c.org_id = $1 AND r.org_id = c.org_id AND r.code = c.code AND c.kind = 'percent' AND c.value <> $2`, [orgId, percent]),
    );
  }

  /** What the refusal rules need: whether the friend has ever paid, and the code's paid uses since `since`. */
  async referralUse(orgId: OrgId, code: string, friendId: string, since: Date): Promise<{ readonly paidBefore: boolean; readonly used: number }> {
    const [row] = await this.#staff(orgId, (tx) =>
      tx.query<{ paid_before: boolean; used: number | string }>(
        `SELECT EXISTS (SELECT 1 FROM prep_orders WHERE org_id = $1 AND learner_id = $3 AND status IN ('paid', 'refunded')) AS paid_before,
                (SELECT count(*) FROM prep_orders WHERE org_id = $1 AND coupon_code = $2 AND status = 'paid' AND paid_at >= $4) AS used`,
        [orgId, code, friendId, since],
      ),
    );
    return { paidBefore: row?.paid_before === true, used: Number(row?.used ?? 0) };
  }

  /**
   * Bring the rewards up to the orders: one for each paid order with a referral code (of one learner, or all), void when
   * it was not the friend's first plan, was the inviter's own, or passed the month's cap; a refunded order's open
   * reward is void; one whose wait is over is due. A stopped code keeps what was paid before it was stopped. One run at a time per site, and running it again changes nothing.
   */
  async syncRewards(orgId: OrgId, rules: { readonly rewardPercent: number; readonly holdDays: number; readonly monthlyCap: number }, reward: (amount: number, tax: number, percent: number) => number, now: Date, learnerId: string | null = null): Promise<void> {
    await this.#staff(orgId, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`learn-rewards:${orgId}`]);
      const fresh = await tx.query<{ id: string; owner: string; buyer: string; amount_paise: number; tax_paise: number; paid_at: string | Date; first: boolean }>(
        `SELECT o.id, r.learner_id AS owner, o.learner_id AS buyer, o.amount_paise, o.tax_paise, o.paid_at,
                NOT EXISTS (SELECT 1 FROM prep_orders p WHERE p.org_id = o.org_id AND p.learner_id = o.learner_id AND p.id <> o.id AND p.status IN ('paid', 'refunded') AND p.paid_at <= o.paid_at) AS first
           FROM learn_referral_codes r JOIN prep_orders o ON o.org_id = r.org_id AND o.coupon_code = r.code AND o.status = 'paid'
          WHERE r.org_id = $1 AND ($2::text IS NULL OR r.learner_id = $2) AND (r.stopped_at IS NULL OR o.paid_at < r.stopped_at)
            AND NOT EXISTS (SELECT 1 FROM learn_referral_rewards w WHERE w.org_id = o.org_id AND w.order_id = o.id)
          ORDER BY o.paid_at, o.id LIMIT 500`,
        [orgId, learnerId],
      );
      for (const o of fresh) {
        const at = new Date(o.paid_at);
        const [month] = await tx.query<{ n: number | string }>(
          `SELECT count(*) AS n FROM learn_referral_rewards WHERE org_id = $1 AND learner_id = $2 AND state <> 'void' AND date_trunc('month', earned_at AT TIME ZONE 'Asia/Kolkata') = date_trunc('month', $3::timestamptz AT TIME ZONE 'Asia/Kolkata')`,
          [orgId, o.owner, at],
        );
        const wrong = o.buyer === o.owner ? "Own order" : !o.first ? "Not a first plan" : Number(month?.n ?? 0) >= rules.monthlyCap ? "Over the month's limit" : null;
        await tx.query(
          `INSERT INTO learn_referral_rewards (org_id, order_id, learner_id, amount_paise, state, earned_at, due_at, note) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT DO NOTHING`,
          [orgId, o.id, o.owner, reward(Number(o.amount_paise), Number(o.tax_paise), rules.rewardPercent), wrong === null ? "pending" : "void", at, new Date(at.getTime() + rules.holdDays * 86_400_000), wrong ?? ""],
        );
      }
      await tx.query(
        `UPDATE learn_referral_rewards w SET state = 'void', note = 'The payment was refunded' FROM prep_orders o
          WHERE w.org_id = $1 AND o.org_id = w.org_id AND o.id = w.order_id AND o.status = 'refunded' AND w.state IN ('pending', 'due')`,
        [orgId],
      );
      await tx.query(`UPDATE learn_referral_rewards SET state = 'due' WHERE org_id = $1 AND state = 'pending' AND due_at <= $2`, [orgId, now]);
    });
  }

  async rewards(orgId: OrgId, learnerId: string): Promise<readonly ReferralRewardRow[]> {
    return (
      await learnScoped(this.sql, { orgId, actor: "learner", learnerId }, (tx) =>
        tx.query<RewardRow>(`SELECT ${REWARD} FROM learn_referral_rewards w WHERE w.org_id = $1 AND w.learner_id = $2 ORDER BY w.earned_at DESC, w.order_id LIMIT 200`, [orgId, learnerId]),
      )
    ).map(toReward);
  }

  async staffRewards(orgId: OrgId): Promise<readonly StaffRewardRow[]> {
    return (
      await this.#staff(orgId, (tx) =>
        tx.query<RewardRow & { learner_id: string | null; learner: string | null; decided_by: string | null }>(
          `SELECT ${REWARD}, w.learner_id, l.name AS learner, w.decided_by FROM learn_referral_rewards w LEFT JOIN learners l ON l.org_id = w.org_id AND l.id = w.learner_id
            WHERE w.org_id = $1 ORDER BY (w.state = 'due') DESC, w.earned_at DESC, w.order_id LIMIT 500`,
          [orgId],
        ),
      )
    ).map((r) => ({ ...toReward(r), learnerId: r.learner_id, learner: r.learner, decidedBy: r.decided_by }));
  }

  /** Staff paid a due reward, or cancel one not yet paid. False when it is not in a state that allows it. */
  async decideReward(orgId: OrgId, orderId: string, state: "paid" | "void", note: string, by: string, at: Date): Promise<boolean> {
    return (
      (
        await this.#staff(orgId, (tx) =>
          tx.query(
            `UPDATE learn_referral_rewards SET state = $3, note = $4, decided_by = $5, decided_at = $6
              WHERE org_id = $1 AND order_id = $2 AND state = ANY($7::text[]) RETURNING order_id`,
            [orgId, orderId, state, note, by, at, state === "paid" ? ["due"] : ["pending", "due"]],
          ),
        )
      ).length > 0
    );
  }

  async staffCodes(orgId: OrgId): Promise<readonly StaffCodeRow[]> {
    const rows = await this.#staff(orgId, (tx) =>
      tx.query<{ learner_id: string; code: string; created_at: string | Date; stopped_at: string | Date | null; learner: string; friends: number | string }>(
        `SELECT r.learner_id, r.code, r.created_at, r.stopped_at, l.name AS learner,
                (SELECT count(*) FROM prep_orders o WHERE o.org_id = r.org_id AND o.coupon_code = r.code AND o.status = 'paid') AS friends
           FROM learn_referral_codes r JOIN learners l ON l.org_id = r.org_id AND l.id = r.learner_id WHERE r.org_id = $1 ORDER BY friends DESC, r.created_at DESC LIMIT 500`,
        [orgId],
      ),
    );
    return rows.map((r) => ({ learnerId: r.learner_id, code: r.code, createdAt: iso(r.created_at), stoppedAt: isoOrNull(r.stopped_at), learner: r.learner, friends: Number(r.friends) }));
  }

  /** Stop a learner's code, or let it work again. False when they have none. */
  async stopCode(orgId: OrgId, learnerId: string, stopped: boolean, by: string, at: Date): Promise<boolean> {
    return this.#staff(orgId, async (tx) => {
      const [row] = await tx.query<{ code: string }>(`UPDATE learn_referral_codes SET stopped_at = $3, stopped_by = $4 WHERE org_id = $1 AND learner_id = $2 RETURNING code`, [orgId, learnerId, stopped ? at : null, stopped ? by : null]);
      if (row === undefined) return false;
      await tx.query(`UPDATE prep_coupons SET active = $3 WHERE org_id = $1 AND code = $2`, [orgId, row.code, !stopped]);
      return true;
    });
  }

  async hasCodes(orgId: OrgId): Promise<boolean> {
    return (await this.#staff(orgId, (tx) => tx.query(`SELECT 1 FROM learn_referral_codes WHERE org_id = $1 LIMIT 1`, [orgId]))).length > 0;
  }
}

interface CallbackSql {
  id: string;
  name: string;
  phone: string;
  question: string;
  asked_at: string | Date;
  done_at: string | Date | null;
  done_by: string | null;
}
const CALLBACK = "id, name, phone, question, asked_at, done_at, done_by";
const toCallback = (r: CallbackSql): CallbackRow => ({ id: r.id, name: r.name, phone: r.phone, question: r.question, askedAt: iso(r.asked_at), doneAt: isoOrNull(r.done_at), doneBy: r.done_by });

interface RewardRow {
  order_id: string;
  amount_paise: number;
  state: ReferralRewardState;
  earned_at: string | Date;
  due_at: string | Date;
  note: string;
}
const REWARD = "w.order_id, w.amount_paise, w.state, w.earned_at, w.due_at, w.note";
const toReward = (r: RewardRow): ReferralRewardRow => ({ orderId: r.order_id, amountPaise: Number(r.amount_paise), state: r.state, earnedAt: iso(r.earned_at), dueAt: iso(r.due_at), note: r.note });

async function versionOf(tx: SqlExecutor, orgId: OrgId, table: "learn_public_pages" | "learn_blog_posts", id: string): Promise<number> {
  const [row] = await tx.query<{ version: number }>(`SELECT version FROM ${table} WHERE org_id = $1 AND id = $2`, [orgId, id]);
  return Number(row?.version ?? 0);
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_PUBLIC_DATA: LearnerDataPart = {
  key: "public",
  erase: async (tx, orgId, learnerId) => {
    await tx.query(`DELETE FROM learn_hall_entries WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    await tx.query(`DELETE FROM learn_callbacks WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    // The coupon stays for the orders that used it, and takes nothing off any more; its reward rows stay as the site's accounts, under no one.
    const codes = await tx.query<{ code: string }>(`DELETE FROM learn_referral_codes WHERE org_id = $1 AND learner_id = $2 RETURNING code`, [orgId, learnerId]);
    for (const { code } of codes) await tx.query(`UPDATE prep_coupons SET active = false WHERE org_id = $1 AND code = $2`, [orgId, code]);
    await tx.query(`UPDATE learn_referral_rewards SET learner_id = NULL WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  read: async (tx, orgId, learnerId) => {
    const hall = await tx.query(`SELECT story_id, shown_name, consent_version, consent_at, status FROM learn_hall_entries WHERE org_id = $1 AND learner_id = $2 ORDER BY consent_at`, [orgId, learnerId]);
    const [code] = await tx.query<{ code: string; created_at: unknown }>(`SELECT code, created_at FROM learn_referral_codes WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    const rewards = await tx.query(`SELECT amount_paise, state, earned_at, due_at, note FROM learn_referral_rewards WHERE org_id = $1 AND learner_id = $2 ORDER BY earned_at`, [orgId, learnerId]);
    const callbacks = await tx.query(`SELECT name, phone, question, asked_at, done_at FROM learn_callbacks WHERE org_id = $1 AND learner_id = $2 ORDER BY asked_at`, [orgId, learnerId]);
    return hall.length === 0 && code === undefined && rewards.length === 0 && callbacks.length === 0 ? null : { hallOfFame: hall, referralCode: code ?? null, referralRewards: rewards, callbacks };
  },
};
