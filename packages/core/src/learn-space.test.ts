import { describe, expect, it } from "vitest";
import { activityTotals, DEFAULT_RECIPES, DEFAULT_SPACE_SETTINGS, EMPTY_PROFILE, normalizeProfile, normalizeSmartRule, normalizeSpaceSettings, PROFILE_SECTION_IDS, profileUrl, smartPick, type SmartState } from "./learn-space.js";

const NOW = Date.parse("2026-12-20T00:00:00Z");
const DAY = 86_400_000;
const POOL = [
  { id: "a", difficulty: "medium", tags: ["arrays"] },
  { id: "b", difficulty: "easy", tags: ["graphs"] },
  { id: "c", difficulty: "hard", tags: ["arrays", "dp"] },
  { id: "d", difficulty: "easy", tags: ["arrays"] },
] as const;
const state = (over: Partial<SmartState> = {}): SmartState => ({
  solved: new Set(["b"]),
  tried: new Set(["b", "c", "d"]),
  saved: new Set(["a", "b"]),
  lastAt: new Map([
    ["b", NOW - 40 * DAY],
    ["c", NOW - 3 * DAY],
    ["d", NOW - 9 * DAY],
  ]),
  asked: null,
  now: NOW,
  ...over,
});
const pick = (rule: unknown, over: Partial<SmartState> = {}) => smartPick(normalizeSmartRule(rule), POOL, state(over)).map((p) => p.id);

describe("a smart list's rule", () => {
  it("picks by where the learner stands", () => {
    expect(pick({ status: "unsolved" })).toEqual(["a", "c", "d"]);
    expect(pick({ status: "tried" })).toEqual(["c", "d"]);
    expect(pick({ status: "solved" })).toEqual(["b"]);
    expect(pick({ status: "saved" })).toEqual(["a", "b"]);
    expect(pick({ status: "any" })).toEqual(["a", "b", "c", "d"]);
  });

  it("narrows by level, topic, company and how long ago", () => {
    expect(pick({ status: "any", levels: ["easy"] })).toEqual(["b", "d"]);
    expect(pick({ status: "any", topics: ["Arrays"] })).toEqual(["a", "c", "d"]);
    const asked = new Map([
      ["c", 2],
      ["a", 5],
    ]);
    expect(pick({ status: "any", company: "acme", order: "most_asked" }, { asked })).toEqual(["a", "c"]);
    // A company nobody reported on, or one that is gone: nothing, never everything.
    expect(pick({ status: "any", company: "acme" })).toEqual([]);
    expect(pick({ status: "any", daysAgo: 7 })).toEqual(["b", "d"]);
  });

  it("orders, keeping the usual order among equals, and stops at its limit", () => {
    expect(pick({ status: "any", order: "easy_first" })).toEqual(["b", "d", "a", "c"]);
    expect(pick({ status: "any", order: "hard_first" })).toEqual(["c", "a", "b", "d"]);
    expect(pick({ status: "any", order: "longest_ago" })).toEqual(["b", "d", "c", "a"]);
    expect(pick({ status: "any", limit: 2 })).toEqual(["a", "b"]);
  });

  it("is made whole from anything sent", () => {
    expect(normalizeSmartRule({ status: "x", levels: ["easy", "boss"], company: "../etc", limit: 9000, daysAgo: -4 })).toEqual({
      status: "unsolved",
      levels: ["easy"],
      topics: [],
      company: null,
      window: "all",
      daysAgo: 0,
      order: "usual",
      limit: 100,
    });
    for (const r of DEFAULT_RECIPES) expect(normalizeSmartRule(r.rule)).toEqual(r.rule);
  });
});

describe("a year of activity", () => {
  const day = (at: string, over = {}) => ({ day: at, problems: 0, quizzes: 0, lessons: 0, contests: 0, ...over });
  it("adds up, and finds the longest run across a month's end", () => {
    expect(activityTotals([day("2026-11-30", { problems: 2 }), day("2026-12-01", { lessons: 1 }), day("2026-12-02", { contests: 1 }), day("2026-12-05", { quizzes: 1 }), day("2026-12-06")])).toEqual({
      contributions: 5,
      activeDays: 4,
      bestRun: 3,
      contests: 1,
    });
    expect(activityTotals([])).toEqual({ contributions: 0, activeDays: 0, bestRun: 0, contests: 0 });
  });
});

describe("a profile", () => {
  it("keeps what it knows, within its limits, and only https links", () => {
    expect(normalizeProfile(null)).toEqual(EMPTY_PROFILE);
    const p = normalizeProfile({
      headline: "x".repeat(200),
      cover: "neon",
      skills: ["C++", "c++", " ", "SQL"],
      projects: [{ title: "Bus tracker", link: "javascript:alert(1)", tech: ["React"] }, { title: "" }],
      work: [{ place: "Acme", role: "Intern", from: "2026-05", to: "soon" }, { place: "No date" }],
      social: [{ label: "", url: "https://example.com/me" }, { label: "bad", url: "http://example.com" }],
      keptBack: ["work", "email"],
      email: "a@b.c",
    });
    expect(p.headline).toHaveLength(80);
    expect(p).toMatchObject({ cover: "paper", skills: ["C++", "SQL"], keptBack: ["work"] });
    expect(p.projects).toEqual([{ title: "Bus tracker", what: "", link: "", tech: ["React"] }]);
    expect(p.work).toEqual([{ place: "Acme", role: "Intern", from: "2026-05", to: null, what: "" }]);
    expect(p.social).toEqual([{ label: "example.com", url: "https://example.com/me" }]);
    expect(p).not.toHaveProperty("email");
    for (const bad of ["https://user:pw@example.com", "https://localhost", "ftp://example.com", "", 4]) expect(profileUrl(bad)).toBeNull();
  });
});

describe("what staff set", () => {
  it("starts whole, keeps every section once in staff's order, and opens on a window it offers", () => {
    expect(normalizeSpaceSettings(undefined)).toEqual(DEFAULT_SPACE_SETTINGS);
    const s = normalizeSpaceSettings({ profile: { sections: [{ id: "work", on: false }, { id: "work" }, { id: "gone" }] }, companies: { windows: ["90", "30", "7"], first: "all" }, experiences: { cardCount: 40, guide: [] } });
    expect(s.profile.sections[0]).toEqual({ id: "work", on: false });
    expect(s.profile.sections).toHaveLength(PROFILE_SECTION_IDS.length);
    expect(s.companies).toMatchObject({ windows: ["30", "90"], first: "90" });
    expect(s.experiences).toMatchObject({ cardCount: 6, guide: [] });
    expect(normalizeSpaceSettings({ companies: { windows: ["30"] } }).companies.first).toBe("30");
    // A line may be left empty; a page's title may not.
    expect(normalizeSpaceSettings({ companies: { intro: " ", title: " " }, lists: { intro: "" } })).toMatchObject({ companies: { intro: "", title: DEFAULT_SPACE_SETTINGS.companies.title }, lists: { intro: "" } });
  });
});
