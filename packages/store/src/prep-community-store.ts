import type { OrgId } from "@parikshaa/core";
import { practiceStaff, type PracticeScope } from "./practice-store.js";
import { tellDecision } from "./learn-notice-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * Companies, interview experiences, the coin store and contest ratings
 * (ROADMAP §16, migration 0021).
 *
 * Coins are spent in the staff scope, in one transaction with the order, the
 * stock and any Plus the item gives: a learner's row is locked while it runs,
 * so two redemptions at once cannot both spend the last coins.
 */

function scoped<T>(sql: SqlExecutor, scope: PracticeScope, fn: (tx: SqlExecutor) => Promise<T>): Promise<T> {
  return sql.transaction(fn, {
    "parikshaa.org_id": scope.orgId,
    "parikshaa.actor": scope.actor,
    "parikshaa.attempt_id": "",
    "parikshaa.learner_id": scope.actor === "learner" ? (scope.learnerId ?? "") : "",
  });
}

const iso = (value: string | Date) => new Date(value).toISOString();
const isUnique = (error: unknown) => (error as { code?: string }).code === "23505";

/**
 * What an item that gives itself gives, once its order is written: the days of Plus, or a coupon for this learner alone
 * (its code on the order's note). For a purchase with coins (`redeem`) and a claimed milestone (learn-badges-store.ts).
 */
export async function giveItem(tx: SqlExecutor, newId: () => string, orgId: OrgId, learnerId: string, orderId: string, item: StoreItem, at: Date): Promise<void> {
  if (item.kind === "plus") {
    const held = await tx.query<{ ends_at: string | Date | null }>(
      `SELECT max(ends_at) AS ends_at FROM prep_plus WHERE org_id = $1 AND learner_id = $2 AND ends_at > $3 AND pass = 'plus' AND revoked_at IS NULL`,
      [orgId, learnerId, at],
    );
    const from = held[0]?.ends_at === null || held[0]?.ends_at === undefined ? at : new Date(held[0].ends_at);
    await tx.query(`INSERT INTO prep_plus (org_id, id, learner_id, starts_at, ends_at, source, ref) VALUES ($1, $2, $3, $4, $5, 'coins', $6)`, [
      orgId,
      newId(),
      learnerId,
      from,
      new Date(from.getTime() + item.plusDays * 86_400_000),
      orderId,
    ]);
  }
  if (item.kind === "coupon") {
    // A coupon for this learner alone, used once, for 90 days; its code goes on the order.
    const code = `COIN-${[...crypto.getRandomValues(new Uint8Array(8))].map((b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("")}`;
    const until = new Date(at.getTime() + 90 * 86_400_000);
    await tx.query(
      `INSERT INTO prep_coupons (org_id, code, kind, value, product_id, max_uses, ends_at, affiliate, active, created_at, learner_id)
       VALUES ($1, $2, 'percent', $3, NULL, 1, $4, '', true, $5, $6)`,
      [orgId, code, item.couponPercent, until, at, learnerId],
    );
    await tx.query(`UPDATE prep_store_orders SET note = $3 WHERE org_id = $1 AND id = $2`, [
      orgId,
      orderId,
      `Your coupon: ${code}, ${item.couponPercent}% off a Plus plan, for you alone, once, until ${until.toISOString().slice(0, 10)}.`,
    ]);
  }
}

export class CommunitySlugTaken extends Error {
  constructor() {
    super("That company address is taken");
    this.name = "CommunitySlugTaken";
  }
}

export class UsernameTaken extends Error {
  constructor() {
    super("That username is taken");
    this.name = "UsernameTaken";
  }
}

/** A username changed not long ago: it may be changed again from `until`. */
export class UsernameTooSoon extends Error {
  constructor(readonly until: string) {
    super("The username was changed not long ago");
  }
}

/** Whose a username is, and what they go by now (another name, when they left the one asked for). */
export interface UsernameOwner {
  readonly orgId: OrgId;
  readonly learnerId: string;
  readonly username: string;
}

/** A learner's public profile: off until they turn it on. */
export interface Profile {
  readonly learnerId: string;
  readonly username: string;
  readonly public: boolean;
  readonly bio: string;
}

/** Flags at which a published experience is held for staff to look at. */
export const FLAGS_TO_HOLD = 3;

export type FlagReason = "fake" | "offensive" | "wrong_company" | "other";

/** A published experience with flags staff have not looked at. */
export interface FlaggedExperience {
  readonly experienceId: string;
  readonly status: Experience["status"];
  readonly flags: readonly { readonly reason: FlagReason; readonly note: string; readonly at: string }[];
}

/** A learner's placement story. */
export interface Story {
  readonly id: string;
  readonly learnerId: string;
  readonly company: string;
  readonly role: string;
  readonly story: string;
  readonly authorName: string;
  readonly status: "pending" | "published" | "rejected";
  readonly createdAt: string;
  readonly publishedAt: string | null;
}

/** Where a company hires, for the practice page's Global / India panel (migration 0100). */
export const COMPANY_REGIONS = ["global", "india"] as const;
export type CompanyRegion = (typeof COMPANY_REGIONS)[number];

export interface Company {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly about: string;
  readonly region: CompanyRegion;
}

/** A company as staff save it; without `region`, a new one is global and a changed one keeps its own. */
export type CompanyDraft = Omit<Company, "id" | "region"> & { readonly region?: CompanyRegion };

export interface CompanyReport {
  readonly id: string;
  readonly companyId: string;
  readonly problemId: string;
  readonly reportedOn: string;
  readonly source: "staff" | "experience";
  readonly experienceId: string | null;
}

export interface ExperienceRound {
  readonly kind: string;
  readonly asked: string;
  readonly problemSlugs: readonly string[];
}

export interface Experience {
  readonly id: string;
  readonly learnerId: string;
  readonly companyId: string;
  readonly role: string;
  readonly interviewed: string;
  readonly verdict: "offer" | "reject" | "waiting";
  readonly rounds: readonly ExperienceRound[];
  readonly tips: string;
  readonly authorName: string;
  /** held: out of sight after three flags, until staff keep or remove it. */
  readonly status: "pending" | "published" | "rejected" | "held";
  readonly createdAt: string;
  readonly publishedAt: string | null;
  readonly votes: number;
}
export type ExperienceDraft = Pick<Experience, "companyId" | "role" | "interviewed" | "verdict" | "rounds" | "tips" | "authorName">;

export interface StoreItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  /** 'plus' gives days of Plus at once, 'coupon' a coupon for Plus at once; staff fulfil the others. */
  readonly kind: "plus" | "digital" | "physical" | "coupon";
  readonly plusDays: number;
  /** A coupon item's share off a Plus plan, 1 to 90; 0 for other kinds. */
  readonly couponPercent: number;
  readonly priceCoins: number;
  readonly stock: number | null;
  /** How many one learner may have in all. */
  readonly perLearner: number;
  /** And in one calendar month (India's); null for no monthly limit. */
  readonly perMonth: number | null;
  readonly active: boolean;
  /** Its words in Hinglish (0101). */
  readonly translations: StoreItemTranslations;
  /** Goes up with every save. */
  readonly version: number;
}
/** Someone else saved the item since the version a change was made from. */
export class StoreItemChanged extends Error {}
export interface StoreItemTranslations {
  readonly "hi-Latn"?: { readonly title: string; readonly line: string } | undefined;
}
/** Without `translations`, the ones it has stay (a console page opened before they were there). */
export type StoreItemDraft = Omit<StoreItem, "id" | "translations" | "version"> & { readonly translations?: StoreItemTranslations | undefined };

export interface StoreOrder {
  readonly id: string;
  readonly learnerId: string;
  readonly itemId: string;
  readonly title: string;
  readonly priceCoins: number;
  readonly address: string;
  readonly status: "placed" | "fulfilled" | "cancelled";
  readonly note: string;
  readonly courier: string | null;
  readonly tracking: string | null;
  readonly createdAt: string;
  readonly closedAt: string | null;
}

export type RedeemRefusal = "no_item" | "price" | "sold_out" | "limit" | "month_limit" | "coins";

/** What `ratings` reads at most: past it, `rate` cannot say whether something was missed. */
export const RATINGS_MAX = 200_000;

export interface Rating {
  readonly contestId: string;
  /** A proctored contest's name (0111): `contestId` is then not one of the practice contests. `open`: anyone may know of it (open to all, and listed). */
  readonly proctored?: { readonly title: string; readonly slug: string; readonly open: boolean };
  readonly learnerId: string;
  readonly rank: number;
  readonly before: number;
  readonly after: number;
  readonly ratedAt: string;
}

interface ExperienceRow {
  id: string;
  learner_id: string;
  company_id: string;
  role: string;
  interviewed: string;
  verdict: Experience["verdict"];
  rounds: ExperienceRound[];
  tips: string;
  author_name: string;
  status: Experience["status"];
  created_at: string | Date;
  published_at: string | Date | null;
  votes: string | number;
}
/** Letters of write-ups one reader's list holds, at most: some hundreds of them. */
const EXPERIENCES_CHARS = 4_000_000;
const EXPERIENCE_COLUMNS = `e.id, e.learner_id, e.company_id, e.role, e.interviewed, e.verdict, e.rounds, e.tips, e.author_name, e.status, e.created_at, e.published_at,
  (SELECT count(*) FROM prep_experience_votes v WHERE v.org_id = e.org_id AND v.experience_id = e.id) AS votes`;
const toExperience = (r: ExperienceRow): Experience => ({
  id: r.id,
  learnerId: r.learner_id,
  companyId: r.company_id,
  role: r.role,
  interviewed: r.interviewed,
  verdict: r.verdict,
  rounds: r.rounds,
  tips: r.tips,
  authorName: r.author_name,
  status: r.status,
  createdAt: iso(r.created_at),
  publishedAt: r.published_at === null ? null : iso(r.published_at),
  votes: Number(r.votes),
});

export interface ItemRow {
  id: string;
  title: string;
  description: string;
  kind: StoreItem["kind"];
  plus_days: number;
  coupon_percent: number;
  price_coins: number;
  stock: number | null;
  per_learner: number;
  per_month: number | null;
  active: boolean;
  translations: unknown;
  version: number;
}
export const ITEM_COLUMNS = "id, title, description, kind, plus_days, coupon_percent, price_coins, stock, per_learner, per_month, active, translations, version";
export const toItem = (r: ItemRow): StoreItem => ({
  id: r.id,
  title: r.title,
  description: r.description,
  kind: r.kind,
  plusDays: Number(r.plus_days),
  couponPercent: Number(r.coupon_percent),
  priceCoins: Number(r.price_coins),
  stock: r.stock === null ? null : Number(r.stock),
  perLearner: Number(r.per_learner),
  perMonth: r.per_month === null ? null : Number(r.per_month),
  active: r.active,
  translations: (typeof r.translations === "string" ? JSON.parse(r.translations) : r.translations) as StoreItemTranslations,
  version: Number(r.version),
});

interface OrderRow {
  id: string;
  learner_id: string;
  item_id: string;
  title: string;
  price_coins: number;
  address: string;
  status: StoreOrder["status"];
  note: string;
  courier: string | null;
  tracking: string | null;
  created_at: string | Date;
  closed_at: string | Date | null;
}
const ORDER_COLUMNS = "id, learner_id, item_id, title, price_coins, address, status, note, courier, tracking, created_at, closed_at";
const toOrder = (r: OrderRow): StoreOrder => ({
  id: r.id,
  learnerId: r.learner_id,
  itemId: r.item_id,
  title: r.title,
  priceCoins: Number(r.price_coins),
  address: r.address,
  status: r.status,
  note: r.note,
  courier: r.courier,
  tracking: r.tracking,
  createdAt: iso(r.created_at),
  closedAt: r.closed_at === null ? null : iso(r.closed_at),
});

interface StoryRow {
  id: string;
  learner_id: string;
  company: string;
  role: string;
  story: string;
  author_name: string;
  status: Story["status"];
  created_at: string | Date;
  published_at: string | Date | null;
}
const STORY_COLUMNS = "id, learner_id, company, role, story, author_name, status, created_at, published_at";
const toStory = (r: StoryRow): Story => ({
  id: r.id,
  learnerId: r.learner_id,
  company: r.company,
  role: r.role,
  story: r.story,
  authorName: r.author_name,
  status: r.status,
  createdAt: iso(r.created_at),
  publishedAt: r.published_at === null ? null : iso(r.published_at),
});

/** `p` is open to others: its owner said so, has told no contest that they are under 18, and no moderator hid it (the same rules as Learn's profile, learn-space-store.ts). */
const PROFILE_OPEN = `(p.public AND NOT EXISTS (SELECT 1 FROM contest_registrations c WHERE c.org_id = p.org_id AND c.learner_id = p.learner_id AND NOT c.adult_declared)
  AND NOT EXISTS (SELECT 1 FROM learn_profiles h WHERE h.org_id = p.org_id AND h.learner_id = p.learner_id AND h.hidden_at IS NOT NULL))`;

interface OwnerRow {
  readonly org_id: string;
  readonly learner_id: string;
  readonly username: string;
}
const ownerIn = (rows: readonly OwnerRow[]): UsernameOwner | null => (rows[0] === undefined ? null : { orgId: rows[0].org_id as OrgId, learnerId: rows[0].learner_id, username: rows[0].username });

export class PrepCommunityStore {
  readonly #sql: SqlExecutor;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  // --- profiles ----------------------------------------------------------------------

  /** A learner's profile, by learner or by username; null when they have none. `public` is false for one who told a contest they are under 18. */
  async profile(orgId: OrgId, by: { readonly learnerId: string } | { readonly username: string }): Promise<Profile | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ learner_id: string; username: string; public: boolean; bio: string }>(
        `SELECT p.learner_id, p.username, ${PROFILE_OPEN} AS public, p.bio FROM prep_profiles p WHERE p.org_id = $1 AND p.${"learnerId" in by ? "learner_id" : "username"} = $2`,
        [orgId, "learnerId" in by ? by.learnerId : by.username],
      );
      const r = rows[0];
      return r === undefined ? null : { learnerId: r.learner_id, username: r.username, public: r.public, bio: r.bio };
    });
  }

  /** The learner told a contest, in its registration, that they are under 18. */
  async saidUnder18(orgId: OrgId, learnerId: string): Promise<boolean> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => (await tx.query(`SELECT 1 FROM contest_registrations WHERE org_id = $1 AND learner_id = $2 AND NOT adult_declared LIMIT 1`, [orgId, learnerId])).length > 0);
  }

  /** Which of these learners told a contest that they are under 18: their name is not shown to others. */
  async under18(orgId: OrgId, learnerIds: readonly string[]): Promise<ReadonlySet<string>> {
    if (learnerIds.length === 0) return new Set();
    return scoped(this.#sql, practiceStaff(orgId), async (tx) =>
      new Set((await tx.query<{ learner_id: string }>(`SELECT DISTINCT learner_id FROM contest_registrations WHERE org_id = $1 AND learner_id = ANY($2::text[]) AND NOT adult_declared`, [orgId, [...new Set(learnerIds)]])).map((r) => r.learner_id)),
    );
  }

  /** A moderator hid the learner's profile (0110). */
  async profileHidden(orgId: OrgId, learnerId: string): Promise<boolean> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => (await tx.query(`SELECT 1 FROM learn_profiles WHERE org_id = $1 AND learner_id = $2 AND hidden_at IS NOT NULL`, [orgId, learnerId])).length > 0);
  }

  /**
   * Make or change a learner's profile. The name is theirs alone on every site (0125): one that is or was somebody else's
   * is `UsernameTaken`. The first is no change; a changed one waits `changeMs` for the next (`UsernameTooSoon`), unless
   * the migration gave it to them.
   */
  async saveProfile(orgId: OrgId, profile: Profile, change: { readonly at: Date; readonly waitMs: number }): Promise<Profile> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const had = (await tx.query<{ username: string; changed_at: string | Date | null }>(`SELECT username, username_changed_at AS changed_at FROM prep_profiles WHERE org_id = $1 AND learner_id = $2 FOR UPDATE`, [orgId, profile.learnerId]))[0];
      if (had !== undefined && had.username !== profile.username && had.changed_at !== null) {
        const until = new Date(had.changed_at).getTime() + change.waitMs;
        if (until > change.at.getTime()) throw new UsernameTooSoon(new Date(until).toISOString());
      }
      try {
        await tx.query(
          `INSERT INTO prep_profiles AS p (org_id, learner_id, username, public, bio) VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (org_id, learner_id) DO UPDATE SET username = $3, public = $4, bio = $5, updated_at = now(),
             username_changed_at = CASE WHEN p.username = $3 THEN p.username_changed_at ELSE $6 END`,
          [orgId, profile.learnerId, profile.username, profile.public, profile.bio, change.at],
        );
      } catch (error) {
        if (isUnique(error)) throw new UsernameTaken();
        throw error;
      }
      return profile;
    });
  }

  /** Whose a username is or was, on any site; null when it is nobody's, or its account is deleted. Whether their profile is open is for the caller to ask. */
  async usernameOwner(username: string): Promise<UsernameOwner | null> {
    return ownerIn(await this.#sql.query<OwnerRow>(`SELECT org_id, learner_id, username FROM prep_username_owner($1)`, [username]));
  }

  /** The same at one site's older address, where a name may be one its learner had before it became somebody else's (0125). */
  async usernameHere(orgId: OrgId, username: string): Promise<UsernameOwner | null> {
    return ownerIn(await this.#sql.query<OwnerRow>(`SELECT org_id, learner_id, username FROM prep_username_here($1, $2)`, [orgId, username]));
  }

  /** What there is to say about a learner's name: when it may change next (null: now), and the one the migration took from them, until they choose. */
  async usernameState(orgId: OrgId, learnerId: string, waitMs: number, at: Date): Promise<{ readonly changesFrom: string | null; readonly was: string | null }> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const r = (await tx.query<{ changed_at: string | Date | null; site_username: string | null }>(`SELECT username_changed_at AS changed_at, site_username FROM prep_profiles WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]))[0];
      if (r === undefined) return { changesFrom: null, was: null };
      if (r.changed_at === null) return { changesFrom: null, was: r.site_username };
      const from = new Date(r.changed_at).getTime() + waitMs;
      return { changesFrom: from > at.getTime() ? new Date(from).toISOString() : null, was: null };
    });
  }

  /** The sections of their profile a learner keeps back, as Learn's own page has them (learn_profiles); none for one who never saw it. */
  async keptBack(orgId: OrgId, learnerId: string): Promise<readonly string[]> {
    const [r] = await scoped(this.#sql, practiceStaff(orgId), (tx) => tx.query<{ kept: unknown }>(`SELECT body->'keptBack' AS kept FROM learn_profiles WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]));
    return Array.isArray(r?.kept) ? r.kept.filter((id): id is string => typeof id === "string") : [];
  }

  /** The usernames of these learners, those with a public profile: to link a name to its profile. */
  async publicUsernames(orgId: OrgId, learnerIds: readonly string[]): Promise<ReadonlyMap<string, string>> {
    if (learnerIds.length === 0) return new Map();
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ learner_id: string; username: string }>(
        `SELECT p.learner_id, p.username FROM prep_profiles p WHERE p.org_id = $1 AND ${PROFILE_OPEN} AND p.learner_id = ANY($2::text[])`,
        [orgId, [...learnerIds]],
      );
      return new Map(rows.map((r) => [r.learner_id, r.username]));
    });
  }

  // --- companies ---------------------------------------------------------------------

  async companies(scope: PracticeScope): Promise<readonly Company[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (await tx.query<Company>(`SELECT id, slug, name, about, region FROM prep_companies WHERE org_id = $1 ORDER BY name`, [scope.orgId])).map((r) => ({ ...r })),
    );
  }

  async saveCompany(orgId: OrgId, id: string | null, draft: CompanyDraft): Promise<Company | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      try {
        const rows =
          id === null
            ? await tx.query<Company>(
                `INSERT INTO prep_companies (org_id, id, slug, name, about, region) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, slug, name, about, region`,
                [orgId, this.#newId(), draft.slug, draft.name, draft.about, draft.region ?? "global"],
              )
            : await tx.query<Company>(
                `UPDATE prep_companies SET slug = $3, name = $4, about = $5, region = coalesce($6, region) WHERE org_id = $1 AND id = $2 RETURNING id, slug, name, about, region`,
                [orgId, id, draft.slug, draft.name, draft.about, draft.region ?? null],
              );
        return rows[0] ?? null;
      } catch (error) {
        if (isUnique(error)) throw new CommunitySlugTaken();
        throw error;
      }
    });
  }

  /** The companies a learner is aiming for: their ids. */
  async targets(scope: PracticeScope & { readonly actor: "learner" }): Promise<readonly string[]> {
    if (scope.learnerId === null) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (await tx.query<{ company_id: string }>(`SELECT company_id FROM prep_targets WHERE org_id = $1 AND learner_id = $2 ORDER BY created_at`, [scope.orgId, scope.learnerId])).map(
        (r) => r.company_id,
      ),
    );
  }

  async setTarget(scope: PracticeScope & { readonly actor: "learner"; readonly learnerId: string }, companyId: string, on: boolean): Promise<void> {
    await scoped(this.#sql, scope, (tx) =>
      on
        ? tx.query(`INSERT INTO prep_targets (org_id, learner_id, company_id) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`, [scope.orgId, scope.learnerId, companyId])
        : tx.query(`DELETE FROM prep_targets WHERE org_id = $1 AND learner_id = $2 AND company_id = $3`, [scope.orgId, scope.learnerId, companyId]),
    );
  }

  async reports(scope: PracticeScope, companyId?: string): Promise<readonly CompanyReport[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ id: string; company_id: string; problem_id: string; reported_on: string; source: CompanyReport["source"]; experience_id: string | null }>(
          `SELECT id, company_id, problem_id, to_char(reported_on, 'YYYY-MM-DD') AS reported_on, source, experience_id
             FROM prep_company_reports WHERE org_id = $1 AND ($2::text IS NULL OR company_id = $2) ORDER BY reported_on DESC LIMIT 20000`,
          [scope.orgId, companyId ?? null],
        )
      ).map((r) => ({ id: r.id, companyId: r.company_id, problemId: r.problem_id, reportedOn: r.reported_on, source: r.source, experienceId: r.experience_id })),
    );
  }

  /** For each company that has either: its published problems reported since `since`, and its published write-ups. */
  async companyCounts(orgId: OrgId, since: string): Promise<ReadonlyMap<string, { readonly problems: number; readonly experiences: number }>> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string; problems: string; experiences: string }>(
        `SELECT c.id, (SELECT count(DISTINCT r.problem_id) FROM prep_company_reports r JOIN practice_problems p ON p.org_id = r.org_id AND p.id = r.problem_id AND p.published
                        WHERE r.org_id = c.org_id AND r.company_id = c.id AND r.reported_on >= $2::date) AS problems,
                (SELECT count(*) FROM prep_experiences e WHERE e.org_id = c.org_id AND e.company_id = c.id AND e.status = 'published') AS experiences
           FROM prep_companies c WHERE c.org_id = $1`,
        [orgId, since],
      );
      return new Map(rows.map((r) => [r.id, { problems: Number(r.problems), experiences: Number(r.experiences) }]));
    });
  }

  async addReport(orgId: OrgId, report: Omit<CompanyReport, "id">): Promise<string> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const id = this.#newId();
      await tx.query(
        `INSERT INTO prep_company_reports (org_id, id, company_id, problem_id, reported_on, source, experience_id) VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [orgId, id, report.companyId, report.problemId, report.reportedOn, report.source, report.experienceId],
      );
      return id;
    });
  }

  async deleteReport(orgId: OrgId, id: string): Promise<boolean> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => (await tx.query(`DELETE FROM prep_company_reports WHERE org_id = $1 AND id = $2 RETURNING id`, [orgId, id])).length > 0);
  }

  // --- experiences -----------------------------------------------------------------------

  /**
   * Published ones for everyone; a learner also sees their own, whatever their state; staff see all. Newest first, a
   * thousand at most, and for anyone but staff no more than `EXPERIENCES_CHARS` of their words.
   */
  async experiences(scope: PracticeScope, filter: { companyId?: string; status?: Experience["status"]; ids?: readonly string[]; learnerId?: string } = {}): Promise<readonly Experience[]> {
    const newest = `ORDER BY coalesce(e.published_at, e.created_at) DESC, e.id`;
    const found = await scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<ExperienceRow>(
          `SELECT ${EXPERIENCE_COLUMNS} FROM prep_experiences e
             JOIN (SELECT e.id, sum(length(e.rounds::text) + length(e.tips)) OVER (${newest} ROWS UNBOUNDED PRECEDING) AS so_far
                     FROM (SELECT * FROM prep_experiences e
                            WHERE e.org_id = $1 AND ($2::text IS NULL OR e.company_id = $2) AND ($3::text IS NULL OR e.status = $3) AND ($4::text[] IS NULL OR e.id = ANY($4)) AND ($5::text IS NULL OR e.learner_id = $5)
                            ${newest} LIMIT 1000) e) w ON w.id = e.id
            WHERE e.org_id = $1${scope.actor === "staff" ? "" : ` AND w.so_far <= ${EXPERIENCES_CHARS}`}
            ${newest}`,
          [scope.orgId, filter.companyId ?? null, filter.status ?? null, filter.ids === undefined ? null : [...filter.ids], filter.learnerId ?? null],
        )
      ).map(toExperience),
    );
    if (scope.actor === "staff" || found.length === 0) return found;
    // A learner sees only their own votes, so the counts are read in the staff scope: counts, never who.
    const counts = await scoped(this.#sql, practiceStaff(scope.orgId), (tx) =>
      tx.query<{ experience_id: string; n: string }>(
        `SELECT experience_id, count(*) AS n FROM prep_experience_votes WHERE org_id = $1 AND experience_id = ANY($2) GROUP BY experience_id`,
        [scope.orgId, found.map((e) => e.id)],
      ),
    );
    const byId = new Map(counts.map((c) => [c.experience_id, Number(c.n)]));
    return found.map((e) => ({ ...e, votes: byId.get(e.id) ?? 0 }));
  }

  /** Null when `most` of the learner's wait for staff already; sent together, they are counted one after another. */
  async addExperience(scope: PracticeScope & { actor: "learner" }, draft: ExperienceDraft, most: number): Promise<Experience | null> {
    if (scope.learnerId === null) throw new Error("Only a signed-in learner writes an experience");
    return scoped(this.#sql, scope, async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`prep-write:${scope.learnerId}`]);
      const [waiting] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM prep_experiences WHERE org_id = $1 AND learner_id = $2 AND status = 'pending'`, [scope.orgId, scope.learnerId]);
      if (Number(waiting!.n) >= most) return null;
      const id = this.#newId();
      await tx.query(
        `INSERT INTO prep_experiences (org_id, id, learner_id, company_id, role, interviewed, verdict, rounds, tips, author_name)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [scope.orgId, id, scope.learnerId, draft.companyId, draft.role, draft.interviewed, draft.verdict, JSON.stringify(draft.rounds), draft.tips, draft.authorName],
      );
      const rows = await tx.query<ExperienceRow>(`SELECT ${EXPERIENCE_COLUMNS} FROM prep_experiences e WHERE e.org_id = $1 AND e.id = $2`, [scope.orgId, id]);
      return toExperience(rows[0]!);
    });
  }

  // --- flags ---------------------------------------------------------------------------

  /**
   * A learner flags a published experience, once. At `FLAGS_TO_HOLD` open
   * flags it is held. False when they flagged it already, or it is not published.
   */
  async flagExperience(orgId: OrgId, experienceId: string, learnerId: string, flag: { reason: FlagReason; note: string }, at: Date): Promise<{ readonly added: boolean; readonly held: boolean }> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const found = await tx.query<{ status: string; learner_id: string }>(`SELECT status, learner_id FROM prep_experiences WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, experienceId]);
      if (found[0] === undefined || found[0].status !== "published" || found[0].learner_id === learnerId) return { added: false, held: false };
      const added = await tx.query(
        `INSERT INTO prep_experience_flags (org_id, experience_id, learner_id, reason, note, created_at) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT DO NOTHING RETURNING learner_id`,
        [orgId, experienceId, learnerId, flag.reason, flag.note, at],
      );
      if (added.length === 0) return { added: false, held: false };
      const open = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM prep_experience_flags WHERE org_id = $1 AND experience_id = $2 AND resolved_at IS NULL`, [orgId, experienceId]);
      if (Number(open[0]!.n) < FLAGS_TO_HOLD) return { added: true, held: false };
      await tx.query(`UPDATE prep_experiences SET status = 'held' WHERE org_id = $1 AND id = $2 AND status = 'published'`, [orgId, experienceId]);
      return { added: true, held: true };
    });
  }

  /** The experiences this learner has flagged. */
  async myFlags(scope: PracticeScope): Promise<ReadonlySet<string>> {
    if (scope.actor !== "learner" || scope.learnerId === null) return new Set();
    return scoped(this.#sql, scope, async (tx) =>
      new Set((await tx.query<{ experience_id: string }>(`SELECT experience_id FROM prep_experience_flags WHERE org_id = $1 AND learner_id = $2`, [scope.orgId, scope.learnerId])).map((r) => r.experience_id)),
    );
  }

  /** Experiences with flags staff have not decided, most flagged first. */
  async flagQueue(orgId: OrgId): Promise<readonly FlaggedExperience[]> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ experience_id: string; status: Experience["status"]; reason: FlagReason; note: string; created_at: string | Date }>(
        `SELECT f.experience_id, e.status, f.reason, f.note, f.created_at FROM prep_experience_flags f
           JOIN prep_experiences e ON e.org_id = f.org_id AND e.id = f.experience_id
          WHERE f.org_id = $1 AND f.resolved_at IS NULL ORDER BY f.created_at`,
        [orgId],
      );
      const by = new Map<string, { status: Experience["status"]; flags: { reason: FlagReason; note: string; at: string }[] }>();
      for (const r of rows) {
        const entry = by.get(r.experience_id) ?? { status: r.status, flags: [] };
        entry.flags.push({ reason: r.reason, note: r.note, at: iso(r.created_at) });
        by.set(r.experience_id, entry);
      }
      return [...by.entries()].map(([experienceId, e]) => ({ experienceId, ...e })).sort((a, b) => b.flags.length - a.flags.length);
    });
  }

  /** Staff decide a flagged experience: keep it (published again) or remove it. False when it has no open flags. */
  async resolveFlags(orgId: OrgId, experienceId: string, keep: boolean, by: string, at: Date): Promise<boolean> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const closed = await tx.query(`UPDATE prep_experience_flags SET resolved_at = $3 WHERE org_id = $1 AND experience_id = $2 AND resolved_at IS NULL RETURNING learner_id`, [orgId, experienceId, at]);
      if (closed.length === 0) return false;
      const [was] = await tx.query<{ learner_id: string | null; status: Experience["status"] }>(`SELECT learner_id, status FROM prep_experiences WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, experienceId]);
      await tx.query(
        keep
          ? `UPDATE prep_experiences SET status = 'published', reviewed_by = $3 WHERE org_id = $1 AND id = $2 AND status = 'held'`
          : `UPDATE prep_experiences SET status = 'rejected', reviewed_by = $3 WHERE org_id = $1 AND id = $2 AND status IN ('published', 'held')`,
        [orgId, experienceId, by],
      );
      if (was !== undefined && (keep ? was.status === "held" : was.status !== "rejected")) await tellDecision(tx, orgId, was.learner_id, "experience", experienceId, keep ? "shown" : "removed", at);
      return true;
    });
  }

  // --- success stories -----------------------------------------------------------------

  /** Null when `most` of the learner's wait for staff already, as `addExperience`. */
  async addStory(orgId: OrgId, learnerId: string, draft: Pick<Story, "company" | "role" | "story" | "authorName">, most: number): Promise<Story | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`prep-write:${learnerId}`]);
      const [waiting] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM prep_stories WHERE org_id = $1 AND learner_id = $2 AND status = 'pending'`, [orgId, learnerId]);
      if (Number(waiting!.n) >= most) return null;
      const rows = await tx.query<StoryRow>(
        `INSERT INTO prep_stories (org_id, id, learner_id, company, role, story, author_name) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING ${STORY_COLUMNS}`,
        [orgId, this.#newId(), learnerId, draft.company, draft.role, draft.story, draft.authorName],
      );
      return toStory(rows[0]!);
    });
  }

  /** Stories: a learner sees the published ones and their own; staff, all, or those in one state. */
  async stories(scope: PracticeScope, status?: Story["status"]): Promise<readonly Story[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<StoryRow>(
          `SELECT ${STORY_COLUMNS} FROM prep_stories WHERE org_id = $1 AND ($2::text IS NULL OR status = $2) ORDER BY COALESCE(published_at, created_at) DESC LIMIT 500`,
          [scope.orgId, status ?? null],
        )
      ).map(toStory),
    );
  }

  /** Publish or reject a pending story; null when there is none. */
  async decideStory(orgId: OrgId, id: string, status: "published" | "rejected", by: string, at: Date): Promise<Story | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<StoryRow>(
        `UPDATE prep_stories SET status = $3, reviewed_by = $4, published_at = CASE WHEN $3 = 'published' THEN $5::timestamptz END
          WHERE org_id = $1 AND id = $2 AND status = 'pending' RETURNING ${STORY_COLUMNS}`,
        [orgId, id, status, by, at],
      );
      if (rows[0] === undefined) return null;
      const story = toStory(rows[0]);
      await tellDecision(tx, orgId, story.learnerId, "story", id, status, at);
      return story;
    });
  }

  // --- company logos ---------------------------------------------------------------------

  async setLogo(orgId: OrgId, companyId: string, logo: { mime: "image/png" | "image/jpeg" | "image/webp"; bytes: Uint8Array } | null, at: Date): Promise<void> {
    await scoped(this.#sql, practiceStaff(orgId), (tx) =>
      logo === null
        ? tx.query(`DELETE FROM prep_company_logos WHERE org_id = $1 AND company_id = $2`, [orgId, companyId])
        : tx.query(
            `INSERT INTO prep_company_logos (org_id, company_id, mime, bytes, updated_at) VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (org_id, company_id) DO UPDATE SET mime = $3, bytes = $4, updated_at = $5`,
            [orgId, companyId, logo.mime, Buffer.from(logo.bytes), at],
          ),
    );
  }

  async logo(scope: PracticeScope, companyId: string): Promise<{ readonly mime: string; readonly bytes: Uint8Array; readonly updatedAt: string } | null> {
    return scoped(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ mime: string; bytes: Uint8Array; updated_at: string | Date }>(`SELECT mime, bytes, updated_at FROM prep_company_logos WHERE org_id = $1 AND company_id = $2`, [scope.orgId, companyId]);
      return rows[0] === undefined ? null : { mime: rows[0].mime, bytes: rows[0].bytes, updatedAt: iso(rows[0].updated_at) };
    });
  }

  /** When each company's logo was last changed: its version, for the address. */
  async logoVersions(scope: PracticeScope): Promise<ReadonlyMap<string, string>> {
    return scoped(this.#sql, scope, async (tx) =>
      new Map((await tx.query<{ company_id: string; updated_at: string | Date }>(`SELECT company_id, updated_at FROM prep_company_logos WHERE org_id = $1`, [scope.orgId])).map((r) => [r.company_id, iso(r.updated_at)])),
    );
  }

  /** Publish or reject a pending experience. Null when there is no such one, or it was decided already. */
  async decideExperience(orgId: OrgId, id: string, status: "published" | "rejected", by: string, at: Date): Promise<Experience | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ id: string }>(
        `UPDATE prep_experiences SET status = $3, reviewed_by = $4, published_at = CASE WHEN $3 = 'published' THEN $5::timestamptz END
          WHERE org_id = $1 AND id = $2 AND status = 'pending' RETURNING id`,
        [orgId, id, status, by, at],
      );
      if (rows.length === 0) return null;
      const found = await tx.query<ExperienceRow>(`SELECT ${EXPERIENCE_COLUMNS} FROM prep_experiences e WHERE e.org_id = $1 AND e.id = $2`, [orgId, id]);
      const experience = toExperience(found[0]!);
      await tellDecision(tx, orgId, experience.learnerId, "experience", id, status, at);
      return experience;
    });
  }

  async vote(scope: PracticeScope, experienceId: string, on: boolean): Promise<void> {
    if (scope.actor !== "learner" || scope.learnerId === null) throw new Error("Only a signed-in learner votes");
    await scoped(this.#sql, scope, (tx) =>
      on
        ? tx.query(`INSERT INTO prep_experience_votes (org_id, experience_id, learner_id) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`, [scope.orgId, experienceId, scope.learnerId])
        : tx.query(`DELETE FROM prep_experience_votes WHERE org_id = $1 AND experience_id = $2 AND learner_id = $3`, [scope.orgId, experienceId, scope.learnerId]),
    );
  }

  async myVotes(scope: PracticeScope): Promise<ReadonlySet<string>> {
    if (scope.actor !== "learner" || scope.learnerId === null) return new Set();
    return scoped(this.#sql, scope, async (tx) =>
      new Set((await tx.query<{ experience_id: string }>(`SELECT experience_id FROM prep_experience_votes WHERE org_id = $1 AND learner_id = $2`, [scope.orgId, scope.learnerId])).map((r) => r.experience_id)),
    );
  }

  // --- the store ---------------------------------------------------------------------------

  async items(scope: PracticeScope): Promise<readonly StoreItem[]> {
    return scoped(this.#sql, scope, async (tx) => (await tx.query<ItemRow>(`SELECT ${ITEM_COLUMNS} FROM prep_store_items WHERE org_id = $1 AND price_coins > 0 ORDER BY position, price_coins, id`, [scope.orgId])).map(toItem));
  }

  /** `version`: the one the change was made from; another since, and it throws `StoreItemChanged`. A new item goes after the ones staff put in order. */
  async saveItem(orgId: OrgId, id: string | null, draft: StoreItemDraft, version: number | null = null): Promise<StoreItem | null> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      if (id !== null && version !== null) {
        const [was] = await tx.query<{ version: number }>(`SELECT version FROM prep_store_items WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, id]);
        if (was !== undefined && Number(was.version) !== version) throw new StoreItemChanged("The item was saved since");
      }
      const params = [
        orgId,
        id ?? this.#newId(),
        draft.title,
        draft.description,
        draft.kind,
        draft.plusDays,
        draft.priceCoins,
        draft.stock,
        draft.perLearner,
        draft.active,
        draft.couponPercent,
        draft.perMonth,
        draft.translations === undefined ? null : JSON.stringify(draft.translations),
      ];
      const rows =
        id === null
          ? await tx.query<ItemRow>(
              `INSERT INTO prep_store_items (org_id, id, title, description, kind, plus_days, price_coins, stock, per_learner, active, coupon_percent, per_month, translations, position)
               VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, coalesce($13::jsonb, '{}'), (SELECT coalesce(max(position), 0) FROM prep_store_items WHERE org_id = $1)) RETURNING ${ITEM_COLUMNS}`,
              params,
            )
          : await tx.query<ItemRow>(
              `UPDATE prep_store_items SET title = $3, description = $4, kind = $5, plus_days = $6, price_coins = $7, stock = $8, per_learner = $9, active = $10,
                      coupon_percent = $11, per_month = $12, translations = coalesce($13::jsonb, translations), version = version + 1
                WHERE org_id = $1 AND id = $2 RETURNING ${ITEM_COLUMNS}`,
              params,
            );
      return rows[0] === undefined ? null : toItem(rows[0]);
    });
  }

  /** Staff's order of what coins buy. False when the list is not the items there are now. */
  async orderItems(orgId: OrgId, ids: readonly string[]): Promise<boolean> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const have = await tx.query<{ id: string }>(`SELECT id FROM prep_store_items WHERE org_id = $1 AND price_coins > 0 FOR UPDATE`, [orgId]);
      if (new Set(ids).size !== ids.length || have.length !== ids.length || have.some((r) => !ids.includes(r.id))) return false;
      await tx.query(`UPDATE prep_store_items i SET position = o.at FROM unnest($2::text[]) WITH ORDINALITY AS o (id, at) WHERE i.org_id = $1 AND i.id = o.id`, [orgId, [...ids]]);
      return true;
    });
  }

  /**
   * Spend coins on an item, all at once or not at all: the coins, the order,
   * the stock, and — for Plus — the days of Plus. `key`: the purchase's own name, so one sent twice buys once.
   * `price`: what the learner was shown, held to the price under the item's lock.
   */
  async redeem(orgId: OrgId, learnerId: string, itemId: string, address: string, at: Date, { key = null, price = null }: { readonly key?: string | null; readonly price?: number | null } = {}): Promise<StoreOrder | RedeemRefusal> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      // An account deleted while this waited for its lock buys nothing: its address would stay behind.
      if ((await tx.query(`SELECT id FROM learners WHERE org_id = $1 AND id = $2 AND erased_at IS NULL FOR UPDATE`, [orgId, learnerId])).length === 0) return "no_item";
      if (key !== null) {
        const [had] = await tx.query<OrderRow>(`SELECT ${ORDER_COLUMNS} FROM prep_store_orders WHERE org_id = $1 AND learner_id = $2 AND request_key = $3`, [orgId, learnerId, key]);
        if (had !== undefined) return toOrder(had);
      }
      const items = await tx.query<ItemRow>(`SELECT ${ITEM_COLUMNS} FROM prep_store_items WHERE org_id = $1 AND id = $2 FOR UPDATE`, [orgId, itemId]);
      const item = items[0] === undefined ? undefined : toItem(items[0]);
      if (item === undefined || !item.active) return "no_item";
      if (price !== null && price !== item.priceCoins) return "price";
      if (item.stock !== null && item.stock <= 0) return "sold_out";
      const taken = await tx.query<{ n: string }>(
        `SELECT count(*) AS n FROM prep_store_orders WHERE org_id = $1 AND learner_id = $2 AND item_id = $3 AND source = 'coins' AND status <> 'cancelled'`,
        [orgId, learnerId, itemId],
      );
      if (Number(taken[0]!.n) >= item.perLearner) return "limit";
      if (item.perMonth !== null) {
        // The calendar month in India.
        const month = await tx.query<{ n: string }>(
          `SELECT count(*) AS n FROM prep_store_orders WHERE org_id = $1 AND learner_id = $2 AND item_id = $3 AND source = 'coins' AND status <> 'cancelled'
              AND date_trunc('month', created_at AT TIME ZONE 'Asia/Kolkata') = date_trunc('month', $4::timestamptz AT TIME ZONE 'Asia/Kolkata')`,
          [orgId, learnerId, itemId, at],
        );
        if (Number(month[0]!.n) >= item.perMonth) return "month_limit";
      }
      const balance = await tx.query<{ total: string | null }>(`SELECT sum(amount) AS total FROM prep_coins WHERE org_id = $1 AND learner_id = $2`, [orgId, learnerId]);
      if (Number(balance[0]?.total ?? 0) < item.priceCoins) return "coins";

      const orderId = this.#newId();
      const rows = await tx.query<OrderRow>(
        `INSERT INTO prep_store_orders (org_id, id, learner_id, item_id, title, price_coins, address, status, created_at, closed_at, request_key)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING ${ORDER_COLUMNS}`,
        [orgId, orderId, learnerId, item.id, item.title, item.priceCoins, address, item.kind === "plus" || item.kind === "coupon" ? "fulfilled" : "placed", at, item.kind === "plus" || item.kind === "coupon" ? at : null, key],
      );
      await tx.query(`INSERT INTO prep_coins (org_id, id, learner_id, rule, amount, key, created_at) VALUES ($1, $2, $3, 'store', $4, $5, $6)`, [
        orgId,
        this.#newId(),
        learnerId,
        -item.priceCoins,
        `store:${orderId}`,
        at,
      ]);
      if (item.stock !== null) await tx.query(`UPDATE prep_store_items SET stock = stock - 1, version = version + 1 WHERE org_id = $1 AND id = $2`, [orgId, item.id]);
      if (item.kind !== "plus" && item.kind !== "coupon") return toOrder(rows[0]!);
      await giveItem(tx, this.#newId, orgId, learnerId, orderId, item, at);
      return toOrder((await tx.query<OrderRow>(`SELECT ${ORDER_COLUMNS} FROM prep_store_orders WHERE org_id = $1 AND id = $2`, [orgId, orderId]))[0]!);
    });
  }

  async storeOrders(scope: PracticeScope): Promise<readonly StoreOrder[]> {
    if (scope.actor === "learner" && scope.learnerId === null) return [];
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<OrderRow>(
          `SELECT ${ORDER_COLUMNS} FROM prep_store_orders WHERE org_id = $1 AND source = 'coins' AND ($2::text IS NULL OR learner_id = $2) ORDER BY created_at DESC LIMIT 2000`,
          [scope.orgId, scope.actor === "learner" ? scope.learnerId : null],
        )
      ).map(toOrder),
    );
  }

  // --- ratings ---------------------------------------------------------------------------------

  async ratings(scope: PracticeScope, filter: { contestId?: string; learnerId?: string } = {}): Promise<readonly Rating[]> {
    return scoped(this.#sql, scope, async (tx) =>
      (
        await tx.query<{ contest_id: string; learner_id: string; rank: number; before: number; after: number; rated_at: string | Date; title: string | null; slug: string | null; open: boolean | null }>(
          `SELECT r.contest_id, r.learner_id, r.rank, r.before, r.after, r.rated_at, e.title, e.slug, (coalesce(e.eligibility->>'kind', 'open') = 'open' AND e.visibility = 'listed') AS open
             FROM prep_ratings r LEFT JOIN exam_contests e ON e.org_id = r.org_id AND e.id = r.proctored_contest_id
            WHERE r.org_id = $1 AND ($2::text IS NULL OR r.contest_id = $2) AND ($3::text IS NULL OR r.learner_id = $3) ORDER BY r.rated_at, r.rank LIMIT ${RATINGS_MAX}`,
          [scope.orgId, filter.contestId ?? null, filter.learnerId ?? null],
        )
      ).map((r) => ({ contestId: r.contest_id, learnerId: r.learner_id, rank: Number(r.rank), before: Number(r.before), after: Number(r.after), ratedAt: iso(r.rated_at), ...(r.title === null || r.slug === null ? {} : { proctored: { title: r.title, slug: r.slug, open: r.open === true } }) })),
    );
  }

  /** How many were rated in each of these contests; one not rated yet is left out. */
  async ratedIn(orgId: OrgId, contestIds: readonly string[]): Promise<ReadonlyMap<string, number>> {
    if (contestIds.length === 0) return new Map();
    return scoped(this.#sql, practiceStaff(orgId), async (tx) =>
      new Map((await tx.query<{ contest_id: string; n: string }>(`SELECT contest_id, count(*) AS n FROM prep_ratings WHERE org_id = $1 AND contest_id = ANY($2::text[]) GROUP BY contest_id`, [orgId, [...new Set(contestIds)]])).map((r) => [r.contest_id, Number(r.n)])),
    );
  }

  /** The rating each of these learners stands at now, for those who have one. */
  async latestRatings(orgId: OrgId, learnerIds: readonly string[]): Promise<ReadonlyMap<string, number>> {
    if (learnerIds.length === 0) return new Map();
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      const rows = await tx.query<{ learner_id: string; after: number }>(
        `SELECT DISTINCT ON (learner_id) learner_id, after FROM prep_ratings
          WHERE org_id = $1 AND learner_id = ANY($2::text[]) ORDER BY learner_id, rated_at DESC, contest_id`,
        [orgId, [...learnerIds]],
      );
      return new Map(rows.map((r) => [r.learner_id, Number(r.after)]));
    });
  }

  /**
   * Record a contest's rating changes, once: a second call finds it rated and changes nothing. `seen` is how many
   * rating rows the changes were worked out from: a proctored contest rated since (0111; learn-contests-store.ts
   * `rate`) moved the ratings they start from, so nothing is written and the caller works them out again. `at` is the
   * contest's end, or just after the latest rating's when that is later: the history's order is the order ratings rest on.
   */
  async rate(orgId: OrgId, contestId: string, changes: readonly Omit<Rating, "contestId" | "ratedAt">[], at: Date, seen?: number): Promise<boolean> {
    return scoped(this.#sql, practiceStaff(orgId), async (tx) => {
      // Contests are rated one at a time, in order, so each starts from the ratings before it.
      await tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`prep-rating:${orgId}`]);
      if (seen !== undefined) {
        const [now] = await tx.query<{ n: string }>(`SELECT count(*) AS n FROM prep_ratings WHERE org_id = $1`, [orgId]);
        if (Number(now!.n) !== seen) return false;
      }
      const done = await tx.query(`SELECT 1 FROM prep_ratings WHERE org_id = $1 AND contest_id = $2 LIMIT 1`, [orgId, contestId]);
      if (done.length > 0) return false;
      const [last] = await tx.query<{ at: string | Date | null }>(`SELECT max(rated_at) AS at FROM prep_ratings WHERE org_id = $1`, [orgId]);
      const when = new Date(Math.max(at.getTime(), last?.at == null ? 0 : new Date(last.at).getTime() + 1));
      for (const c of changes) {
        await tx.query(`INSERT INTO prep_ratings (org_id, contest_id, learner_id, rank, before, after, rated_at) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [
          orgId,
          contestId,
          c.learnerId,
          c.rank,
          c.before,
          c.after,
          when,
        ]);
      }
      return true;
    });
  }
}
