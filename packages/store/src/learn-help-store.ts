import { randomUUID } from "node:crypto";
import type { HelpIcon, HelpKind, HelpWords, OrgId, OutageLevel, ReportKind, ReportStatus, ReportTopic } from "@parikshaa/core";
import { REPORT_LIMITS, REPORT_PENDING } from "@parikshaa/core";
import { learnScoped } from "./learn-catalog-store.js";
import { tellLearners } from "./learn-notice-store.js";
import type { LearnerDataPart } from "./learner-data.js";
import { practiceLearner, practiceStaff, type PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Reports, help and the status notice (TP5): its tables (migration 0105). Lane E's own file (docs/learn/launch/tp-all/SEAM.md). Every read and write runs in
 * `learnScoped` (learn-catalog-store.ts): the learner's own scope, or the staff scope for what a site keeps.
 */

const iso = (at: string | Date): string => new Date(at).toISOString();
const isoOrNull = (at: string | Date | null): string | null => (at === null ? null : iso(at));
type At = string | Date;

/** A save that named a version the row no longer has: someone else saved in between. */
export class HelpChanged extends Error {
  constructor(readonly current: number) {
    super("Someone else saved this in between; reload it and save again");
    this.name = "HelpChanged";
  }
}

export interface ReportRef {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
}

export interface NewReport {
  readonly clientKey: string;
  readonly kind: ReportKind;
  readonly ref: ReportRef | null;
  readonly topic: ReportTopic;
  readonly body: string;
  readonly device: string | null;
}

export interface Report {
  readonly id: string;
  readonly kind: ReportKind;
  readonly ref: ReportRef | null;
  readonly topic: ReportTopic;
  readonly body: string;
  readonly status: ReportStatus;
  readonly createdAt: string;
  readonly updatedAt: string;
  /** A reply or a new status the learner has not opened yet. */
  readonly unread: boolean;
}

export interface ReportMessage {
  readonly id: string;
  readonly author: "learner" | "staff";
  readonly body: string;
  readonly at: string;
}

export interface StaffReportMessage extends ReportMessage {
  readonly internal: boolean;
  readonly staffName: string | null;
}

export interface StaffReport extends Omit<Report, "unread"> {
  readonly learner: { readonly id: string; readonly name: string; readonly email: string };
  readonly device: string | null;
  readonly assigned: { readonly id: string; readonly name: string } | null;
  readonly version: number;
  /** The learner wrote last (or no one has answered yet). */
  readonly waiting: boolean;
  /** Reports not yet closed on the same problem or lesson, this one left out. */
  readonly same: number;
}

interface ReportRow {
  readonly id: string;
  readonly learner_id: string;
  readonly kind: ReportKind;
  readonly ref_id: string | null;
  readonly ref_slug: string | null;
  readonly ref_title: string | null;
  readonly topic: ReportTopic;
  readonly body: string;
  readonly device: string | null;
  readonly status: ReportStatus;
  readonly assigned_to: string | null;
  readonly assigned_name: string | null;
  readonly version: number;
  readonly created_at: At;
  readonly updated_at: At;
  readonly unread: boolean;
}

const REPORT_COLUMNS = `r.id, r.learner_id, r.kind, r.ref_id, r.ref_slug, r.ref_title, r.topic, r.body, r.device, r.status, r.assigned_to, r.assigned_name, r.version, r.created_at, r.updated_at,
  (r.news_at IS NOT NULL AND r.news_at > r.seen_at) AS unread`;
const refOf = (r: ReportRow): ReportRef | null => (r.ref_id === null ? null : { id: r.ref_id, slug: r.ref_slug ?? "", title: r.ref_title ?? "" });
const toReport = (r: ReportRow): Report => ({
  id: r.id,
  kind: r.kind,
  ref: refOf(r),
  topic: r.topic,
  body: r.body,
  status: r.status,
  createdAt: iso(r.created_at),
  updatedAt: iso(r.updated_at),
  unread: r.unread,
});

type StaffRow = ReportRow & { readonly learner_name: string; readonly learner_email: string; readonly waiting: boolean; readonly same: string | number };
const STAFF_COLUMNS = `${REPORT_COLUMNS}, l.name AS learner_name, l.email AS learner_email,
  coalesce((SELECT m.author = 'learner' FROM learn_report_messages m WHERE m.org_id = r.org_id AND m.report_id = r.id AND NOT m.internal ORDER BY m.created_at DESC, m.id DESC LIMIT 1), true) AS waiting,
  (SELECT count(*) FROM learn_reports o WHERE r.ref_id IS NOT NULL AND o.org_id = r.org_id AND o.kind = r.kind AND o.ref_id = r.ref_id AND o.id <> r.id AND o.status IN ('open', 'in_progress')) AS same`;
const toStaffReport = (r: StaffRow): StaffReport => {
  const { unread: _, ...report } = toReport(r);
  return {
    ...report,
    learner: { id: r.learner_id, name: r.learner_name, email: r.learner_email },
    device: r.device,
    assigned: r.assigned_to === null ? null : { id: r.assigned_to, name: r.assigned_name ?? "" },
    version: Number(r.version),
    waiting: r.waiting,
    same: Number(r.same),
  };
};

export interface HelpCategory {
  readonly id: string;
  readonly slug: string;
  readonly title: HelpWords;
  readonly icon: HelpIcon;
  readonly position: number;
  readonly version: number;
}
export type HelpCategoryDraft = Omit<HelpCategory, "id" | "version">;

export interface HelpArticleBrief {
  readonly id: string;
  readonly slug: string;
  readonly categoryId: string;
  readonly kind: HelpKind;
  readonly title: HelpWords;
  readonly keywords: string;
  readonly position: number;
  readonly published: boolean;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}
export interface HelpArticle extends HelpArticleBrief {
  readonly body: HelpWords;
}
export type HelpArticleDraft = Omit<HelpArticle, "id" | "version" | "updatedBy" | "updatedAt">;

interface CategoryRow {
  readonly id: string;
  readonly slug: string;
  readonly title_en: string;
  readonly title_hg: string;
  readonly icon: HelpIcon;
  readonly position: number;
  readonly version: number;
}
const toCategory = (r: CategoryRow): HelpCategory => ({ id: r.id, slug: r.slug, title: { en: r.title_en, hg: r.title_hg }, icon: r.icon, position: Number(r.position), version: Number(r.version) });

interface ArticleRow {
  readonly id: string;
  readonly slug: string;
  readonly category_id: string;
  readonly kind: HelpKind;
  readonly title_en: string;
  readonly title_hg: string;
  readonly body_en?: string;
  readonly body_hg?: string;
  readonly keywords: string;
  readonly position: number;
  readonly published: boolean;
  readonly version: number;
  readonly updated_by: string;
  readonly updated_at: At;
}
const BRIEF = `id, slug, category_id, kind, title_en, title_hg, keywords, position, published, version, updated_by, updated_at`;
const toBrief = (r: ArticleRow): HelpArticleBrief => ({
  id: r.id,
  slug: r.slug,
  categoryId: r.category_id,
  kind: r.kind,
  title: { en: r.title_en, hg: r.title_hg },
  keywords: r.keywords,
  position: Number(r.position),
  published: r.published,
  version: Number(r.version),
  updatedBy: r.updated_by,
  updatedAt: iso(r.updated_at),
});
const toArticle = (r: ArticleRow): HelpArticle => ({ ...toBrief(r), body: { en: r.body_en ?? "", hg: r.body_hg ?? "" } });

export interface Outage {
  readonly id: string;
  readonly level: OutageLevel;
  readonly title: string;
  readonly body: string;
  readonly startedAt: string;
  readonly fixedAt: string | null;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}
export type OutageDraft = Pick<Outage, "level" | "title" | "body" | "fixedAt">;
interface OutageRow {
  readonly id: string;
  readonly level: OutageLevel;
  readonly title: string;
  readonly body: string;
  readonly started_at: At;
  readonly fixed_at: At | null;
  readonly version: number;
  readonly updated_by: string;
  readonly updated_at: At;
}
const toOutage = (r: OutageRow): Outage => ({ id: r.id, level: r.level, title: r.title, body: r.body, startedAt: iso(r.started_at), fixedAt: isoOrNull(r.fixed_at), version: Number(r.version), updatedBy: r.updated_by, updatedAt: iso(r.updated_at) });

/** A UNIQUE of these tables refused the row (an address taken). */
export class HelpSlugTaken extends Error {
  constructor() {
    super("Another page already has this address");
    this.name = "HelpSlugTaken";
  }
}
const isUnique = (error: unknown) => (error as { code?: string }).code === "23505";

export class LearnHelpStore {
  /** Read through `learnScoped`, never bare. */
  readonly sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.sql = sql;
    this.#newId = options.newId ?? randomUUID;
  }

  /* ---------------- a learner's reports ---------------- */

  /** The problem or the lesson at an address, if a learner may see it. */
  async target(orgId: OrgId, kind: "problem" | "lesson", slug: string): Promise<ReportRef | null> {
    const from = kind === "problem" ? "practice_problems" : "prep_lessons";
    const rows = await learnScoped(this.sql, practiceLearner(orgId, null), (tx) => tx.query<ReportRef>(`SELECT id, slug, title FROM ${from} WHERE org_id = $1 AND slug = $2`, [orgId, slug]));
    return rows[0] ?? null;
  }

  /** Kept once for a form (`clientKey`). Null: the learner already has as many waiting as they may. */
  async addReport(orgId: OrgId, learnerId: string, report: NewReport, at: Date): Promise<{ readonly id: string; readonly fresh: boolean } | null> {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      // One learner's reports are counted one at a time.
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`learn_reports:${orgId}:${learnerId}`]);
      const same = await tx.query<{ id: string }>(`SELECT id FROM learn_reports WHERE org_id = $1 AND learner_id = $2 AND client_key = $3`, [orgId, learnerId, report.clientKey]);
      if (same[0] !== undefined) return { id: same[0].id, fresh: false };
      const [pending] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM learn_reports WHERE org_id = $1 AND learner_id = $2 AND status = ANY($3::text[])`, [orgId, learnerId, [...REPORT_PENDING]]);
      if (Number(pending!.n) >= REPORT_LIMITS.pendingPerLearner) return null;
      const id = this.#newId();
      await tx.query(
        `INSERT INTO learn_reports (org_id, id, learner_id, client_key, kind, ref_id, ref_slug, ref_title, topic, body, device, created_at, updated_at, seen_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $12, $12)`,
        [orgId, id, learnerId, report.clientKey, report.kind, report.ref?.id ?? null, report.ref?.slug ?? null, report.ref?.title.slice(0, 300) ?? null, report.topic, report.body, report.device, at],
      );
      return { id, fresh: true };
    });
  }

  /** The learner's own, newest news first. */
  async reports(orgId: OrgId, learnerId: string): Promise<readonly Report[]> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) =>
      (await tx.query<ReportRow>(`SELECT ${REPORT_COLUMNS} FROM learn_reports r WHERE r.org_id = $1 AND r.learner_id = $2 ORDER BY r.updated_at DESC, r.id LIMIT 200`, [orgId, learnerId])).map(toReport),
    );
  }

  async report(orgId: OrgId, learnerId: string, id: string): Promise<{ readonly report: Report; readonly messages: readonly ReportMessage[] } | null> {
    return learnScoped(this.sql, practiceLearner(orgId, learnerId), async (tx) => {
      const rows = await tx.query<ReportRow>(`SELECT ${REPORT_COLUMNS} FROM learn_reports r WHERE r.org_id = $1 AND r.learner_id = $2 AND r.id = $3`, [orgId, learnerId, id]);
      if (rows[0] === undefined) return null;
      const messages = await tx.query<{ id: string; author: "learner" | "staff"; body: string; created_at: At }>(
        `SELECT id, author, body, created_at FROM learn_report_messages WHERE org_id = $1 AND report_id = $2 AND NOT internal ORDER BY created_at, id`,
        [orgId, id],
      );
      return { report: toReport(rows[0]), messages: messages.map((m) => ({ id: m.id, author: m.author, body: m.body, at: iso(m.created_at) })) };
    });
  }

  /** Read, up to `at`: news after it stays new. */
  async markSeen(orgId: OrgId, learnerId: string, id: string, at: Date): Promise<boolean> {
    const rows = await learnScoped(this.sql, practiceStaff(orgId), (tx) =>
      tx.query<{ id: string }>(`UPDATE learn_reports SET seen_at = greatest(seen_at, $4) WHERE org_id = $1 AND learner_id = $2 AND id = $3 RETURNING id`, [orgId, learnerId, id, at]),
    );
    return rows.length > 0;
  }

  /** The learner writes on their report; one marked fixed or closed opens again. "full": no more messages on it. */
  async learnerReply(orgId: OrgId, learnerId: string, id: string, body: string, at: Date): Promise<"sent" | "missing" | "full"> {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string }>(`SELECT id FROM learn_reports WHERE org_id = $1 AND learner_id = $2 AND id = $3 FOR UPDATE`, [orgId, learnerId, id]);
      if (rows.length === 0) return "missing";
      const [count] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM learn_report_messages WHERE org_id = $1 AND report_id = $2 AND NOT internal`, [orgId, id]);
      if (Number(count!.n) >= REPORT_LIMITS.messages) return "full";
      await tx.query(`INSERT INTO learn_report_messages (org_id, id, report_id, author, body, created_at) VALUES ($1, $2, $3, 'learner', $4, $5)`, [orgId, this.#newId(), id, body, at]);
      await tx.query(
        `UPDATE learn_reports SET status = CASE WHEN status IN ('fixed', 'closed') THEN 'open' ELSE status END, updated_at = $3, seen_at = greatest(seen_at, $3), version = version + 1 WHERE org_id = $1 AND id = $2`,
        [orgId, id, at],
      );
      return "sent";
    });
  }

  /* ---------------- the desk ---------------- */

  async queueCounts(orgId: OrgId): Promise<Readonly<Record<ReportStatus, number>>> {
    const rows = await learnScoped(this.sql, practiceStaff(orgId), (tx) => tx.query<{ status: ReportStatus; n: string }>(`SELECT status, count(*) AS n FROM learn_reports WHERE org_id = $1 GROUP BY status`, [orgId]));
    const counts: Record<ReportStatus, number> = { open: 0, in_progress: 0, fixed: 0, closed: 0 };
    for (const r of rows) counts[r.status] = Number(r.n);
    return counts;
  }

  /** The queue: what is waiting oldest first, what is done newest first; `after` is the last one's place in it. */
  async queue(
    orgId: OrgId,
    filter: { readonly statuses: readonly ReportStatus[]; readonly kind?: ReportKind | undefined; readonly assignedTo?: string | undefined; readonly refId?: string | undefined; readonly words?: readonly string[] | undefined; readonly after?: { readonly at: string; readonly id: string } | undefined; readonly limit: number },
  ): Promise<readonly StaffReport[]> {
    const params: unknown[] = [orgId, [...filter.statuses]];
    const where = ["r.org_id = $1", "r.status = ANY($2::text[])"];
    const add = (sql: (n: number) => string, value: unknown) => {
      params.push(value);
      where.push(sql(params.length));
    };
    const newestFirst = filter.statuses.every((s) => !REPORT_PENDING.includes(s));
    if (filter.kind !== undefined) add((n) => `r.kind = $${n}`, filter.kind);
    if (filter.assignedTo !== undefined) add((n) => `r.assigned_to = $${n}`, filter.assignedTo);
    if (filter.refId !== undefined) add((n) => `r.ref_id = $${n}`, filter.refId);
    for (const word of filter.words ?? []) add((n) => `strpos(lower(r.body || ' ' || coalesce(r.ref_title, '') || ' ' || coalesce(r.ref_slug, '') || ' ' || l.name || ' ' || l.email), $${n}) > 0`, word);
    if (filter.after !== undefined) {
      params.push(filter.after.at, filter.after.id);
      where.push(`(r.created_at, r.id) ${newestFirst ? "<" : ">"} ($${params.length - 1}::timestamptz, $${params.length})`);
    }
    params.push(filter.limit);
    const way = newestFirst ? "DESC" : "ASC";
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) =>
      (
        await tx.query<StaffRow>(
          `SELECT ${STAFF_COLUMNS} FROM learn_reports r JOIN learners l ON l.id = r.learner_id WHERE ${where.join(" AND ")} ORDER BY r.created_at ${way}, r.id ${way} LIMIT $${params.length}`,
          params,
        )
      ).map(toStaffReport),
    );
  }

  async #staffReport(tx: SqlExecutor, orgId: OrgId, id: string): Promise<{ readonly report: StaffReport; readonly messages: readonly StaffReportMessage[] } | null> {
    const rows = await tx.query<StaffRow>(`SELECT ${STAFF_COLUMNS} FROM learn_reports r JOIN learners l ON l.id = r.learner_id WHERE r.org_id = $1 AND r.id = $2`, [orgId, id]);
    if (rows[0] === undefined) return null;
    const messages = await tx.query<{ id: string; author: "learner" | "staff"; body: string; created_at: At; internal: boolean; staff_name: string | null }>(
      `SELECT id, author, body, created_at, internal, staff_name FROM learn_report_messages WHERE org_id = $1 AND report_id = $2 ORDER BY created_at, id`,
      [orgId, id],
    );
    return { report: toStaffReport(rows[0]), messages: messages.map((m) => ({ id: m.id, author: m.author, body: m.body, at: iso(m.created_at), internal: m.internal, staffName: m.staff_name })) };
  }

  staffReport(orgId: OrgId, id: string) {
    return learnScoped(this.sql, practiceStaff(orgId), (tx) => this.#staffReport(tx, orgId, id));
  }

  /** A new status or a new hand on it, from the version read (HelpChanged otherwise); a new status is news to the learner. */
  async updateReport(orgId: OrgId, id: string, version: number, change: { readonly status?: ReportStatus | undefined; readonly assigned?: { readonly id: string; readonly name: string } | null | undefined }, at: Date) {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      const [before] = await tx.query<{ learner_id: string; version: number; status: ReportStatus; assigned_to: string | null; assigned_name: string | null }>(`SELECT learner_id, version, status, assigned_to, assigned_name FROM learn_reports WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
      if (before === undefined) return null;
      if (Number(before.version) !== version) throw new HelpChanged(Number(before.version));
      const status = change.status ?? before.status;
      const assigned = change.assigned === undefined ? (before.assigned_to === null ? null : { id: before.assigned_to, name: before.assigned_name ?? "" }) : change.assigned;
      await tx.query(
        `UPDATE learn_reports SET status = $3, assigned_to = $4, assigned_name = $5, version = version + 1, updated_at = CASE WHEN $6 THEN $7 ELSE updated_at END, news_at = CASE WHEN $6 THEN $7 ELSE news_at END WHERE org_id = $1 AND id = $2`,
        [orgId, id, status, assigned?.id ?? null, assigned?.name ?? null, status !== before.status, at],
      );
      if (status !== before.status) await tellLearners(tx, orgId, [before.learner_id], { id: `status:${id}:${version + 1}`, kind: "help", about: "status", refId: id, outcome: status }, at);
      return { before: before.status, ...(await this.#staffReport(tx, orgId, id))! };
    });
  }

  /** The desk writes: to the learner (news to them; an open report becomes in progress), or a note of its own (`internal`). */
  async staffReply(orgId: OrgId, id: string, staff: { readonly id: string; readonly name: string }, body: string, internal: boolean, at: Date) {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      const [found] = await tx.query<{ learner_id: string }>(`SELECT learner_id FROM learn_reports WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
      if (found === undefined) return null;
      const messageId = this.#newId();
      await tx.query(`INSERT INTO learn_report_messages (org_id, id, report_id, author, staff_id, staff_name, internal, body, created_at) VALUES ($1, $2, $3, 'staff', $4, $5, $6, $7, $8)`, [orgId, messageId, id, staff.id, staff.name, internal, body, at]);
      if (!internal) {
        await tx.query(
          `UPDATE learn_reports SET status = CASE WHEN status = 'open' THEN 'in_progress' ELSE status END, assigned_to = coalesce(assigned_to, $3), assigned_name = coalesce(assigned_name, $4), updated_at = $5, news_at = $5, version = version + 1
            WHERE org_id = $1 AND id = $2`,
          [orgId, id, staff.id, staff.name, at],
        );
        await tellLearners(tx, orgId, [found.learner_id], { id: `message:${messageId}`, kind: "help", about: "message", refId: messageId }, at);
      }
      return this.#staffReport(tx, orgId, id);
    });
  }

  /* ---------------- help pages ---------------- */

  /** Every category and page the scope may read, without the pages' bodies. */
  async help(scope: PracticeScope): Promise<{ readonly categories: readonly HelpCategory[]; readonly articles: readonly HelpArticleBrief[] }> {
    return learnScoped(this.sql, scope, async (tx) => ({
      categories: (await tx.query<CategoryRow>(`SELECT id, slug, title_en, title_hg, icon, position, version FROM learn_help_categories WHERE org_id = $1 ORDER BY position, title_en, id`, [scope.orgId])).map(toCategory),
      articles: (await tx.query<ArticleRow>(`SELECT ${BRIEF} FROM learn_help_articles WHERE org_id = $1 ORDER BY position, title_en, id`, [scope.orgId])).map(toBrief),
    }));
  }

  /** The ids of the published pages with every word, in either language; those with them in the title first. */
  async searchHelp(orgId: OrgId, words: readonly string[], limit: number): Promise<readonly string[]> {
    if (words.length === 0) return [];
    const title = `lower(title_en || ' ' || title_hg || ' ' || keywords)`;
    const all = `lower(title_en || ' ' || title_hg || ' ' || keywords || ' ' || body_en || ' ' || body_hg)`;
    const rows = await learnScoped(this.sql, practiceLearner(orgId, null), (tx) =>
      tx.query<{ id: string }>(
        `SELECT id FROM learn_help_articles WHERE org_id = $1 AND ${words.map((_, i) => `strpos(${all}, $${i + 3}) > 0`).join(" AND ")}
          ORDER BY (${words.map((_, i) => `(strpos(${title}, $${i + 3}) > 0)::int`).join(" + ")}) DESC, position, title_en, id LIMIT $2`,
        [orgId, limit, ...words],
      ),
    );
    return rows.map((r) => r.id);
  }

  async article(scope: PracticeScope, by: { readonly slug: string } | { readonly id: string }): Promise<HelpArticle | null> {
    const [column, value] = "slug" in by ? ["slug", by.slug] : ["id", by.id];
    const rows = await learnScoped(this.sql, scope, (tx) => tx.query<ArticleRow>(`SELECT ${BRIEF}, body_en, body_hg FROM learn_help_articles WHERE org_id = $1 AND ${column} = $2`, [scope.orgId, value]));
    return rows[0] === undefined ? null : toArticle(rows[0]);
  }

  /** A new category (`id` null), or one saved from the version read. Null: no such one, or there are `max` already. */
  async saveCategory(orgId: OrgId, id: string | null, version: number, draft: HelpCategoryDraft, max: number): Promise<HelpCategory | null> {
    return this.#unique(() =>
      learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
        const values = [orgId, id ?? this.#newId(), draft.slug, draft.title.en, draft.title.hg, draft.icon, draft.position];
        if (id === null) {
          await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`learn_help:${orgId}`]);
          const [n] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM learn_help_categories WHERE org_id = $1`, [orgId]);
          if (Number(n!.n) >= max) return null;
          return toCategory((await tx.query<CategoryRow>(`INSERT INTO learn_help_categories (org_id, id, slug, title_en, title_hg, icon, position) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, slug, title_en, title_hg, icon, position, version`, values))[0]!);
        }
        if (!(await this.#at(tx, "learn_help_categories", orgId, id, version))) return null;
        return toCategory(
          (
            await tx.query<CategoryRow>(
              `UPDATE learn_help_categories SET slug = $3, title_en = $4, title_hg = $5, icon = $6, position = $7, version = version + 1, updated_at = now() WHERE org_id = $1 AND id = $2 RETURNING id, slug, title_en, title_hg, icon, position, version`,
              values,
            )
          )[0]!,
        );
      }),
    );
  }

  /** Lock the row and check it is still at `version`; false when there is none. */
  async #at(tx: SqlExecutor, table: "learn_help_categories" | "learn_help_articles" | "learn_outages", orgId: OrgId, id: string, version: number): Promise<boolean> {
    const rows = await tx.query<{ version: number }>(`SELECT version FROM ${table} WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
    if (rows[0] === undefined) return false;
    if (Number(rows[0].version) !== version) throw new HelpChanged(Number(rows[0].version));
    return true;
  }

  async #unique<T>(fn: () => Promise<T>): Promise<T> {
    try {
      return await fn();
    } catch (error) {
      if (isUnique(error)) throw new HelpSlugTaken();
      throw error;
    }
  }

  async deleteCategory(orgId: OrgId, id: string): Promise<"deleted" | "missing" | "not_empty"> {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string }>(`SELECT id FROM learn_help_categories WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
      if (rows.length === 0) return "missing";
      const held = await tx.query<{ id: string }>(`SELECT id FROM learn_help_articles WHERE org_id = $1 AND category_id = $2 LIMIT 1`, [orgId, id]);
      if (held.length > 0) return "not_empty";
      await tx.query(`DELETE FROM learn_help_categories WHERE org_id = $1 AND id = $2`, [orgId, id]);
      return "deleted";
    });
  }

  /** A new page (`id` null), or one saved from the version read. "missing": the page or its category; "full": `max` pages already. */
  async saveArticle(orgId: OrgId, id: string | null, version: number, draft: HelpArticleDraft, by: string, max: number): Promise<HelpArticle | "missing" | "full"> {
    return this.#unique(() =>
      learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
        const category = await tx.query<{ id: string }>(`SELECT id FROM learn_help_categories WHERE org_id = $1 AND id = $2 FOR KEY SHARE`, [orgId, draft.categoryId]);
        if (category.length === 0) return "missing";
        const values = [orgId, id ?? this.#newId(), draft.slug, draft.categoryId, draft.kind, draft.title.en, draft.title.hg, draft.body.en, draft.body.hg, draft.keywords, draft.position, draft.published, by];
        if (id === null) {
          await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`learn_help:${orgId}`]);
          const [n] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM learn_help_articles WHERE org_id = $1`, [orgId]);
          if (Number(n!.n) >= max) return "full";
          return toArticle(
            (
              await tx.query<ArticleRow>(
                `INSERT INTO learn_help_articles (org_id, id, slug, category_id, kind, title_en, title_hg, body_en, body_hg, keywords, position, published, updated_by)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING ${BRIEF}, body_en, body_hg`,
                values,
              )
            )[0]!,
          );
        }
        if (!(await this.#at(tx, "learn_help_articles", orgId, id, version))) return "missing";
        return toArticle(
          (
            await tx.query<ArticleRow>(
              `UPDATE learn_help_articles SET slug = $3, category_id = $4, kind = $5, title_en = $6, title_hg = $7, body_en = $8, body_hg = $9, keywords = $10, position = $11, published = $12, updated_by = $13, updated_at = now(), version = version + 1
                WHERE org_id = $1 AND id = $2 RETURNING ${BRIEF}, body_en, body_hg`,
              values,
            )
          )[0]!,
        );
      }),
    );
  }

  async deleteArticle(orgId: OrgId, id: string): Promise<boolean> {
    return (await learnScoped(this.sql, practiceStaff(orgId), (tx) => tx.query<{ id: string }>(`DELETE FROM learn_help_articles WHERE org_id = $1 AND id = $2 RETURNING id`, [orgId, id]))).length > 0;
  }

  /** The starter pages, as drafts: whatever address is there already is left as it is, so adding them twice adds nothing. How many came. */
  async addStarter(orgId: OrgId, categories: readonly HelpCategoryDraft[], articles: readonly (Omit<HelpArticleDraft, "categoryId"> & { readonly category: string })[], by: string): Promise<number> {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`learn_help:${orgId}`]);
      for (const c of categories) {
        await tx.query(`INSERT INTO learn_help_categories (org_id, id, slug, title_en, title_hg, icon, position) VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (org_id, slug) DO NOTHING`, [orgId, this.#newId(), c.slug, c.title.en, c.title.hg, c.icon, c.position]);
      }
      let added = 0;
      for (const a of articles) {
        const rows = await tx.query<{ id: string }>(
          `INSERT INTO learn_help_articles (org_id, id, slug, category_id, kind, title_en, title_hg, body_en, body_hg, keywords, position, published, updated_by)
           SELECT $1, $2, $3, c.id, $5, $6, $7, $8, $9, $10, $11, false, $12 FROM learn_help_categories c WHERE c.org_id = $1 AND c.slug = $4 ON CONFLICT (org_id, slug) DO NOTHING RETURNING id`,
          [orgId, this.#newId(), a.slug, a.category, a.kind, a.title.en, a.title.hg, a.body.en, a.body.hg, a.keywords, a.position, by],
        );
        added += rows.length;
      }
      return added;
    });
  }

  /* ---------------- the status notice ---------------- */

  async outages(scope: PracticeScope, limit: number): Promise<readonly Outage[]> {
    return learnScoped(this.sql, scope, async (tx) =>
      (await tx.query<OutageRow>(`SELECT id, level, title, body, started_at, fixed_at, version, updated_by, updated_at FROM learn_outages WHERE org_id = $1 ORDER BY (fixed_at IS NULL) DESC, started_at DESC, id LIMIT $2`, [scope.orgId, limit])).map(toOutage),
    );
  }

  /** A new one (`id` null), or one saved from the version read; null when there is none by that id. */
  async saveOutage(orgId: OrgId, id: string | null, version: number, draft: OutageDraft, by: string, at: Date): Promise<Outage | null> {
    return learnScoped(this.sql, practiceStaff(orgId), async (tx) => {
      const returning = `RETURNING id, level, title, body, started_at, fixed_at, version, updated_by, updated_at`;
      const values = [orgId, id ?? this.#newId(), draft.level, draft.title, draft.body, draft.fixedAt, by, at];
      if (id === null) {
        return toOutage((await tx.query<OutageRow>(`INSERT INTO learn_outages (org_id, id, level, title, body, fixed_at, updated_by, started_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8) ${returning}`, values))[0]!);
      }
      if (!(await this.#at(tx, "learn_outages", orgId, id, version))) return null;
      return toOutage((await tx.query<OutageRow>(`UPDATE learn_outages SET level = $3, title = $4, body = $5, fixed_at = $6, updated_by = $7, updated_at = $8, version = version + 1 WHERE org_id = $1 AND id = $2 ${returning}`, values))[0]!);
    });
  }

  async deleteOutage(orgId: OrgId, id: string): Promise<boolean> {
    return (await learnScoped(this.sql, practiceStaff(orgId), (tx) => tx.query<{ id: string }>(`DELETE FROM learn_outages WHERE org_id = $1 AND id = $2 RETURNING id`, [orgId, id]))).length > 0;
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_HELP_DATA: LearnerDataPart = {
  key: "help",
  // Their words, and the replies to them (the foreign key's cascade).
  erase: async (tx, orgId, learnerId) => {
    await tx.query(`DELETE FROM learn_reports WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  // The desk's own notes are not in it: they are about the work, and only the desk's.
  read: async (tx, orgId, learnerId) => {
    const reports = await tx.query<ReportRow>(`SELECT ${REPORT_COLUMNS} FROM learn_reports r WHERE r.org_id = $1 AND r.learner_id = $2 ORDER BY r.created_at`, [orgId, learnerId]);
    if (reports.length === 0) return null;
    const messages = await tx.query<{ report_id: string; author: string; body: string; created_at: At }>(
      `SELECT m.report_id, m.author, m.body, m.created_at FROM learn_report_messages m JOIN learn_reports r ON r.org_id = m.org_id AND r.id = m.report_id
        WHERE m.org_id = $1 AND r.learner_id = $2 AND NOT m.internal ORDER BY m.created_at, m.id`,
      [orgId, learnerId],
    );
    return {
      reports: reports.map((r) => {
        const { unread: _, id, ...rest } = toReport(r);
        return { ...rest, device: r.device, messages: messages.filter((m) => m.report_id === id).map((m) => ({ from: m.author === "learner" ? "you" : "the team", body: m.body, at: iso(m.created_at) })) };
      }),
    };
  },
};
