import type { BadgeArt, BadgeCategory, BadgeTone, BadgeUnit, OrderState, TextLanguage, WhatsNewSlide } from "@parikshaa/core/browser";
import type { UseQueryResult } from "@tanstack/react-query";
import type { PracticeClient } from "../practice/client.ts";
import { useLearnQuery } from "./data.tsx";

/**
 * Streak, badges and rewards: its calls, and the hooks that read them (`useLearnQuery`, data.tsx). Lane A's own file (docs/learn/launch/tp-all/SEAM.md): in a module of
 * its own, so only the lazy pages that use it load it. Each call is a route of docs/openapi.json.
 */
export type WeekState = "practised" | "day_off" | "missed" | "open" | "ahead" | "before";
export interface StreakPanel {
  readonly today: string;
  readonly current: number;
  readonly longest: number;
  readonly todayState: WeekState;
  readonly week: readonly { readonly day: string; readonly state: WeekState }[];
  readonly dayOff: { readonly left: number; readonly extra: number; readonly perMonth: number; readonly today: boolean; readonly yesterday: { readonly saves: number } | null };
  readonly next: { readonly id: string; readonly days: number; readonly toGo: number; readonly title: string; readonly line: string; readonly coins: number; readonly daysOff: number } | null;
  readonly fixed: { readonly day: string; readonly note: string } | null;
  readonly newBadges: readonly { readonly id: string; readonly title: string }[];
  readonly reached: { readonly id: string; readonly days: number; readonly coins: number; readonly daysOff: number } | null;
  readonly ways: { readonly revision: boolean; readonly lesson: boolean; readonly quizRight: number };
}
export interface LearnerBadge {
  readonly id: string;
  readonly title: string;
  readonly line: string;
  readonly art: BadgeArt;
  readonly tone: BadgeTone;
  readonly state: "earned" | "started" | "open";
  readonly have: number;
  readonly need: number;
  readonly unit: BadgeUnit | null;
  readonly earnedAt: string | null;
  readonly reason: string | null;
  readonly isNew: boolean;
}
/** The badge the learner is nearest to (home). */
export type NearestBadge = Pick<LearnerBadge, "id" | "title" | "line" | "art" | "tone" | "have" | "need" | "unit">;
export interface BadgeGroup {
  readonly id: BadgeCategory;
  readonly earned: number;
  readonly total: number;
  readonly badges: readonly LearnerBadge[];
}
export interface AchievementsView {
  readonly openClaims: number;
  readonly tabs: { readonly rewards: boolean; readonly leaderboard: boolean };
  readonly groups: readonly BadgeGroup[];
  readonly textLanguages: readonly TextLanguage[];
}
export interface Claim {
  readonly id: string;
  readonly state: OrderState;
  readonly at: string;
  readonly reason: string;
  readonly courier: string | null;
  readonly tracking: string | null;
  readonly needsAddress: boolean;
}
export interface RewardMilestone {
  readonly id: string;
  readonly days: number;
  readonly title: string;
  readonly line: string;
  readonly coins: number;
  readonly daysOff: number;
  readonly badge: { readonly title: string; readonly art: BadgeArt; readonly tone: BadgeTone } | null;
  readonly item: { readonly title: string; readonly kind: "plus" | "digital" | "physical" | "coupon"; readonly available: boolean } | null;
  readonly reachedOn: string | null;
  readonly before: boolean;
  readonly claimBy: string | null;
  readonly claim: Claim | null;
}
export interface RewardsView {
  readonly open: boolean;
  readonly note: string;
  readonly streak: { readonly current: number; readonly longest: number };
  readonly opensAt: string | null;
  readonly verified: boolean;
  readonly milestones: readonly RewardMilestone[];
}
export interface ClaimAddress {
  readonly name: string;
  readonly lines: string;
  readonly city: string;
  readonly state: string;
  readonly pin: string;
  readonly phone: string;
  readonly agrees: true;
}
export interface WhatsNewWindow {
  readonly id: string;
  readonly slides: readonly WhatsNewSlide[];
}

const body = (value: unknown): RequestInit => ({ body: JSON.stringify(value) });
const lang = (textLang?: TextLanguage) => (textLang === undefined || textLang === "en" ? "" : `?textLang=${textLang}`);

export class BadgesApi {
  readonly client: PracticeClient;

  constructor(client: PracticeClient) {
    this.client = client;
  }

  streak = (): Promise<StreakPanel> => this.client.request("/streak");
  dayOff = (day: "today" | "yesterday"): Promise<{ readonly day: string; readonly freezesLeft: number; readonly moved: number }> => this.client.request("/streak/freeze", { method: "POST", ...body({ day }) });
  achievements = (textLang?: TextLanguage): Promise<AchievementsView> => this.client.request(`/achievements${lang(textLang)}`);
  nearest = (textLang?: TextLanguage): Promise<NearestBadge | null> => this.client.request<{ badge: NearestBadge | null }>(`/achievements/next${lang(textLang)}`).then((r) => r.badge);
  seen = (ids: readonly string[]): Promise<void> => this.client.request("/achievements/seen", { method: "POST", ...body({ ids }) });
  rewards = (textLang?: TextLanguage): Promise<RewardsView> => this.client.request(`/rewards${lang(textLang)}`);
  claim = (milestone: string): Promise<Claim> => this.client.request(`/rewards/${encodeURIComponent(milestone)}/claim`, { method: "POST" });
  address = (id: string, address: ClaimAddress): Promise<Claim> => this.client.request(`/rewards/claims/${encodeURIComponent(id)}/address`, { method: "PUT", ...body(address) });
  takeBack = (id: string): Promise<void> => this.client.request(`/rewards/claims/${encodeURIComponent(id)}`, { method: "DELETE" });
  whatsNew = (): Promise<WhatsNewWindow | null> => this.client.request<{ window: WhatsNewWindow | null }>("/whats-new").then((r) => r.window);
  whatsNewSeen = (id: string): Promise<void> => this.client.request(`/whats-new/${encodeURIComponent(id)}/seen`, { method: "POST" });
}

export const useStreak = (enabled = true): UseQueryResult<StreakPanel> => useLearnQuery(["streak"], (c) => new BadgesApi(c).streak(), { enabled });
export const useAchievements = (textLang?: TextLanguage, enabled = true): UseQueryResult<AchievementsView> => useLearnQuery(["achievements", textLang ?? "en"], (c) => new BadgesApi(c).achievements(textLang), { enabled, keepAt: 1 });
export const useNearestBadge = (textLang: TextLanguage, enabled: boolean): UseQueryResult<NearestBadge | null> => useLearnQuery(["achievements", "next", textLang], (c) => new BadgesApi(c).nearest(textLang), { enabled });
export const useRewards = (textLang?: TextLanguage): UseQueryResult<RewardsView> => useLearnQuery(["rewards", textLang ?? "en"], (c) => new BadgesApi(c).rewards(textLang), { keepAt: 1 });

/** A refusal's own words (the server's are written for the learner), or ours when the network failed. */
export function whyNot(error: unknown): string {
  const said = (error as { detail?: { message?: unknown } } | null)?.detail?.message;
  return typeof said === "string" ? said : "That did not go through. Check your connection and try again.";
}

const UNITS: Readonly<Record<BadgeUnit, readonly [string, string]>> = {
  days: ["day", "days"],
  problems: ["problem", "problems"],
  patterns: ["pattern", "patterns"],
  lessons: ["lesson", "lessons"],
  steps: ["step", "steps"],
  courses: ["course", "courses"],
  contests: ["contest", "contests"],
  rating: ["point", "points"],
  experiences: ["experience", "experiences"],
};
/** "4 of 15 problems"; null for a badge given by hand. */
export const progressText = (b: Pick<LearnerBadge, "have" | "need" | "unit">) => (b.unit === null ? null : `${b.have} of ${b.need} ${UNITS[b.unit][b.need === 1 ? 0 : 1]}`);

export const daysWord = (n: number): string => (n === 1 ? "1 day" : `${n} days`);
/** "12 Dec", in India's calendar as every streak day is. */
export const shortDay = (iso: string): string => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(new Date(iso.length === 10 ? `${iso}T00:00:00+05:30` : iso));
/** What a milestone gives without a claim: "40 coins and a day off". */
export function gives(m: { readonly coins: number; readonly daysOff: number }): string {
  const parts = [...(m.coins > 0 ? [`${m.coins.toLocaleString("en-IN")} ${m.coins === 1 ? "coin" : "coins"}`] : []), ...(m.daysOff > 0 ? [m.daysOff === 1 ? "a day off" : `${m.daysOff} days off`] : [])];
  return parts.join(" and ");
}
