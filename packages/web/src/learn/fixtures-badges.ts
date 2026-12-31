import type { Handler } from "./fake-api.tsx";
import type { AchievementsView, LearnerBadge, RewardMilestone, RewardsView, StreakPanel, WhatsNewWindow, NearestBadge } from "./api-badges.ts";

/** Lane A's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. */
export const STREAK: StreakPanel = {
  today: "2026-10-08",
  current: 12,
  longest: 31,
  todayState: "open",
  week: (["practised", "day_off", "practised", "open", "ahead", "ahead", "ahead"] as const).map((state, i) => ({ day: `2026-10-${String(5 + i).padStart(2, "0")}`, state })),
  dayOff: { left: 2, extra: 1, perMonth: 2, today: true, yesterday: null },
  next: { id: "streak-21", days: 21, toGo: 9, title: "21 days", line: "", coins: 100, daysOff: 1 },
  fixed: null,
  newBadges: [],
  reached: null,
  ways: { revision: true, lesson: true, quizRight: 5, labRight: 3 },
};

const badge = (over: Partial<LearnerBadge> & Pick<LearnerBadge, "id" | "title">): LearnerBadge => ({ line: "Three days in a row", art: "flame", tone: "coin", state: "open", have: 0, need: 3, unit: "days", earnedAt: null, reason: null, isNew: false, ...over });
export const ACHIEVEMENTS: AchievementsView = {
  openClaims: 0,
  tabs: { rewards: true, leaderboard: false },
  groups: [
    {
      id: "consistency",
      earned: 2,
      total: 3,
      badges: [badge({ id: "warm-start", title: "Warm start", state: "earned", have: 3, earnedAt: "2026-10-01T06:30:00.000Z", isNew: true }), badge({ id: "ten-in-a-row", title: "Ten in a row", line: "Ten days, none missed", state: "earned", have: 10, need: 10, earnedAt: "2026-10-06T06:30:00.000Z" }), badge({ id: "three-weeks", title: "Three weeks in", line: "21 days, none missed", art: "calendar", state: "started", have: 12, need: 21 })],
    },
    { id: "solving", earned: 0, total: 1, badges: [badge({ id: "first-pass", title: "First pass", line: "Your first problem accepted", art: "tick", tone: "tick", need: 1, unit: "problems" })] },
  ],
  textLanguages: ["en", "hi-Latn"],
};

export const milestone = (over: Partial<RewardMilestone> & Pick<RewardMilestone, "id" | "days">): RewardMilestone => ({
  title: `${over.days} days`,
  line: "",
  coins: 40,
  daysOff: 0,
  badge: null,
  item: null,
  reachedOn: null,
  before: false,
  claimBy: null,
  claim: null,
  ...over,
});
export const NOTEBOOK = { title: "A notebook", kind: "physical", available: true } as const;
export const REWARDS: RewardsView = {
  open: true,
  note: "",
  streak: { current: 12, longest: 31 },
  opensAt: null,
  verified: true,
  milestones: [
    milestone({ id: "streak-3", days: 3, coins: 10, reachedOn: "2026-09-28", before: true }),
    milestone({ id: "streak-10", days: 10, reachedOn: "2026-10-06" }),
    milestone({ id: "streak-12", days: 12, coins: 0, title: "Twelve", item: NOTEBOOK, reachedOn: "2026-10-08", claimBy: "2099-10-30" }),
    milestone({ id: "streak-21", days: 21, coins: 100, daysOff: 1 }),
    milestone({ id: "streak-45", days: 45, coins: 250, badge: { title: "Steady hand", art: "anchor", tone: "coin" } }),
  ],
};
export const NEAREST: NearestBadge = { id: "fifteen-down", title: "Fifteen down", line: "Solve 15 problems", art: "tick", tone: "pen", have: 9, need: 15, unit: "problems" };
export const WHATS_NEW: WhatsNewWindow = {
  id: "w-1",
  slides: [
    { title: "Your streak has a home", body: "Open the flame at the top to see your week.", art: "flame" },
    { title: "Badges", body: "Each group has its own.", art: "star" },
    { title: "Milestones", body: "Coins and days off as your streak grows.", art: "gift" },
  ],
};

export const BADGES_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/streak": () => ({ body: STREAK }),
  "POST /practice/demo/streak/freeze": () => ({ body: { day: "2026-10-08", freezesLeft: 1, moved: 0 } }),
  "GET /practice/demo/achievements": () => ({ body: ACHIEVEMENTS }),
  "GET /practice/demo/achievements/next": () => ({ body: { badge: NEAREST } }),
  "POST /practice/demo/achievements/seen": () => ({ status: 204, body: null }),
  "GET /practice/demo/rewards": () => ({ body: REWARDS }),
  "GET /practice/demo/whats-new": () => ({ body: { window: null } }),
};
