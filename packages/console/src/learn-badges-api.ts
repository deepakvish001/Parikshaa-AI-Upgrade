import type { Badge, BadgeCategory, BadgeDraft, EngageRules, Milestone, MilestoneDraft, OrderState, StreakDayKind, StreakWay, WhatsNewDraft } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient } from "./api.ts";

/**
 * Streak, badges and rewards: the staff calls (lane A; docs/learn/launch/tp-all/SEAM.md). Through the console's own client (`ConsoleClient.request`: its session, its
 * errors), in a module of its own so that only the lazy pages that use it load it. Each is a route of docs/openapi.json.
 */
export interface StaffBadge extends Badge {
  readonly holders: number;
}
export interface BadgesView {
  readonly badges: readonly StaffBadge[];
  readonly rules: EngageRules;
  readonly rulesVersion: number;
}
export interface FoundLearner {
  readonly id: string;
  readonly name: string;
  readonly email: string;
}
export interface LearnerEngagement {
  readonly learner: FoundLearner & { readonly joinedAt: string };
  readonly streak: { readonly current: number; readonly longest: number };
  readonly today: string;
  readonly days: readonly { readonly day: string; readonly kind: StreakDayKind | "none"; readonly way: StreakWay | null; readonly note: string | null; readonly setBy: string | null }[];
  readonly badges: readonly { readonly badgeId: string; readonly title: string; readonly earnedAt: string; readonly source: "rule" | "history" | "milestone" | "staff"; readonly givenBy: string | null; readonly reason: string | null; readonly revokedAt: string | null; readonly revokeReason: string | null }[];
  readonly milestones: readonly { readonly milestoneId: string; readonly title: string; readonly days: number; readonly reachedOn: string; readonly source: "streak" | "history"; readonly coinsPaid: number; readonly daysOffPaid: number }[];
  readonly orders: readonly { readonly id: string; readonly title: string; readonly state: OrderState; readonly source: "coins" | "milestone"; readonly createdAt: string }[];
}
export type StreakFix = "count" | "keep" | "remove" | "restore";
export type ItemKind = "plus" | "digital" | "physical" | "coupon";
export interface RewardItemDraft {
  readonly title: string;
  readonly description: string;
  readonly kind: ItemKind;
  readonly plusDays: number;
  readonly couponPercent: number;
  readonly stock: number | null;
  readonly translations: { readonly "hi-Latn"?: { readonly title: string; readonly line: string } };
}
export interface RewardItem extends RewardItemDraft {
  readonly id: string;
  readonly version: number;
  readonly milestoneOnly: boolean;
}
export interface StaffMilestone extends Milestone {
  readonly reached: number;
}
export type OrderView = "check" | "send" | "sent" | "closed";
export interface Order {
  readonly id: string;
  readonly learnerId: string;
  readonly title: string;
  readonly kind: ItemKind;
  readonly priceCoins: number;
  readonly source: "coins" | "milestone";
  readonly state: OrderState;
  readonly hasAddress: boolean;
  readonly note: string;
  readonly courier: string | null;
  readonly tracking: string | null;
  readonly createdAt: string;
  readonly approvedBy: string | null;
  readonly closedAt: string | null;
  readonly closedBy: string | null;
}
export interface OrderPage {
  readonly orders: readonly (Order & { readonly learnerName: string })[];
  readonly counts: { readonly check: number; readonly send: number };
  readonly next: string | null;
}
export interface OrderDetail {
  readonly order: Order;
  readonly learner: { readonly name: string; readonly joinedAt: string; readonly verified: boolean } | null;
  readonly streak: { readonly current: number; readonly longest: number; readonly lastKeptOn: string | null };
  readonly ways: Readonly<Record<string, number>>;
  readonly otherOrders: readonly { readonly id: string; readonly title: string; readonly state: OrderState; readonly source: "coins" | "milestone"; readonly createdAt: string }[];
}
export interface WhatsNewRow extends WhatsNewDraft {
  readonly id: string;
  readonly version: number;
  readonly updatedBy: string;
  readonly updatedAt: string;
}

const E = "/practice-admin/engagement";
const O = "/practice-admin/orders";
const W = "/practice-admin/whats-new";
const send = (method: "POST" | "PUT", value: unknown = {}): RequestInit => ({ method, body: JSON.stringify(value) });
const seg = encodeURIComponent;

export class LearnBadgesApi {
  readonly client: ConsoleClient;

  constructor(client: ConsoleClient) {
    this.client = client;
  }

  badges = (): Promise<BadgesView> => this.client.request(`${E}/badges`);
  saveBadge = (id: string | null, badge: BadgeDraft, version: number): Promise<Badge> => this.client.request(id === null ? `${E}/badges` : `${E}/badges/${seg(id)}`, send(id === null ? "POST" : "PUT", { badge, version }));
  orderBadges = (category: BadgeCategory, ids: readonly string[]): Promise<void> => this.client.request(`${E}/badge-order`, send("PUT", { category, ids }));
  saveRules = (rules: EngageRules, version: number): Promise<{ readonly rules: EngageRules; readonly rulesVersion: number }> => this.client.request(`${E}/rules`, send("PUT", { rules, version }));

  find = (q: string): Promise<readonly FoundLearner[]> => this.client.request<{ learners: FoundLearner[] }>(`${E}/learners?q=${seg(q)}`).then((r) => r.learners);
  learner = (id: string): Promise<LearnerEngagement> => this.client.request(`${E}/learners/${seg(id)}`);
  fixDay = (id: string, day: string, to: StreakFix, reason: string): Promise<void> => this.client.request(`${E}/learners/${seg(id)}/streak-day`, send("POST", { day, to, reason }));
  give = (id: string, badgeId: string, reason: string): Promise<void> => this.client.request(`${E}/learners/${seg(id)}/badges`, send("POST", { badgeId, reason }));
  takeBack = (id: string, badgeId: string, reason: string): Promise<void> => this.client.request(`${E}/learners/${seg(id)}/badges/${seg(badgeId)}/take-back`, send("POST", { reason }));

  milestones = (): Promise<{ readonly milestones: readonly StaffMilestone[]; readonly items: readonly RewardItem[] }> => this.client.request(`${E}/milestones`);
  estimate = (days: number): Promise<number> => this.client.request<{ learners: number }>(`${E}/milestones/estimate?days=${days}`).then((r) => r.learners);
  saveMilestone = (id: string | null, milestone: MilestoneDraft, version: number): Promise<Milestone> => this.client.request(id === null ? `${E}/milestones` : `${E}/milestones/${seg(id)}`, send(id === null ? "POST" : "PUT", { milestone, version }));
  saveItem = (id: string | null, item: RewardItemDraft, version: number): Promise<RewardItem> => this.client.request(id === null ? `${E}/items` : `${E}/items/${seg(id)}`, send(id === null ? "POST" : "PUT", { ...item, version }));

  orders = (view: OrderView, cursor?: string): Promise<OrderPage> => this.client.request(`${O}?view=${view}${cursor === undefined ? "" : `&cursor=${seg(cursor)}`}`);
  order = (id: string): Promise<OrderDetail> => this.client.request(`${O}/${seg(id)}`);
  address = (id: string): Promise<string> => this.client.request<{ address: string }>(`${O}/${seg(id)}/address`, send("POST")).then((r) => r.address);
  move = (id: string, step: "approve" | "refuse" | "sent" | "tracking" | "reopen", body: object = {}): Promise<Order> => this.client.request(`${O}/${seg(id)}/${step}`, send("POST", body));

  windows = (): Promise<readonly WhatsNewRow[]> => this.client.request<{ windows: WhatsNewRow[] }>(W).then((r) => r.windows);
  saveWindow = (id: string | null, window: WhatsNewDraft, version: number): Promise<WhatsNewRow> => this.client.request(id === null ? W : `${W}/${seg(id)}`, send(id === null ? "POST" : "PUT", { window, version }));
  removeWindow = (id: string): Promise<void> => this.client.request(`${W}/${seg(id)}`, { method: "DELETE" });
}

export const isStale = (error: unknown): boolean => error instanceof ConsoleError && error.code === "stale";
/** The server's own words for a refusal (they are written for people), else `fallback`. */
export const said = (error: unknown, fallback: string): string => (error instanceof ConsoleError ? (error.detail ?? fallback) : fallback);
/** The server lists every problem as "key: words; key: words": the words alone. */
export const problemsOf = (error: unknown, fallback: string): readonly string[] => said(error, fallback).split("; ").map((p) => p.replace(/^[A-Za-z.]+: /, "").replace(/^./, (c) => c.toUpperCase()));
export const shortDate = (iso: string): string => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(iso.length === 10 ? `${iso}T00:00:00+05:30` : iso));
