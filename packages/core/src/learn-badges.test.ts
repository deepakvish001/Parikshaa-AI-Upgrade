import { describe, expect, it } from "vitest";
import { DEFAULT_PATTERNS } from "./learn-config.js";
import { aliveStreak, badgeProblems, badgeProgress, badgeRuleProblems, DEFAULT_ENGAGE_RULES, EMPTY_FACTS, engageRuleProblems, engageText, milestoneProblems, reachedOn, readEngageRules, streakOf, whatsNewProblems, type BadgeFacts, type StreakDay, type StreakDayKind } from "./learn-badges.js";
import { DEFAULT_BADGES, DEFAULT_MILESTONES } from "./learn-badges-defaults.js";
import { revisionCounts } from "./learn-revision.js";

const days = (from: string, kinds: string): StreakDay[] => {
  const of: Record<string, StreakDayKind | null> = { p: "practice", o: "day_off", c: "staff_counted", k: "staff_kept", r: "removed", "-": null };
  return [...kinds].flatMap((k, i) => {
    const kind = of[k]!;
    return kind === null ? [] : [{ day: new Date(Date.parse(`${from}T00:00:00Z`) + i * 86_400_000).toISOString().slice(0, 10), kind }];
  });
};

describe("the streak", () => {
  it.each([
    ["ppp", 3, 3],
    ["pp-p", 1, 2],
    ["ppop", 3, 3],
    ["ppkcp", 4, 4],
    ["pprpp", 2, 2],
    ["o", 0, 0],
    ["op", 1, 1],
    ["", 0, 0],
  ])("of %s is %i, longest %i", (kinds, current, longest) => {
    // Over a year's end, in any order.
    expect(streakOf(days("2026-12-30", kinds).reverse())).toMatchObject({ current, longest });
  });

  it("is alive through the day after the last kept one", () => {
    const s = streakOf(days("2026-02-26", "ppp"));
    expect(s.lastKeptOn).toBe("2026-02-28");
    expect([aliveStreak(s, "2026-02-28"), aliveStreak(s, "2026-03-01"), aliveStreak(s, "2026-03-02")]).toEqual([3, 3, 0]);
  });

  it("knows the day a run reached a length, not counting days off", () => {
    expect(reachedOn(days("2026-01-01", "pp-popp"), 3)).toBe("2026-01-07");
    expect(reachedOn(days("2026-01-01", "pp-popp"), 4)).toBeNull();
  });
});

describe("revision", () => {
  const at = (day: number) => new Date(Date.UTC(2026, 0, day)).toISOString();
  it("counts after a week, three times for one problem", () => {
    expect(revisionCounts([], at(1))).toBe(false);
    expect(revisionCounts([at(1)], at(7))).toBe(false);
    expect(revisionCounts([at(1)], at(8))).toBe(true);
    expect(revisionCounts([at(1), at(8), at(15)], at(22))).toBe(true);
    expect(revisionCounts([at(1), at(8), at(15), at(22)], at(29))).toBe(false);
  });
});

describe("badges", () => {
  const solve = (n: number, over: Partial<BadgeFacts["solved"][number]> = {}) => Array.from({ length: n }, (_, i) => ({ difficulty: "easy" as const, sql: false, tags: ["Hashing"], at: new Date(Date.UTC(2026, 0, i + 1)).toISOString(), ...over }));
  const facts: BadgeFacts = {
    ...EMPTY_FACTS,
    longest: 3,
    streakDays: days("2026-01-01", "ppp"),
    solved: [...solve(3), ...solve(3, { difficulty: "hard", sql: true, tags: ["dp"] }), ...solve(1, { difficulty: "medium", family: "ml", tags: ["metrics"] })],
    lessons: ["a", "b"],
    courses: [{ slug: "one", done: 4, total: 4 }, { slug: "two", done: 1, total: 4 }, { slug: "empty", done: 0, total: 0 }],
    potd: ["x"],
    contests: [{ rank: 2, field: 5, rating: 1550, at: "c1" }, { rank: 3, field: 12, rating: 1610, at: "c2" }],
  };
  it.each([
    [{ type: "streak", days: 3 }, { earned: true, at: "2026-01-03T06:30:00.000Z" }],
    [{ type: "streak", days: 10 }, { earned: false, have: 3, need: 10, unit: "days" }],
    [{ type: "solved", count: 6 }, { earned: true }],
    [{ type: "solved", count: 1, difficulty: "hard" }, { earned: true }],
    [{ type: "solved", count: 4, subject: "sql" }, { earned: false, have: 3 }],
    // An ML problem is a problem solved, and none of DSA's.
    [{ type: "solved", count: 4, subject: "dsa" }, { earned: false, have: 3 }],
    [{ type: "solved", count: 3, tag: "hashing" }, { earned: true, at: "2026-01-03T00:00:00.000Z" }],
    [{ type: "patterns", patterns: 2, each: 3 }, { earned: true }],
    [{ type: "patterns", patterns: 3, each: 3 }, { earned: false, have: 2 }],
    [{ type: "lessons", count: 2 }, { earned: true, at: "b" }],
    [{ type: "course", slug: "one" }, { earned: true }],
    [{ type: "course", slug: "two" }, { earned: false, have: 1, need: 4 }],
    [{ type: "course", slug: "gone" }, { earned: false }],
    [{ type: "course", slug: "empty" }, { earned: false }],
    [{ type: "courses", count: 1 }, { earned: true }],
    [{ type: "potd", count: 2 }, { earned: false, have: 1 }],
    [{ type: "contests", count: 2 }, { earned: true, at: "c2" }],
    [{ type: "contest_rank", rank: 3, field: 10 }, { earned: true, at: "c2" }],
    [{ type: "rating", rating: 1600 }, { earned: true, at: "c2" }],
    [{ type: "experiences", count: 1 }, { earned: false }],
    [{ type: "hand" }, { earned: false, unit: null }],
  ] as const)("%o", (rule, expected) => {
    expect(badgeProgress(rule, facts, DEFAULT_PATTERNS)).toMatchObject(expected);
  });

  it("refuses a rule that is not one", () => {
    expect(badgeRuleProblems({ days: 3 })).not.toEqual([]);
    expect(badgeRuleProblems({ type: "streak", days: 0 })).not.toEqual([]);
    expect(badgeRuleProblems({ type: "streak", days: 3, extra: 1 })).toEqual(["rule.extra: not part of this rule"]);
    expect(badgeRuleProblems({ type: "solved", count: 1, difficulty: "brutal" })).not.toEqual([]);
    expect(badgeRuleProblems({ type: "toString" })).not.toEqual([]);
  });

  it("ships 24 badges in four groups and eight milestones, each right, in English and Hinglish", () => {
    expect(DEFAULT_BADGES).toHaveLength(24);
    for (const b of DEFAULT_BADGES) expect([b.id, badgeProblems(b)]).toEqual([b.id, []]);
    expect(new Set(DEFAULT_BADGES.map((b) => b.category)).size).toBe(4);
    expect(engageText(DEFAULT_BADGES[0]!, "hi-Latn").title).toBe("Achhi shuruaat");
    expect(engageText(DEFAULT_BADGES[0]!).title).toBe("Warm start");
    expect(DEFAULT_MILESTONES.map((m) => m.days)).toEqual([3, 10, 21, 45, 75, 120, 200, 300]);
    for (const m of DEFAULT_MILESTONES) expect([m.id, milestoneProblems(m), m.itemId]).toEqual([m.id, [], null]);
  });
});

describe("what staff write", () => {
  it("is checked", () => {
    expect(milestoneProblems({ ...DEFAULT_MILESTONES[0]!, coins: 0 })).toEqual(["reward: coins, a day off, a badge or an item"]);
    expect(milestoneProblems({ ...DEFAULT_MILESTONES[0]!, claimDays: 5 })).toEqual(["claimDays: only with an item"]);
    expect(engageRuleProblems({ ...DEFAULT_ENGAGE_RULES, quizRight: 99, addressKeepDays: 1 })).toHaveLength(2);
    expect(readEngageRules({ quizRight: 0, lesson: "yes" })).toEqual({ ...DEFAULT_ENGAGE_RULES, quizRight: 0 });
    const window = { name: "Streaks", slides: [{ title: "A", body: "B", art: "flame" }], audience: "all", startsAt: null, endsAt: null, enabled: true };
    expect(whatsNewProblems(window)).toEqual([]);
    expect(whatsNewProblems({ ...window, slides: [] })).toHaveLength(1);
    expect(whatsNewProblems({ ...window, slides: [{ title: "A", body: "B", art: "nope" }], startsAt: "2026-01-02T00:00:00Z", endsAt: "2026-01-01T00:00:00.000Z" })).toHaveLength(2);
    expect(whatsNewProblems({ ...window, startsAt: "1" })).toEqual(["startsAt: a time, or none"]);
  });
});
