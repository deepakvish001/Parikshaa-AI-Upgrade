import type { Announcement, AnnouncementDraft, OrgId } from "@parikshaa/core";
import { practiceStaff, type PracticeScope } from "./practice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Learn's announcements (migration 0098): staff write them (three languages, a schedule, an audience, closable or
 * not); every learner's Learn reads them; a learner's "closed" is kept per learner. The store keeps what it is given;
 * the API checks a draft first (announcementProblems) and cleans it (cleanAnnouncement).
 */

/** A save that named a version the announcement no longer has: someone else saved in between. */
export class AnnouncementChanged extends Error {
  constructor(readonly current: number) {
    super("This announcement was changed by someone else; reload it and save again");
  }
}

interface Row {
  readonly id: string;
  readonly text: unknown;
  readonly link: unknown;
  readonly starts_at: string | Date | null;
  readonly ends_at: string | Date | null;
  readonly audience: "all" | "signed_in";
  readonly dismissible: boolean;
  readonly enabled: boolean;
  readonly version: number;
  readonly updated_by: string;
  readonly updated_at: string | Date;
  readonly created_at: string | Date;
}

const COLUMNS = "id, text, link, starts_at, ends_at, audience, dismissible, enabled, version, updated_by, updated_at, created_at";
const json = (value: unknown): unknown => (typeof value === "string" ? (JSON.parse(value) as unknown) : value);
const iso = (value: string | Date | null) => (value === null ? null : new Date(value).toISOString());

const toAnnouncement = (r: Row): Announcement => ({
  id: r.id,
  text: json(r.text) as Announcement["text"],
  link: (json(r.link) ?? null) as Announcement["link"],
  startsAt: iso(r.starts_at),
  endsAt: iso(r.ends_at),
  audience: r.audience,
  dismissible: r.dismissible,
  enabled: r.enabled,
  version: r.version,
  updatedBy: r.updated_by,
  updatedAt: new Date(r.updated_at).toISOString(),
  createdAt: new Date(r.created_at).toISOString(),
});

const values = (d: AnnouncementDraft) => [JSON.stringify(d.text), d.link === null ? null : JSON.stringify(d.link), d.startsAt, d.endsAt, d.audience, d.dismissible, d.enabled];

export class LearnAnnouncementStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  #scoped<T>(scope: PracticeScope, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
    return this.#sql.transaction(fn, {
      "parikshaa.org_id": scope.orgId,
      "parikshaa.actor": scope.actor,
      "parikshaa.attempt_id": "",
      "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
    });
  }

  /** Every announcement of the organisation, newest saved first (the console's list). */
  async list(scope: PracticeScope): Promise<readonly Announcement[]> {
    const rows = await this.#scoped(scope, (tx) => tx.query<Row>(`SELECT ${COLUMNS} FROM learn_announcements WHERE org_id = $1 ORDER BY updated_at DESC, id`, [scope.orgId]));
    return rows.map(toAnnouncement);
  }

  /** Those that may still show: turned on and not over at `now` (Learn's read; the API picks one per learner). */
  async current(scope: PracticeScope, now: Date): Promise<readonly Announcement[]> {
    const rows = await this.#scoped(scope, (tx) =>
      tx.query<Row>(`SELECT ${COLUMNS} FROM learn_announcements WHERE org_id = $1 AND enabled AND (ends_at IS NULL OR ends_at > $2) ORDER BY id`, [scope.orgId, now.toISOString()]),
    );
    return rows.map(toAnnouncement);
  }

  async count(orgId: OrgId): Promise<number> {
    const rows = await this.#scoped(practiceStaff(orgId), (tx) => tx.query<{ n: number | string }>(`SELECT count(*) AS n FROM learn_announcements WHERE org_id = $1`, [orgId]));
    return Number(rows[0]?.n ?? 0);
  }

  /**
   * Written; null when the organisation already has `limit` (counted in the same transaction, one save per
   * organisation at a time, so two saves at the same moment cannot pass it).
   */
  async create(orgId: OrgId, draft: AnnouncementDraft, by: string, limit = Number.POSITIVE_INFINITY): Promise<Announcement | null> {
    const rows = await this.#scoped(practiceStaff(orgId), async (tx) => {
      if (Number.isFinite(limit)) {
        await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`learn-announcements:${orgId}`]);
        const [had] = await tx.query<{ n: number | string }>(`SELECT count(*) AS n FROM learn_announcements WHERE org_id = $1`, [orgId]);
        if (Number(had?.n ?? 0) >= limit) return [];
      }
      return tx.query<Row>(
        `INSERT INTO learn_announcements (org_id, id, text, link, starts_at, ends_at, audience, dismissible, enabled, updated_by)
         VALUES ($1, $2, $3::jsonb, $4::jsonb, $5, $6, $7, $8, $9, $10) RETURNING ${COLUMNS}`,
        [orgId, this.#newId(), ...values(draft), by],
      );
    });
    return rows[0] === undefined ? null : toAnnouncement(rows[0]);
  }

  /** The announcement as it was before this save and as saved; null when there is no such announcement. */
  async update(orgId: OrgId, id: string, draft: AnnouncementDraft, by: string, expected: number): Promise<{ readonly before: Announcement; readonly after: Announcement } | null> {
    return this.#scoped(practiceStaff(orgId), async (tx) => {
      const [was] = await tx.query<Row>(`SELECT ${COLUMNS} FROM learn_announcements WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
      if (was === undefined) return null;
      if (was.version !== expected) throw new AnnouncementChanged(was.version);
      const rows = await tx.query<Row>(
        `UPDATE learn_announcements SET text = $3::jsonb, link = $4::jsonb, starts_at = $5, ends_at = $6, audience = $7, dismissible = $8, enabled = $9,
           updated_by = $10, version = version + 1, updated_at = now()
         WHERE org_id = $1 AND id = $2 RETURNING ${COLUMNS}`,
        [orgId, id, ...values(draft), by],
      );
      return { before: toAnnouncement(was), after: toAnnouncement(rows[0]!) };
    });
  }

  /** Deleted, with every learner's "closed" for it; false when there was none. */
  async remove(orgId: OrgId, id: string): Promise<boolean> {
    const rows = await this.#scoped(practiceStaff(orgId), (tx) => tx.query<{ id: string }>(`DELETE FROM learn_announcements WHERE org_id = $1 AND id = $2 RETURNING id`, [orgId, id]));
    return rows.length > 0;
  }

  /** The announcements this learner closed, of these. */
  async dismissed(orgId: OrgId, learnerId: string, ids: readonly string[]): Promise<ReadonlySet<string>> {
    if (ids.length === 0) return new Set();
    const rows = await this.#scoped({ orgId, actor: "learner", learnerId }, (tx) =>
      tx.query<{ announcement_id: string }>(`SELECT announcement_id FROM learn_announcement_dismissals WHERE org_id = $1 AND learner_id = $2 AND announcement_id = ANY($3::text[])`, [orgId, learnerId, [...ids]]),
    );
    return new Set(rows.map((r) => r.announcement_id));
  }

  /** The learner closes it: kept once (closing again changes nothing). False when there is no such announcement. */
  async dismiss(orgId: OrgId, learnerId: string, id: string): Promise<boolean> {
    return this.#scoped({ orgId, actor: "learner", learnerId }, async (tx) => {
      const [found] = await tx.query<{ id: string }>(`SELECT id FROM learn_announcements WHERE org_id = $1 AND id = $2`, [orgId, id]);
      if (found === undefined) return false;
      await tx.query(
        `INSERT INTO learn_announcement_dismissals (org_id, announcement_id, learner_id) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`,
        [orgId, id, learnerId],
      );
      return true;
    });
  }
}
