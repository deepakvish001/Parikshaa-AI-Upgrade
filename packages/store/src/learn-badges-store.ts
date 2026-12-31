import type { Badge, BadgeDraft, EngageTranslations, Milestone, MilestoneDraft, OrderState, OrgId, StreakDayKind, StreakSummary, StreakWay, WhatsNewDraft, WhatsNewSlide } from "@parikshaa/core";
import type { LearnerDataPart } from "./learner-data.js";
import { giveItem, toItem, ITEM_COLUMNS, type ItemRow, type StoreItem } from "./prep-community-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Streak, badges and rewards (TP2): its tables (migration 0101). Lane A's own file (docs/learn/launch/tp-all/SEAM.md).
 *
 * Every read and write is one transaction in the staff scope of the organisation (`run`): the learner's scope may only
 * read these tables, and the service above checks whose row it touches. Lock order, everywhere: the learner's row, then
 * the item (as `redeem`, prep-community-store.ts).
 */
const iso = (value: string | Date): string => new Date(value).toISOString();
const isoOrNull = (value: string | Date | null): string | null => (value === null ? null : iso(value));
const json = (value: unknown): unknown => (typeof value === "string" ? (JSON.parse(value) as unknown) : value);
const IST_DAY = (column: string) => `to_char(${column} AT TIME ZONE 'Asia/Kolkata', 'YYYY-MM-DD')`;
/** When each learner first got all the points of each project, within the time and before our answer (migration 0155): $1 is the organisation. */
const FULL_PROJECTS = `SELECT s.learner_id, r.project_id, min(s.created_at) AS first_at FROM learn_project_submissions s JOIN learn_project_runs r ON r.org_id = s.org_id AND r.id = s.run_id
  WHERE s.org_id = $1 AND s.points = 100 AND NOT s.late AND NOT s.after_reference GROUP BY s.learner_id, r.project_id`;
/**
 * What each learner did in labs (migration 0156) on each day: the activities they made right without our answer, and
 * whether a lab they did one of these in ended that day. $1 is the organisation.
 */
const LAB_DAYS = `SELECT s.learner_id, ${IST_DAY("s.right_at")} AS day, count(*) AS n, bool_or(w.finished_at IS NOT NULL AND ${IST_DAY("w.finished_at")} = ${IST_DAY("s.right_at")}) AS finished
  FROM learn_lab_steps s JOIN learn_lab_work w ON w.org_id = s.org_id AND w.learner_id = s.learner_id AND w.lab_id = s.lab_id
  WHERE s.org_id = $1 AND s.right_at IS NOT NULL AND s.answer_at IS NULL GROUP BY 1, 2`;
const dayStart = (day: string) => `${day}T00:00:00+05:30`;

export interface StreakRow extends StreakSummary {
  readonly backfilledAt: string;
}
export interface StreakDayRow {
  readonly day: string;
  readonly kind: StreakDayKind;
  readonly way: StreakWay | null;
  readonly note: string | null;
  readonly setBy: string | null;
}
export interface BadgeRow extends Badge {
  readonly sweptVersion: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}
export interface BadgeAward {
  readonly badgeId: string;
  readonly earnedAt: string;
  readonly source: "rule" | "history" | "milestone" | "staff";
  readonly givenBy: string | null;
  readonly reason: string | null;
  readonly seenAt: string | null;
  readonly revokedAt: string | null;
  readonly revokeReason: string | null;
}
export interface MilestoneReached {
  readonly milestoneId: string;
  readonly reachedOn: string;
  readonly source: "streak" | "history";
  readonly coinsPaid: number;
  readonly daysOffPaid: number;
  readonly createdAt: string;
}
export interface RewardOrder {
  readonly id: string;
  readonly learnerId: string;
  readonly itemId: string;
  readonly title: string;
  readonly kind: StoreItem["kind"];
  readonly priceCoins: number;
  readonly source: "coins" | "milestone";
  readonly milestoneId: string | null;
  readonly state: OrderState;
  /** Never the address itself: `address` reads it. */
  readonly hasAddress: boolean;
  readonly note: string;
  readonly courier: string | null;
  readonly tracking: string | null;
  readonly createdAt: string;
  readonly approvedAt: string | null;
  readonly approvedBy: string | null;
  readonly closedAt: string | null;
  readonly closedBy: string | null;
}
export interface WhatsNewRow extends WhatsNewDraft {
  readonly id: string;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
  readonly createdAt: string;
}
/** A milestone-only item: what staff write of it here. The coin store's own fields stay its page's. */
export interface RewardItemDraft {
  readonly title: string;
  readonly description: string;
  readonly kind: StoreItem["kind"];
  readonly plusDays: number;
  readonly couponPercent: number;
  readonly stock: number | null;
  readonly translations: { readonly "hi-Latn"?: { readonly title: string; readonly line: string } | undefined };
}
export type RewardItem = StoreItem;

/** Someone else saved since the version that was read: the route's 409 `stale`. */
export class EngageChanged extends Error {
  constructor(readonly version: number) {
    super("Someone else saved this since you opened it. Reload to see their changes.");
    this.name = "EngageChanged";
  }
}

interface BadgeSql {
  id: string;
  builtin: boolean;
  category: Badge["category"];
  position: number;
  rule: unknown;
  title: string;
  line: string;
  translations: unknown;
  art: Badge["art"];
  tone: Badge["tone"];
  enabled: boolean;
  version: number;
  swept_version: number;
  updated_by: string;
  updated_at: string | Date;
}
const BADGE_COLUMNS = "id, builtin, category, position, rule, title, line, translations, art, tone, enabled, version, swept_version, updated_by, updated_at";
const toBadge = (r: BadgeSql): BadgeRow => ({
  id: r.id,
  builtin: r.builtin,
  category: r.category,
  position: Number(r.position),
  rule: json(r.rule) as Badge["rule"],
  title: r.title,
  line: r.line,
  translations: json(r.translations) as EngageTranslations,
  art: r.art,
  tone: r.tone,
  enabled: r.enabled,
  version: Number(r.version),
  sweptVersion: Number(r.swept_version),
  updatedBy: r.updated_by,
  updatedAt: iso(r.updated_at),
});

interface MilestoneSql {
  id: string;
  builtin: boolean;
  days: number;
  title: string;
  line: string;
  translations: unknown;
  coins: number;
  days_off: number;
  badge_id: string | null;
  item_id: string | null;
  claim_days: number | null;
  enabled: boolean;
  version: number;
}
const MILESTONE_COLUMNS = "id, builtin, days, title, line, translations, coins, days_off, badge_id, item_id, claim_days, enabled, version";
const toMilestone = (r: MilestoneSql): Milestone => ({
  id: r.id,
  builtin: r.builtin,
  days: Number(r.days),
  title: r.title,
  line: r.line,
  translations: json(r.translations) as EngageTranslations,
  coins: Number(r.coins),
  daysOff: Number(r.days_off),
  badgeId: r.badge_id,
  itemId: r.item_id,
  claimDays: r.claim_days === null ? null : Number(r.claim_days),
  enabled: r.enabled,
  version: Number(r.version),
});

interface OrderSql {
  id: string;
  learner_id: string;
  item_id: string;
  title: string;
  kind: StoreItem["kind"];
  price_coins: number;
  source: "coins" | "milestone";
  milestone_id: string | null;
  status: "placed" | "fulfilled" | "cancelled";
  refused: boolean;
  has_address: boolean;
  note: string;
  courier: string | null;
  tracking: string | null;
  created_at: string | Date;
  approved_at: string | Date | null;
  approved_by: string | null;
  closed_at: string | Date | null;
  closed_by: string | null;
}
const ORDER_FROM = `SELECT o.id, o.learner_id, o.item_id, o.title, i.kind, o.price_coins, o.source, o.milestone_id, o.status, o.refused, o.address <> '' AS has_address, o.note, o.courier, o.tracking,
         o.created_at, o.approved_at, o.approved_by, o.closed_at, o.closed_by
    FROM prep_store_orders o JOIN prep_store_items i ON i.org_id = o.org_id AND i.id = o.item_id`;
/** A coin purchase was paid for, so nobody approves it: it waits only to be sent. */
const stateOf = (r: OrderSql): OrderState =>
  r.status === "fulfilled" ? "sent" : r.status === "cancelled" ? (r.refused ? "refused" : "taken_back") : r.source === "coins" || r.approved_at !== null ? "approved" : "checking";
const toOrder = (r: OrderSql): RewardOrder => ({
  id: r.id,
  learnerId: r.learner_id,
  itemId: r.item_id,
  title: r.title,
  kind: r.kind,
  priceCoins: Number(r.price_coins),
  source: r.source,
  milestoneId: r.milestone_id,
  state: stateOf(r),
  hasAddress: r.has_address,
  note: r.note,
  courier: r.courier,
  tracking: r.tracking,
  createdAt: iso(r.created_at),
  approvedAt: isoOrNull(r.approved_at),
  approvedBy: r.approved_by,
  closedAt: isoOrNull(r.closed_at),
  closedBy: r.closed_by,
});

interface WhatsNewSql {
  id: string;
  name: string;
  slides: unknown;
  audience: "all" | "signed_in";
  starts_at: string | Date | null;
  ends_at: string | Date | null;
  enabled: boolean;
  version: number;
  updated_by: string;
  updated_at: string | Date;
  created_at: string | Date;
}
const WHATS_NEW_COLUMNS = "id, name, slides, audience, starts_at, ends_at, enabled, version, updated_by, updated_at, created_at";
const toWhatsNew = (r: WhatsNewSql): WhatsNewRow => ({
  id: r.id,
  name: r.name,
  slides: json(r.slides) as readonly WhatsNewSlide[],
  audience: r.audience,
  startsAt: isoOrNull(r.starts_at),
  endsAt: isoOrNull(r.ends_at),
  enabled: r.enabled,
  version: Number(r.version),
  updatedBy: r.updated_by,
  updatedAt: iso(r.updated_at),
  createdAt: iso(r.created_at),
});

/** The queue's tabs: what waits to be checked, what waits to be sent, and what is over. */
export type OrderView = "check" | "send" | "sent" | "closed";
const VIEW_SQL: Readonly<Record<OrderView, string>> = {
  check: "o.status = 'placed' AND o.source = 'milestone' AND o.approved_at IS NULL",
  send: "o.status = 'placed' AND (o.source = 'coins' OR o.approved_at IS NOT NULL)",
  sent: "o.status = 'fulfilled'",
  closed: "o.status = 'cancelled'",
};

/** One transaction's steps, in the staff scope of one organisation. */
export class BadgesTx {
  constructor(
    readonly tx: SqlExecutor,
    readonly orgId: OrgId,
    readonly newId: () => string,
  ) {}

  /** Everything one learner's streak, badges, coins and claims change waits here; null when there is no such account. */
  async lock(learnerId: string): Promise<{ readonly name: string; readonly email: string; readonly createdAt: string; readonly verified: boolean } | null> {
    const [r] = await this.tx.query<{ name: string; email: string; created_at: string | Date; email_verified_at: string | Date | null }>(
      `SELECT name, email, created_at, email_verified_at FROM learners WHERE org_id = $1 AND id = $2 AND erased_at IS NULL FOR NO KEY UPDATE`,
      [this.orgId, learnerId],
    );
    return r === undefined ? null : { name: r.name, email: r.email, createdAt: iso(r.created_at), verified: r.email_verified_at !== null };
  }

  // --- the streak -------------------------------------------------------------------------------------------------

  async streak(learnerId: string): Promise<StreakRow | null> {
    const [r] = await this.tx.query<{ current: number; longest: number; last: string | null; backfilled_at: string | Date }>(
      `SELECT current, longest, to_char(last_kept_on, 'YYYY-MM-DD') AS last, backfilled_at FROM learn_streaks WHERE org_id = $1 AND learner_id = $2`,
      [this.orgId, learnerId],
    );
    return r === undefined ? null : { current: Number(r.current), longest: Number(r.longest), lastKeptOn: r.last, backfilledAt: iso(r.backfilled_at) };
  }

  async saveStreak(learnerId: string, s: StreakSummary, at: Date): Promise<void> {
    await this.tx.query(
      `INSERT INTO learn_streaks (org_id, learner_id, current, longest, last_kept_on, backfilled_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $6)
       ON CONFLICT (org_id, learner_id) DO UPDATE SET current = $3, longest = $4, last_kept_on = $5, updated_at = $6`,
      [this.orgId, learnerId, s.current, s.longest, s.lastKeptOn, at],
    );
  }

  async days(learnerId: string, from = "0001-01-01"): Promise<readonly StreakDayRow[]> {
    const rows = await this.tx.query<{ day: string; kind: StreakDayKind; way: StreakWay | null; note: string | null; set_by: string | null }>(
      `SELECT to_char(day, 'YYYY-MM-DD') AS day, kind, way, note, set_by FROM learn_streak_days WHERE org_id = $1 AND learner_id = $2 AND day >= $3::date ORDER BY learn_streak_days.day`,
      [this.orgId, learnerId, from],
    );
    return rows.map((r) => ({ day: r.day, kind: r.kind, way: r.way, note: r.note, setBy: r.set_by }));
  }

  async putDay(learnerId: string, d: StreakDayRow, at: Date): Promise<void> {
    await this.tx.query(
      `INSERT INTO learn_streak_days (org_id, learner_id, day, kind, way, note, set_by, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $8)
       ON CONFLICT (org_id, learner_id, day) DO UPDATE SET kind = $4, way = $5, note = $6, set_by = $7, updated_at = $8`,
      [this.orgId, learnerId, d.day, d.kind, d.way, d.note, d.setBy, at],
    );
  }

  /** A learner's past, written at once. */
  async addPast(learnerId: string, days: readonly { readonly day: string; readonly kind: "practice" | "day_off"; readonly way: StreakWay | null }[], at: Date): Promise<void> {
    if (days.length === 0) return;
    await this.tx.query(
      `INSERT INTO learn_streak_days (org_id, learner_id, day, kind, way, created_at, updated_at)
       SELECT $1, $2, d.day::date, d.kind, d.way, $6, $6 FROM unnest($3::text[], $4::text[], $5::text[]) AS d (day, kind, way) ON CONFLICT DO NOTHING`,
      [this.orgId, learnerId, days.map((d) => d.day), days.map((d) => d.kind), days.map((d) => d.way), at],
    );
  }

  async dropDay(learnerId: string, day: string): Promise<void> {
    await this.tx.query(`DELETE FROM learn_streak_days WHERE org_id = $1 AND learner_id = $2 AND day = $3`, [this.orgId, learnerId, day]);
  }

  /** The days kept by the rule before the ledger: any accepted answer or finished lesson, and the days off taken. */
  async history(learnerId: string, labRight: number): Promise<readonly { readonly day: string; readonly practised: boolean }[]> {
    return this.tx.query<{ day: string; practised: boolean }>(
      `SELECT day, bool_or(practised) AS practised FROM (
         SELECT ${IST_DAY("created_at")} AS day, true AS practised FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND status = 'passed'
         UNION SELECT ${IST_DAY("created_at")}, true FROM prep_checkpoint_submissions WHERE org_id = $1 AND learner_id = $2 AND status = 'passed'
         UNION SELECT ${IST_DAY("done_at")}, true FROM prep_lessons_done WHERE org_id = $1 AND learner_id = $2
         UNION SELECT ${IST_DAY("first_at")}, true FROM (${FULL_PROJECTS}) p WHERE learner_id = $2
         UNION SELECT day, true FROM (${LAB_DAYS}) b WHERE learner_id = $2 AND $3::int > 0 AND (n >= $3::int OR finished)
         UNION SELECT to_char(f.day, 'YYYY-MM-DD'), false FROM prep_freezes f WHERE f.org_id = $1 AND f.learner_id = $2) d
        GROUP BY day ORDER BY day`,
      [this.orgId, learnerId, labRight],
    );
  }

  /** What was accepted (in practice or a stage test) and finished on one day: each problem with every time the learner's answer to it was accepted; the projects that got all their points for the first time; and what they made right in labs. */
  async work(learnerId: string, day: string): Promise<{ readonly accepted: readonly { readonly problemId: string; readonly times: readonly string[] }[]; readonly lessons: number; readonly projects: number; readonly labs: { readonly right: number; readonly finished: boolean } }> {
    const rows = await this.tx.query<{ problem_id: string; at: string | Date }>(
      `WITH accepted AS (
         SELECT problem_id, created_at FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND status = 'passed' AND created_at < $4::timestamptz
         UNION ALL SELECT problem_id, created_at FROM prep_checkpoint_submissions WHERE org_id = $1 AND learner_id = $2 AND status = 'passed' AND created_at < $4::timestamptz)
       SELECT problem_id, created_at AS at FROM accepted WHERE problem_id IN (SELECT problem_id FROM accepted WHERE created_at >= $3::timestamptz) ORDER BY created_at`,
      [this.orgId, learnerId, dayStart(day), new Date(Date.parse(dayStart(day)) + 86_400_000)],
    );
    const by = new Map<string, string[]>();
    for (const r of rows) by.set(r.problem_id, [...(by.get(r.problem_id) ?? []), iso(r.at)]);
    const [l] = await this.tx.query<{ n: string }>(`SELECT count(*) AS n FROM prep_lessons_done WHERE org_id = $1 AND learner_id = $2 AND done_at >= $3::timestamptz AND done_at < $4::timestamptz`, [
      this.orgId,
      learnerId,
      dayStart(day),
      new Date(Date.parse(dayStart(day)) + 86_400_000),
    ]);
    const [p] = await this.tx.query<{ n: string }>(`SELECT count(*) AS n FROM (${FULL_PROJECTS}) p WHERE learner_id = $2 AND first_at >= $3::timestamptz AND first_at < $4::timestamptz`, [
      this.orgId,
      learnerId,
      dayStart(day),
      new Date(Date.parse(dayStart(day)) + 86_400_000),
    ]);
    const [b] = await this.tx.query<{ n: string; finished: boolean }>(`SELECT n, finished FROM (${LAB_DAYS}) b WHERE learner_id = $2 AND day = $3`, [this.orgId, learnerId, day]);
    return { accepted: [...by].map(([problemId, times]) => ({ problemId, times })), lessons: Number(l!.n), projects: Number(p!.n), labs: { right: Number(b?.n ?? 0), finished: b?.finished ?? false } };
  }

  /** When the learner's newest accepted answer to a problem came in, or a lesson was finished: the stored time, not the judge's. */
  async stepAt(learnerId: string, kind: "solve" | "lesson", refId: string): Promise<string | null> {
    const [r] = await this.tx.query<{ at: string | Date | null }>(
      kind === "solve"
        ? `SELECT max(created_at) AS at FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND problem_id = $3 AND status = 'passed'`
        : `SELECT max(done_at) AS at FROM prep_lessons_done WHERE org_id = $1 AND learner_id = $2 AND lesson_id = $3`,
      [this.orgId, learnerId, refId],
    );
    return isoOrNull(r?.at ?? null);
  }

  /** Days off taken, and how many extra ones milestones gave that are not used yet. */
  async daysOff(learnerId: string, month: string): Promise<{ readonly inMonth: number; readonly extraLeft: number }> {
    const [r] = await this.tx.query<{ in_month: string; used: string; given: string | null }>(
      `SELECT count(*) FILTER (WHERE NOT extra AND to_char(day, 'YYYY-MM') = $3) AS in_month, count(*) FILTER (WHERE extra) AS used,
              (SELECT sum(days_off_paid) FROM learn_milestones_reached WHERE org_id = $1 AND learner_id = $2) AS given
         FROM prep_freezes WHERE org_id = $1 AND learner_id = $2`,
      [this.orgId, learnerId, month],
    );
    return { inMonth: Number(r!.in_month), extraLeft: Math.max(0, Number(r!.given ?? 0) - Number(r!.used)) };
  }

  async takeDayOff(learnerId: string, day: string, extra: boolean): Promise<void> {
    await this.tx.query(`INSERT INTO prep_freezes (org_id, learner_id, day, extra) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING`, [this.orgId, learnerId, day, extra]);
  }

  // --- coins --------------------------------------------------------------------------------------------------------

  /** Once per key; false when it was paid before. */
  async pay(learnerId: string, rule: string, amount: number, key: string, at: Date): Promise<boolean> {
    if (amount === 0) return false;
    const rows = await this.tx.query(`INSERT INTO prep_coins (org_id, id, learner_id, rule, amount, key, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (org_id, learner_id, key) DO NOTHING RETURNING id`, [
      this.orgId,
      this.newId(),
      learnerId,
      rule,
      amount,
      key,
      at,
    ]);
    return rows.length > 0;
  }

  // --- badges -------------------------------------------------------------------------------------------------------

  async badges(): Promise<readonly BadgeRow[]> {
    return (await this.tx.query<BadgeSql>(`SELECT ${BADGE_COLUMNS} FROM learn_badges WHERE org_id = $1 ORDER BY category, position, id`, [this.orgId])).map(toBadge);
  }

  /** The built-in ones a site does not have yet. Learners are checked against them as they come, so no sweep is owed. */
  async addDefaults(badges: readonly Badge[], milestones: readonly Milestone[]): Promise<void> {
    for (const b of badges) {
      await this.tx.query(
        `INSERT INTO learn_badges (org_id, id, builtin, category, position, rule, title, line, translations, art, tone, enabled, swept_version, updated_by)
         VALUES ($1, $2, true, $3, $4, $5::jsonb, $6, $7, $8::jsonb, $9, $10, $11, 1, 'Built in') ON CONFLICT DO NOTHING`,
        [this.orgId, b.id, b.category, b.position, JSON.stringify(b.rule), b.title, b.line, JSON.stringify(b.translations), b.art, b.tone, b.enabled],
      );
    }
    for (const m of milestones) {
      await this.tx.query(
        `INSERT INTO learn_milestones (org_id, id, builtin, days, title, line, translations, coins, days_off, enabled, updated_by)
         VALUES ($1, $2, true, $3, $4, $5, $6::jsonb, $7, $8, $9, 'Built in') ON CONFLICT DO NOTHING`,
        [this.orgId, m.id, m.days, m.title, m.line, JSON.stringify(m.translations), m.coins, m.daysOff, m.enabled],
      );
    }
  }

  async addBadge(id: string, d: BadgeDraft, by: string): Promise<BadgeRow | null> {
    const rows = await this.tx.query<BadgeSql>(
      `INSERT INTO learn_badges (org_id, id, category, position, rule, title, line, translations, art, tone, enabled, updated_by)
       VALUES ($1, $2, $3, (SELECT coalesce(max(position), -1) + 1 FROM learn_badges WHERE org_id = $1 AND category = $3), $4::jsonb, $5, $6, $7::jsonb, $8, $9, $10, $11)
       ON CONFLICT DO NOTHING RETURNING ${BADGE_COLUMNS}`,
      [this.orgId, id, d.category, JSON.stringify(d.rule), d.title, d.line, JSON.stringify(d.translations), d.art, d.tone, d.enabled, by],
    );
    return rows[0] === undefined ? null : toBadge(rows[0]);
  }

  async saveBadge(id: string, d: BadgeDraft, by: string, version: number): Promise<BadgeRow | null> {
    const [was] = await this.tx.query<BadgeSql>(`SELECT ${BADGE_COLUMNS} FROM learn_badges WHERE org_id = $1 AND id = $2 FOR UPDATE`, [this.orgId, id]);
    if (was === undefined) return null;
    if (Number(was.version) !== version) throw new EngageChanged(Number(was.version));
    const rows = await this.tx.query<BadgeSql>(
      `UPDATE learn_badges SET category = $3, rule = $4::jsonb, title = $5, line = $6, translations = $7::jsonb, art = $8, tone = $9, enabled = $10, updated_by = $11,
              version = version + 1, updated_at = now()
        WHERE org_id = $1 AND id = $2 RETURNING ${BADGE_COLUMNS}`,
      [this.orgId, id, d.category, JSON.stringify(d.rule), d.title, d.line, JSON.stringify(d.translations), d.art, d.tone, d.enabled, by],
    );
    return toBadge(rows[0]!);
  }

  async orderBadges(ids: readonly string[]): Promise<void> {
    await this.tx.query(`UPDATE learn_badges b SET position = o.at - 1 FROM unnest($2::text[]) WITH ORDINALITY AS o (id, at) WHERE b.org_id = $1 AND b.id = o.id`, [this.orgId, [...ids]]);
  }

  async badgeSwept(id: string, version: number): Promise<void> {
    await this.tx.query(`UPDATE learn_badges SET swept_version = $3 WHERE org_id = $1 AND id = $2 AND version = $3`, [this.orgId, id, version]);
  }

  async holders(): Promise<ReadonlyMap<string, number>> {
    const rows = await this.tx.query<{ badge_id: string; n: string }>(`SELECT badge_id, count(*) AS n FROM learn_badge_awards WHERE org_id = $1 AND revoked_at IS NULL GROUP BY badge_id`, [this.orgId]);
    return new Map(rows.map((r) => [r.badge_id, Number(r.n)]));
  }

  async awards(learnerId: string): Promise<readonly BadgeAward[]> {
    const rows = await this.tx.query<{
      badge_id: string;
      earned_at: string | Date;
      source: BadgeAward["source"];
      given_by: string | null;
      reason: string | null;
      seen_at: string | Date | null;
      revoked_at: string | Date | null;
      revoke_reason: string | null;
    }>(`SELECT badge_id, earned_at, source, given_by, reason, seen_at, revoked_at, revoke_reason FROM learn_badge_awards WHERE org_id = $1 AND learner_id = $2 ORDER BY earned_at, badge_id`, [this.orgId, learnerId]);
    return rows.map((r) => ({
      badgeId: r.badge_id,
      earnedAt: iso(r.earned_at),
      source: r.source,
      givenBy: r.given_by,
      reason: r.reason,
      seenAt: isoOrNull(r.seen_at),
      revokedAt: isoOrNull(r.revoked_at),
      revokeReason: r.revoke_reason,
    }));
  }

  /** Earned once: false when the learner holds it, or staff took it back. */
  async award(learnerId: string, badgeId: string, source: "rule" | "history" | "milestone", earnedAt: string, now: Date): Promise<boolean> {
    const rows = await this.tx.query(
      `INSERT INTO learn_badge_awards (org_id, learner_id, badge_id, earned_at, source, seen_at) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT DO NOTHING RETURNING badge_id`,
      [this.orgId, learnerId, badgeId, earnedAt, source, source === "history" ? now : null],
    );
    return rows.length > 0;
  }

  /** Staff give it, or give back one taken away; false when the learner holds it now. */
  async give(learnerId: string, badgeId: string, by: string, reason: string, at: Date): Promise<boolean> {
    const rows = await this.tx.query(
      `INSERT INTO learn_badge_awards AS a (org_id, learner_id, badge_id, earned_at, source, given_by, reason) VALUES ($1, $2, $3, $4, 'staff', $5, $6)
       ON CONFLICT (org_id, learner_id, badge_id) DO UPDATE SET earned_at = $4, source = 'staff', given_by = $5, reason = $6, seen_at = NULL, revoked_at = NULL, revoked_by = NULL, revoke_reason = NULL
         WHERE a.revoked_at IS NOT NULL RETURNING badge_id`,
      [this.orgId, learnerId, badgeId, at, by, reason],
    );
    return rows.length > 0;
  }

  async takeBack(learnerId: string, badgeId: string, by: string, reason: string, at: Date): Promise<boolean> {
    const rows = await this.tx.query(
      `UPDATE learn_badge_awards SET revoked_at = $4, revoked_by = $5, revoke_reason = $6 WHERE org_id = $1 AND learner_id = $2 AND badge_id = $3 AND revoked_at IS NULL RETURNING badge_id`,
      [this.orgId, learnerId, badgeId, at, by, reason],
    );
    return rows.length > 0;
  }

  async seen(learnerId: string, ids: readonly string[], at: Date): Promise<void> {
    await this.tx.query(`UPDATE learn_badge_awards SET seen_at = $4 WHERE org_id = $1 AND learner_id = $2 AND badge_id = ANY($3::text[]) AND seen_at IS NULL`, [this.orgId, learnerId, [...ids], at]);
  }

  /** Each problem the learner solved, by the time of its first accepted answer. */
  async firstSolves(learnerId: string): Promise<readonly { readonly problemId: string; readonly at: string }[]> {
    const rows = await this.tx.query<{ problem_id: string; at: string | Date }>(
      `SELECT problem_id, min(created_at) AS at FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND status = 'passed' GROUP BY problem_id ORDER BY at`,
      [this.orgId, learnerId],
    );
    return rows.map((r) => ({ problemId: r.problem_id, at: iso(r.at) }));
  }

  async lessonTimes(learnerId: string): Promise<readonly string[]> {
    return (await this.tx.query<{ at: string | Date }>(`SELECT done_at AS at FROM prep_lessons_done WHERE org_id = $1 AND learner_id = $2 ORDER BY done_at`, [this.orgId, learnerId])).map((r) => iso(r.at));
  }

  /** The days whose problem the learner first solved on the day itself; not a past day staff filled afterwards. */
  async potdTimes(learnerId: string): Promise<readonly string[]> {
    const rows = await this.tx.query<{ at: string | Date }>(
      `SELECT f.at FROM (SELECT problem_id, min(created_at) AS at FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND status = 'passed'
                            AND problem_id IN (SELECT problem_id FROM prep_potd WHERE org_id = $1) GROUP BY problem_id) f
         JOIN prep_potd d ON d.org_id = $1 AND d.problem_id = f.problem_id AND to_char(d.day, 'YYYY-MM-DD') = ${IST_DAY("f.at")} AND (d.set_at IS NULL OR d.set_at <= f.at)
        ORDER BY f.at`,
      [this.orgId, learnerId],
    );
    return rows.map((r) => iso(r.at));
  }

  async contestFacts(learnerId: string): Promise<readonly { readonly rank: number; readonly field: number; readonly rating: number; readonly at: string }[]> {
    const rows = await this.tx.query<{ rank: number; field: string; after: number; rated_at: string | Date }>(
      `SELECT r.rank, (SELECT count(*) FROM prep_ratings f WHERE f.org_id = r.org_id AND f.contest_id = r.contest_id) AS field, r.after, r.rated_at
         FROM prep_ratings r WHERE r.org_id = $1 AND r.learner_id = $2 ORDER BY r.rated_at`,
      [this.orgId, learnerId],
    );
    return rows.map((r) => ({ rank: Number(r.rank), field: Number(r.field), rating: Number(r.after), at: iso(r.rated_at) }));
  }

  async experienceTimes(learnerId: string): Promise<readonly string[]> {
    return (
      await this.tx.query<{ at: string | Date }>(`SELECT coalesce(published_at, created_at) AS at FROM prep_experiences WHERE org_id = $1 AND learner_id = $2 AND status = 'published' ORDER BY at`, [this.orgId, learnerId])
    ).map((r) => iso(r.at));
  }

  /** Every problem solved and lesson finished, each as `problem:<slug>` or `lesson:<slug>` with its id. */
  async done(learnerId: string): Promise<ReadonlyMap<string, string>> {
    const rows = await this.tx.query<{ id: string; name: string }>(
      `SELECT id, 'problem:' || slug AS name FROM practice_problems WHERE org_id = $1 AND id IN (SELECT problem_id FROM practice_submissions WHERE org_id = $1 AND learner_id = $2 AND status = 'passed')
       UNION ALL SELECT l.id, 'lesson:' || l.slug FROM prep_lessons l JOIN prep_lessons_done d ON d.org_id = l.org_id AND d.lesson_id = l.id WHERE d.org_id = $1 AND d.learner_id = $2`,
      [this.orgId, learnerId],
    );
    return new Map(rows.map((r) => [r.name, r.id]));
  }

  // --- milestones -----------------------------------------------------------------------------------------------------

  async milestones(): Promise<readonly Milestone[]> {
    return (await this.tx.query<MilestoneSql>(`SELECT ${MILESTONE_COLUMNS} FROM learn_milestones WHERE org_id = $1 ORDER BY days, id`, [this.orgId])).map(toMilestone);
  }

  async reached(learnerId: string): Promise<readonly MilestoneReached[]> {
    const rows = await this.tx.query<{ milestone_id: string; reached_on: string; source: "streak" | "history"; coins_paid: number; days_off_paid: number; created_at: string | Date }>(
      `SELECT milestone_id, to_char(reached_on, 'YYYY-MM-DD') AS reached_on, source, coins_paid, days_off_paid, created_at FROM learn_milestones_reached WHERE org_id = $1 AND learner_id = $2`,
      [this.orgId, learnerId],
    );
    return rows.map((r) => ({ milestoneId: r.milestone_id, reachedOn: r.reached_on, source: r.source, coinsPaid: Number(r.coins_paid), daysOffPaid: Number(r.days_off_paid), createdAt: iso(r.created_at) }));
  }

  async reach(learnerId: string, m: { readonly id: string; readonly coins: number; readonly daysOff: number }, on: string, source: "streak" | "history", at: Date): Promise<boolean> {
    const rows = await this.tx.query(
      `INSERT INTO learn_milestones_reached (org_id, learner_id, milestone_id, reached_on, source, coins_paid, days_off_paid, created_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT DO NOTHING RETURNING milestone_id`,
      [this.orgId, learnerId, m.id, on, source, source === "history" ? 0 : m.coins, source === "history" ? 0 : m.daysOff, at],
    );
    return rows.length > 0;
  }

  /** How many reached each by a streak (not by history). */
  async reachedCounts(): Promise<ReadonlyMap<string, number>> {
    const rows = await this.tx.query<{ milestone_id: string; n: string }>(`SELECT milestone_id, count(*) AS n FROM learn_milestones_reached WHERE org_id = $1 AND source = 'streak' GROUP BY milestone_id`, [this.orgId]);
    return new Map(rows.map((r) => [r.milestone_id, Number(r.n)]));
  }

  /** Learners whose living streak is this long now. */
  async estimate(days: number, yesterday: string): Promise<number> {
    const [r] = await this.tx.query<{ n: string }>(`SELECT count(*) AS n FROM learn_streaks WHERE org_id = $1 AND last_kept_on >= $2 AND current >= $3`, [this.orgId, yesterday, days]);
    return Number(r!.n);
  }

  async addMilestone(id: string, d: MilestoneDraft, by: string): Promise<Milestone | null> {
    const rows = await this.tx.query<MilestoneSql>(
      `INSERT INTO learn_milestones (org_id, id, days, title, line, translations, coins, days_off, badge_id, item_id, claim_days, enabled, updated_by)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8, $9, $10, $11, $12, $13) ON CONFLICT DO NOTHING RETURNING ${MILESTONE_COLUMNS}`,
      [this.orgId, id, d.days, d.title, d.line, JSON.stringify(d.translations), d.coins, d.daysOff, d.badgeId, d.itemId, d.claimDays, d.enabled, by],
    );
    return rows[0] === undefined ? null : toMilestone(rows[0]);
  }

  /** The milestone, held for its save; the caller checks what may still change. */
  async milestoneForSave(id: string, version: number): Promise<Milestone | null> {
    const [was] = await this.tx.query<MilestoneSql>(`SELECT ${MILESTONE_COLUMNS} FROM learn_milestones WHERE org_id = $1 AND id = $2 FOR UPDATE`, [this.orgId, id]);
    if (was === undefined) return null;
    if (Number(was.version) !== version) throw new EngageChanged(Number(was.version));
    return toMilestone(was);
  }

  async saveMilestone(id: string, d: MilestoneDraft, by: string): Promise<Milestone> {
    const rows = await this.tx.query<MilestoneSql>(
      `UPDATE learn_milestones SET days = $3, title = $4, line = $5, translations = $6::jsonb, coins = $7, days_off = $8, badge_id = $9, item_id = $10, claim_days = $11, enabled = $12,
              updated_by = $13, version = version + 1, updated_at = now()
        WHERE org_id = $1 AND id = $2 RETURNING ${MILESTONE_COLUMNS}`,
      [this.orgId, id, d.days, d.title, d.line, JSON.stringify(d.translations), d.coins, d.daysOff, d.badgeId, d.itemId, d.claimDays, d.enabled, by],
    );
    return toMilestone(rows[0]!);
  }

  // --- items ------------------------------------------------------------------------------------------------------------

  async items(): Promise<readonly RewardItem[]> {
    const rows = await this.tx.query<ItemRow>(`SELECT ${ITEM_COLUMNS} FROM prep_store_items WHERE org_id = $1 ORDER BY created_at, id`, [this.orgId]);
    return rows.map(toItem);
  }

  /** A new milestone-only item (no price, never on sale), or a change to one. Null when there is no such item of that kind of sale. */
  async saveItem(id: string | null, d: RewardItemDraft, version: number): Promise<RewardItem | null> {
    const params = [this.orgId, id ?? this.newId(), d.title, d.description, d.kind, d.plusDays, d.couponPercent, d.stock, JSON.stringify(d.translations)];
    if (id !== null) {
      const [was] = await this.tx.query<{ version: number }>(`SELECT version FROM prep_store_items WHERE org_id = $1 AND id = $2 AND price_coins = 0 FOR UPDATE`, [this.orgId, id]);
      if (was === undefined) return null;
      if (Number(was.version) !== version) throw new EngageChanged(Number(was.version));
    }
    const rows = await this.tx.query<ItemRow>(
      id === null
        ? `INSERT INTO prep_store_items (org_id, id, title, description, kind, plus_days, coupon_percent, stock, translations, price_coins, active)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, 0, false) RETURNING ${ITEM_COLUMNS}`
        : `UPDATE prep_store_items SET title = $3, description = $4, kind = $5, plus_days = $6, coupon_percent = $7, stock = $8, translations = $9::jsonb, version = version + 1
            WHERE org_id = $1 AND id = $2 RETURNING ${ITEM_COLUMNS}`,
      params,
    );
    const r = rows[0]!;
    return toItem(r);
  }

  // --- orders ------------------------------------------------------------------------------------------------------------

  async order(id: string, learnerId: string | null = null): Promise<RewardOrder | null> {
    const [r] = await this.tx.query<OrderSql>(`${ORDER_FROM} WHERE o.org_id = $1 AND o.id = $2 AND ($3::text IS NULL OR o.learner_id = $3)`, [this.orgId, id, learnerId]);
    return r === undefined ? null : toOrder(r);
  }

  /** The learner's orders, newest first: their claims, or everything (staff's view of a learner). */
  async ordersOf(learnerId: string, source: "milestone" | null = null): Promise<readonly RewardOrder[]> {
    return (
      await this.tx.query<OrderSql>(`${ORDER_FROM} WHERE o.org_id = $1 AND o.learner_id = $2 AND ($3::text IS NULL OR o.source = $3) ORDER BY o.created_at DESC, o.id LIMIT 200`, [this.orgId, learnerId, source])
    ).map(toOrder);
  }

  /** One page of staff's queue: what waits first oldest first, what is over newest first. `after`: the last row's time and id. */
  async queue(view: OrderView, source: "coins" | "milestone" | null, after: { readonly at: string; readonly id: string } | null, limit: number): Promise<readonly (RewardOrder & { readonly learnerName: string })[]> {
    const waiting = view === "check" || view === "send";
    const rows = await this.tx.query<OrderSql & { learner_name: string }>(
      `SELECT q.*, l.name AS learner_name FROM (${ORDER_FROM}
          WHERE o.org_id = $1 AND ${VIEW_SQL[view]} AND ($2::text IS NULL OR o.source = $2)
            AND ($3::timestamptz IS NULL OR (o.created_at, o.id) ${waiting ? ">" : "<"} ($3::timestamptz, $4))
          ORDER BY o.created_at ${waiting ? "" : "DESC"}, o.id ${waiting ? "" : "DESC"} LIMIT $5) q
         JOIN learners l ON l.org_id = $1 AND l.id = q.learner_id ORDER BY q.created_at ${waiting ? "" : "DESC"}, q.id ${waiting ? "" : "DESC"}`,
      [this.orgId, source, after?.at ?? null, after?.id ?? "", limit],
    );
    return rows.map((r) => ({ ...toOrder(r), learnerName: r.learner_name }));
  }

  async queueCounts(): Promise<{ readonly check: number; readonly send: number }> {
    const [r] = await this.tx.query<{ check: string; send: string }>(
      `SELECT count(*) FILTER (WHERE ${VIEW_SQL.check}) AS "check", count(*) FILTER (WHERE ${VIEW_SQL.send}) AS send FROM prep_store_orders o WHERE o.org_id = $1 AND o.status = 'placed'`,
      [this.orgId],
    );
    return { check: Number(r!.check), send: Number(r!.send) };
  }

  async address(id: string): Promise<string | null> {
    const [r] = await this.tx.query<{ address: string }>(`SELECT address FROM prep_store_orders WHERE org_id = $1 AND id = $2`, [this.orgId, id]);
    return r?.address ?? null;
  }

  /** The item held for a claim, one of its stock taken; null when none is left. */
  async #takeStock(itemId: string): Promise<StoreItem | null> {
    const [r] = await this.tx.query<ItemRow>(`SELECT ${ITEM_COLUMNS} FROM prep_store_items WHERE org_id = $1 AND id = $2 FOR UPDATE`, [this.orgId, itemId]);
    const item = r === undefined ? null : toItem(r);
    if (item === null || (item.stock !== null && item.stock <= 0)) return null;
    if (item.stock !== null) await this.tx.query(`UPDATE prep_store_items SET stock = stock - 1, version = version + 1 WHERE org_id = $1 AND id = $2`, [this.orgId, itemId]);
    return item;
  }

  async #returnStock(itemId: string): Promise<void> {
    await this.tx.query(`UPDATE prep_store_items SET stock = stock + 1, version = version + 1 WHERE org_id = $1 AND id = $2 AND stock IS NOT NULL`, [this.orgId, itemId]);
  }

  /** Claims a milestone's item, under the learner's lock. An item that gives itself (Plus, a coupon) is given at once. */
  async claim(learnerId: string, milestoneId: string, itemId: string, at: Date): Promise<RewardOrder | "sold_out" | "claimed"> {
    const [had] = await this.tx.query(`SELECT 1 FROM prep_store_orders WHERE org_id = $1 AND learner_id = $2 AND milestone_id = $3 AND (status <> 'cancelled' OR refused)`, [this.orgId, learnerId, milestoneId]);
    if (had !== undefined) return "claimed";
    const item = await this.#takeStock(itemId);
    if (item === null) return "sold_out";
    const id = this.newId();
    const given = item.kind === "plus" || item.kind === "coupon";
    await this.tx.query(
      `INSERT INTO prep_store_orders (org_id, id, learner_id, item_id, title, price_coins, status, source, milestone_id, created_at, closed_at) VALUES ($1, $2, $3, $4, $5, 0, $6, 'milestone', $7, $8, $9)`,
      [this.orgId, id, learnerId, itemId, item.title, given ? "fulfilled" : "placed", milestoneId, at, given ? at : null],
    );
    if (given) await giveItem(this.tx, this.newId, this.orgId, learnerId, id, item, at);
    return (await this.order(id))!;
  }

  /** One guarded move: each names the state it leaves, so two at once cannot both win. False: it was not in that state. */
  async #move(id: string, from: string, set: string, params: readonly unknown[]): Promise<{ readonly learnerId: string; readonly itemId: string; readonly source: string; readonly priceCoins: number } | null> {
    const [r] = await this.tx.query<{ learner_id: string; item_id: string; source: string; price_coins: number }>(
      `UPDATE prep_store_orders o SET ${set} WHERE o.org_id = $1 AND o.id = $2 AND ${from} RETURNING o.learner_id, o.item_id, o.source, o.price_coins`,
      [this.orgId, id, ...params],
    );
    return r === undefined ? null : { learnerId: r.learner_id, itemId: r.item_id, source: r.source, priceCoins: Number(r.price_coins) };
  }

  async setAddress(id: string, learnerId: string, address: string): Promise<boolean> {
    return (await this.#move(id, `${VIEW_SQL.send} AND o.source = 'milestone' AND o.learner_id = $4`, "address = $3", [address, learnerId])) !== null;
  }

  async approve(id: string, by: string, at: Date): Promise<boolean> {
    return (await this.#move(id, VIEW_SQL.check, "approved_at = $3, approved_by = $4", [at, by])) !== null;
  }

  /** Closed without sending: by the learner (`by` null) or refused by staff with a reason. The stock, and a purchase's coins, go back once. */
  async cancel(id: string, who: { readonly learnerId: string } | { readonly by: string; readonly reason: string }, at: Date): Promise<boolean> {
    const learner = "learnerId" in who;
    const moved = learner
      ? await this.#move(id, "o.status = 'placed' AND o.learner_id = $4", "status = 'cancelled', closed_at = $3, address = ''", [at, who.learnerId])
      : await this.#move(id, "o.status = 'placed'", "status = 'cancelled', refused = true, closed_at = $3, closed_by = $4, note = $5, address = ''", [at, who.by, who.reason]);
    if (moved === null) return false;
    await this.#returnStock(moved.itemId);
    await this.pay(moved.learnerId, "store_refund", moved.priceCoins, `store-refund:${id}`, at);
    return true;
  }

  async sent(id: string, by: string, courier: string | null, tracking: string | null, at: Date): Promise<boolean> {
    return (await this.#move(id, `${VIEW_SQL.send} AND (o.address <> '' OR (SELECT kind FROM prep_store_items i WHERE i.org_id = o.org_id AND i.id = o.item_id) <> 'physical')`, "status = 'fulfilled', closed_at = $3, closed_by = $4, courier = $5, tracking = $6", [at, by, courier, tracking])) !== null;
  }

  async setTracking(id: string, courier: string | null, tracking: string | null, since: Date): Promise<boolean> {
    return (await this.#move(id, "o.status = 'fulfilled' AND o.closed_at >= $5", "courier = $3, tracking = $4", [courier, tracking, since])) !== null;
  }

  /** A refused claim checked again: back to the start, if one is still in stock. */
  async reopen(id: string): Promise<"done" | "sold_out" | "not_refused"> {
    const moved = await this.#move(id, "o.status = 'cancelled' AND o.refused AND o.source = 'milestone'", "status = 'placed', refused = false, approved_at = NULL, approved_by = NULL, closed_at = NULL, closed_by = NULL, note = ''", []);
    if (moved === null) return "not_refused";
    return (await this.#takeStock(moved.itemId)) === null ? "sold_out" : "done";
  }

  /** Addresses, and what finds them again, once kept long enough after the order closed. */
  async blankAddresses(before: Date): Promise<number> {
    const rows = await this.tx.query(`UPDATE prep_store_orders SET address = '', courier = NULL, tracking = NULL WHERE org_id = $1 AND closed_at < $2 AND (address <> '' OR tracking IS NOT NULL) RETURNING id`, [this.orgId, before]);
    return rows.length;
  }

  // --- the rules, "What's new" ----------------------------------------------------------------------------------------------

  async rules(): Promise<{ readonly rules: unknown; readonly version: number } | null> {
    const [r] = await this.tx.query<{ rules: unknown; version: number }>(`SELECT rules, version FROM learn_engage_rules WHERE org_id = $1`, [this.orgId]);
    return r === undefined ? null : { rules: json(r.rules), version: Number(r.version) };
  }

  async saveRules(rules: object, by: string, version: number): Promise<number> {
    const rows = await this.tx.query<{ version: number }>(
      version === 0
        ? `INSERT INTO learn_engage_rules (org_id, rules, updated_by) VALUES ($1, $2::jsonb, $3) ON CONFLICT DO NOTHING RETURNING version`
        : `UPDATE learn_engage_rules SET rules = $2::jsonb, updated_by = $3, version = version + 1, updated_at = now() WHERE org_id = $1 AND version = $4 RETURNING version`,
      [this.orgId, JSON.stringify(rules), by, ...(version === 0 ? [] : [version])],
    );
    if (rows[0] === undefined) throw new EngageChanged((await this.rules())?.version ?? 0);
    return Number(rows[0].version);
  }

  async windows(): Promise<readonly WhatsNewRow[]> {
    return (await this.tx.query<WhatsNewSql>(`SELECT ${WHATS_NEW_COLUMNS} FROM learn_whats_new WHERE org_id = $1 ORDER BY updated_at DESC, id`, [this.orgId])).map(toWhatsNew);
  }

  async addWindow(d: WhatsNewDraft, by: string): Promise<WhatsNewRow> {
    const rows = await this.tx.query<WhatsNewSql>(
      `INSERT INTO learn_whats_new (org_id, id, name, slides, audience, starts_at, ends_at, enabled, updated_by) VALUES ($1, $2, $3, $4::jsonb, $5, $6, $7, $8, $9) RETURNING ${WHATS_NEW_COLUMNS}`,
      [this.orgId, this.newId(), d.name, JSON.stringify(d.slides), d.audience, d.startsAt, d.endsAt, d.enabled, by],
    );
    return toWhatsNew(rows[0]!);
  }

  async saveWindow(id: string, d: WhatsNewDraft, by: string, version: number): Promise<WhatsNewRow | null> {
    const [was] = await this.tx.query<{ version: number }>(`SELECT version FROM learn_whats_new WHERE org_id = $1 AND id = $2 FOR UPDATE`, [this.orgId, id]);
    if (was === undefined) return null;
    if (Number(was.version) !== version) throw new EngageChanged(Number(was.version));
    const rows = await this.tx.query<WhatsNewSql>(
      `UPDATE learn_whats_new SET name = $3, slides = $4::jsonb, audience = $5, starts_at = $6, ends_at = $7, enabled = $8, updated_by = $9, version = version + 1, updated_at = now()
        WHERE org_id = $1 AND id = $2 RETURNING ${WHATS_NEW_COLUMNS}`,
      [this.orgId, id, d.name, JSON.stringify(d.slides), d.audience, d.startsAt, d.endsAt, d.enabled, by],
    );
    return toWhatsNew(rows[0]!);
  }

  async removeWindow(id: string): Promise<boolean> {
    return (await this.tx.query(`DELETE FROM learn_whats_new WHERE org_id = $1 AND id = $2 RETURNING id`, [this.orgId, id])).length > 0;
  }

  async windowsSeen(learnerId: string): Promise<ReadonlySet<string>> {
    return new Set((await this.tx.query<{ window_id: string }>(`SELECT window_id FROM learn_whats_new_seen WHERE org_id = $1 AND learner_id = $2`, [this.orgId, learnerId])).map((r) => r.window_id));
  }

  async windowSeen(learnerId: string, id: string): Promise<boolean> {
    const [found] = await this.tx.query(`SELECT 1 FROM learn_whats_new WHERE org_id = $1 AND id = $2`, [this.orgId, id]);
    if (found === undefined) return false;
    await this.tx.query(`INSERT INTO learn_whats_new_seen (org_id, window_id, learner_id) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`, [this.orgId, id, learnerId]);
    return true;
  }

  /** Learners by their email, or by the start of a name. */
  async findLearners(q: string, limit: number): Promise<readonly { readonly id: string; readonly name: string; readonly email: string }[]> {
    const like = `${q.trim().toLowerCase().replace(/[\\%_]/g, "\\$&")}%`;
    return this.tx.query<{ id: string; name: string; email: string }>(`SELECT id, name, email FROM learners WHERE org_id = $1 AND erased_at IS NULL AND (lower(email) LIKE $2 OR lower(name) LIKE $2) ORDER BY lower(name), id LIMIT $3`, [
      this.orgId,
      like,
      limit,
    ]);
  }

  // --- the sweep ------------------------------------------------------------------------------------------------------------

  /** A deleted account's rows here, deleted again (LEARN_BADGES_DATA). */
  forget(learnerId: string): Promise<unknown> {
    return LEARN_BADGES_DATA.erase(this.tx, this.orgId, learnerId);
  }

  /** Learners nobody has worked out yet, a batch at a time. */
  async withoutStreak(after: string, limit: number): Promise<readonly string[]> {
    return (
      await this.tx.query<{ id: string }>(
        `SELECT l.id FROM learners l WHERE l.org_id = $1 AND l.id > $2 AND l.erased_at IS NULL AND NOT EXISTS (SELECT 1 FROM learn_streaks s WHERE s.org_id = $1 AND s.learner_id = l.id) ORDER BY l.id LIMIT $3`,
        [this.orgId, after, limit],
      )
    ).map((r) => r.id);
  }

  /** Days since `from` on which a learner did something that the ledger has no row for. */
  async missedDays(from: string, labRight: number, limit = 2000): Promise<readonly { readonly learnerId: string; readonly day: string }[]> {
    const rows = await this.tx.query<{ learner_id: string; day: string }>(
      `SELECT DISTINCT w.learner_id, w.day FROM (
         SELECT learner_id, ${IST_DAY("created_at")} AS day FROM practice_submissions WHERE org_id = $1 AND status = 'passed' AND created_at >= $2::timestamptz
         UNION SELECT learner_id, ${IST_DAY("created_at")} FROM prep_checkpoint_submissions WHERE org_id = $1 AND status = 'passed' AND created_at >= $2::timestamptz
         UNION SELECT learner_id, ${IST_DAY("done_at")} FROM prep_lessons_done WHERE org_id = $1 AND done_at >= $2::timestamptz
         UNION SELECT learner_id, ${IST_DAY("first_at")} FROM (${FULL_PROJECTS}) p WHERE first_at >= $2::timestamptz
         UNION SELECT learner_id, day FROM (${LAB_DAYS}) b WHERE day >= $4::text AND $5::int > 0 AND (n >= $5::int OR finished)) w
        JOIN learners l ON l.org_id = $1 AND l.id = w.learner_id AND l.erased_at IS NULL
        WHERE NOT EXISTS (SELECT 1 FROM learn_streak_days d WHERE d.org_id = $1 AND d.learner_id = w.learner_id AND d.day = w.day::date AND d.kind <> 'day_off') ORDER BY 1, 2 LIMIT $3`,
      [this.orgId, dayStart(from), limit, from, labRight],
    );
    return rows.map((r) => ({ learnerId: r.learner_id, day: r.day }));
  }

  /** Days off taken since `from` that the ledger has no row for: an older server writes one and not the other. */
  async missedDaysOff(from: string, limit = 2000): Promise<readonly { readonly learnerId: string; readonly day: string }[]> {
    const rows = await this.tx.query<{ learner_id: string; day: string }>(
      `SELECT f.learner_id, to_char(f.day, 'YYYY-MM-DD') AS day FROM prep_freezes f JOIN learners l ON l.org_id = $1 AND l.id = f.learner_id AND l.erased_at IS NULL
        WHERE f.org_id = $1 AND f.day >= $2::date AND NOT EXISTS (SELECT 1 FROM learn_streak_days d WHERE d.org_id = $1 AND d.learner_id = f.learner_id AND d.day = f.day) ORDER BY 1, 2 LIMIT $3`,
      [this.orgId, from, limit],
    );
    return rows.map((r) => ({ learnerId: r.learner_id, day: r.day }));
  }

  async tookDayOff(learnerId: string, day: string): Promise<boolean> {
    return (await this.tx.query(`SELECT 1 FROM prep_freezes WHERE org_id = $1 AND learner_id = $2 AND day = $3::date`, [this.orgId, learnerId, day])).length > 0;
  }

  async learnersAfter(cursor: string, limit: number): Promise<readonly string[]> {
    return (await this.tx.query<{ learner_id: string }>(`SELECT learner_id FROM learn_streaks WHERE org_id = $1 AND learner_id > $2 ORDER BY learner_id LIMIT $3`, [this.orgId, cursor, limit])).map((r) => r.learner_id);
  }

  /** Learners rated in a contest, or with an experience published, since a moment. */
  async recentOthers(since: Date): Promise<readonly string[]> {
    return (
      await this.tx.query<{ learner_id: string }>(
        `SELECT x.learner_id FROM (SELECT learner_id FROM prep_ratings WHERE org_id = $1 AND rated_at >= $2 UNION SELECT learner_id FROM prep_experiences WHERE org_id = $1 AND status = 'published' AND published_at >= $2) x
           JOIN learners l ON l.org_id = $1 AND l.id = x.learner_id AND l.erased_at IS NULL`,
        [this.orgId, since],
      )
    ).map((r) => r.learner_id);
  }

  /** Accounts deleted while an older server that does not know these tables was running. */
  async erasedWithRows(): Promise<readonly string[]> {
    return (await this.tx.query<{ id: string }>(`SELECT l.id FROM learners l WHERE l.org_id = $1 AND l.erased_at IS NOT NULL AND EXISTS (SELECT 1 FROM learn_streaks s WHERE s.org_id = $1 AND s.learner_id = l.id) LIMIT 500`, [this.orgId])).map(
      (r) => r.id,
    );
  }
}

export class LearnBadgesStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /** One transaction in the staff scope. Never open another inside it. */
  run<T>(orgId: OrgId, fn: (t: BadgesTx) => Promise<T>): Promise<T> {
    return this.#sql.transaction((tx) => fn(new BadgesTx(tx, orgId, this.#newId)), { "parikshaa.org_id": orgId, "parikshaa.actor": "staff", "parikshaa.attempt_id": "", "parikshaa.learner_id": "" });
  }

  /** The organisations with a practice site: the sweep's round. */
  async sites(): Promise<readonly OrgId[]> {
    return (await this.#sql.query<{ org_id: OrgId }>(`SELECT org_id FROM practice_sites ORDER BY org_id`)).map((r) => r.org_id);
  }
}

/** What these tables keep of a learner: deleted with the account and put in their download (learner-data.ts). */
export const LEARN_BADGES_DATA: LearnerDataPart = {
  key: "badges",
  erase: async (tx, orgId, learnerId) => {
    for (const table of ["learn_streak_days", "learn_streaks", "learn_badge_awards", "learn_milestones_reached", "learn_whats_new_seen"]) await tx.query(`DELETE FROM ${table} WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
    // What was still to be sent goes back to the shelf; the order stays as a record, without where it was going.
    const open = await tx.query<{ item_id: string }>(
      `UPDATE prep_store_orders SET status = 'cancelled', closed_at = now(), closed_by = 'account deleted' WHERE org_id = $1 AND learner_id = $2 AND status = 'placed' RETURNING item_id`,
      [orgId, learnerId],
    );
    for (const { item_id } of open) await tx.query(`UPDATE prep_store_items SET stock = stock + 1, version = version + 1 WHERE org_id = $1 AND id = $2 AND stock IS NOT NULL`, [orgId, item_id]);
    await tx.query(`UPDATE prep_store_orders SET address = '', note = '', courier = NULL, tracking = NULL WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
  },
  read: async (tx, orgId, learnerId) => {
    const t = new BadgesTx(tx, orgId, () => "");
    const streak = await t.streak(learnerId);
    const [days, badges, milestones, orders] = [await t.days(learnerId), await t.awards(learnerId), await t.reached(learnerId), await t.ordersOf(learnerId)];
    if (streak === null && days.length + badges.length + milestones.length + orders.length === 0) return null;
    const addresses = await tx.query<{ id: string; address: string }>(`SELECT id, address FROM prep_store_orders WHERE org_id = $1 AND learner_id = $2 AND address <> ''`, [orgId, learnerId]);
    return {
      streak: streak === null ? null : { current: streak.current, longest: streak.longest, lastKeptOn: streak.lastKeptOn },
      // Who on the staff did something is the staff's, not the learner's, data.
      days: days.map(({ day, kind, way, note }) => ({ day, kind, way, note })),
      badges: badges.map(({ badgeId, earnedAt, reason, revokedAt, revokeReason }) => ({ badge: badgeId, earnedAt, reason, takenBackAt: revokedAt, takenBackBecause: revokeReason })),
      milestones: milestones.map(({ milestoneId, reachedOn, coinsPaid, daysOffPaid }) => ({ milestone: milestoneId, reachedOn, coins: coinsPaid, daysOff: daysOffPaid })),
      orders: orders.map(({ id, title, source, state, note, courier, tracking, createdAt, closedAt }) => ({ title, source, state, note, courier, tracking, createdAt, closedAt, address: addresses.find((a) => a.id === id)?.address ?? "" })),
    };
  },
};
