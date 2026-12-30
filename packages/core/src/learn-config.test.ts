import { describe, expect, it } from "vitest";
import * as browser from "./browser.js";
import { DEFAULT_COINS, DEFAULT_LEARN_CONFIG, DEFAULT_PATTERNS, DEFAULT_VIDEO_HOSTS, featureOn, FEATURES_ON, leaderboardShows, LEARN_FEATURE_IDS, LEARN_SCREEN_IDS, learnConfigProblems, levelName, normalizeLearnConfig, patternsOfTags, socialProof, videoEmbeddable } from "./learn-config.js";
import { topicsToRead } from "./topics.js";

describe("Learn's settings (0097)", () => {
  it("defaults to what Learn did before the setting: launch mode, Aaj + Courses + Contests on, 2 freezes, today's coins", () => {
    expect(DEFAULT_LEARN_CONFIG.launch).toBe(true);
    expect(DEFAULT_LEARN_CONFIG.screens.map((s) => s.id)).toEqual([...LEARN_SCREEN_IDS]);
    expect(DEFAULT_LEARN_CONFIG.screens.filter((s) => s.state === "on").map((s) => s.id)).toEqual(["aaj", "courses", "contests"]);
    expect(DEFAULT_LEARN_CONFIG.screens.filter((s) => s.state === "soon")).toEqual([]);
    expect(DEFAULT_LEARN_CONFIG.screens.some((s) => s.signIn)).toBe(false);
    expect(DEFAULT_LEARN_CONFIG.freezesPerMonth).toBe(2);
    expect(DEFAULT_COINS).toEqual({ checkin: 1, solveEasy: 10, solveMedium: 15, solveHard: 20, mcq: 2, potd: 5, lesson: 5, quiz: 20, module: 100, track: 1000, dailyCap: 300 });
    expect(learnConfigProblems(DEFAULT_LEARN_CONFIG)).toEqual([]);
    // Saved by a page opened before quiz questions had coins of their own: the default, not a refusal.
    const { mcq: _, ...before } = DEFAULT_COINS;
    expect(learnConfigProblems({ ...DEFAULT_LEARN_CONFIG, coins: before })).toEqual([]);
    expect(normalizeLearnConfig({ ...DEFAULT_LEARN_CONFIG, coins: before }).coins.mcq).toBe(2);
    expect(browser.DEFAULT_LEARN_CONFIG).toBe(DEFAULT_LEARN_CONFIG);
  });

  it("reads anything as a whole setting: nothing, an older shape, a screen Learn no longer has, a new screen", () => {
    expect(normalizeLearnConfig(null)).toBe(DEFAULT_LEARN_CONFIG);
    expect(normalizeLearnConfig("x")).toBe(DEFAULT_LEARN_CONFIG);
    expect(normalizeLearnConfig({})).toEqual(DEFAULT_LEARN_CONFIG);
    const read = normalizeLearnConfig({
      launch: false,
      screens: [{ id: "plan", state: "on", signIn: true }, { id: "gone", state: "on" }, { id: "plan", state: "off" }, { id: "sql", state: "loud" }],
      freezesPerMonth: 4,
      coins: { potd: 9, checkin: -1 },
      socialProofFloor: 2.5,
    });
    expect(read.launch).toBe(false);
    expect(read.screens[0]).toEqual({ id: "plan", state: "on", signIn: true });
    expect(read.screens[1]).toEqual({ id: "sql", state: "off", signIn: false });
    expect(read.screens.map((s) => s.id).sort()).toEqual([...LEARN_SCREEN_IDS].sort());
    expect(read.freezesPerMonth).toBe(4);
    expect(read.coins).toEqual({ ...DEFAULT_COINS, potd: 9 });
    expect(read.socialProofFloor).toBe(DEFAULT_LEARN_CONFIG.socialProofFloor);
    // Nothing on would leave Learn empty.
    expect(normalizeLearnConfig({ screens: LEARN_SCREEN_IDS.map((id) => ({ id, state: "off", signIn: false })) }).screens).toEqual(DEFAULT_LEARN_CONFIG.screens);
  });

  it("puts Study plans after Practice in a setting saved before it, as Practice is; one that names it is left alone", () => {
    const around = (screens: readonly object[]) => {
      const read = normalizeLearnConfig({ screens }).screens.filter((s) => s.id !== "ml" && s.id !== "web" && s.id !== "fde" && s.id !== "lld" && s.id !== "hld");
      return read.slice(0, 3);
    };
    const aaj = { id: "aaj", state: "on", signIn: false };
    expect(around([aaj, { id: "practice", state: "on", signIn: true }, { id: "sql", state: "on", signIn: false }]).slice(1)).toEqual([
      { id: "practice", state: "on", signIn: true },
      { id: "study-plans", state: "on", signIn: true },
    ]);
    expect(around([aaj, { id: "practice", state: "off", signIn: false }])[2]).toEqual({ id: "study-plans", state: "off", signIn: false });
    expect(around([{ id: "study-plans", state: "off", signIn: false }, aaj, { id: "practice", state: "on", signIn: false }]).map((s) => [s.id, s.state])).toEqual([["study-plans", "off"], ["aaj", "on"], ["practice", "on"]]);
  });

  it("puts ML, Web, FDE, LLD and HLD Problems after Problems in a setting saved before them, off until staff turn each on", () => {
    const off = (id: string) => DEFAULT_LEARN_CONFIG.screens.find((s) => s.id === id)!.state;
    expect([off("ml"), off("web"), off("fde"), off("lld"), off("hld")]).toEqual(["off", "off", "off", "off", "off"]);
    const before = LEARN_SCREEN_IDS.filter((id) => id !== "ml" && id !== "web" && id !== "fde" && id !== "lld" && id !== "hld").map((id) => ({ id, state: "on", signIn: false }));
    const read = normalizeLearnConfig({ screens: before }).screens;
    const at = read.findIndex((s) => s.id === "practice");
    expect(read.slice(at, at + 7).map((s) => [s.id, s.state])).toEqual([["practice", "on"], ["ml", "off"], ["web", "off"], ["fde", "off"], ["lld", "off"], ["hld", "off"], ["study-plans", "on"]]);
    // One that says so itself is left alone, wherever it has them.
    const own = [{ id: "web", state: "on", signIn: false }, ...before, { id: "ml", state: "soon", signIn: true }, { id: "fde", state: "on", signIn: false }, { id: "lld", state: "on", signIn: false }, { id: "hld", state: "on", signIn: false }];
    expect(normalizeLearnConfig({ screens: own }).screens).toEqual(own);
    // Saved while LLD Problems was not there yet: it comes right after FDE Problems, wherever that is, and is off.
    expect(normalizeLearnConfig({ screens: own.filter((s) => s.id !== "lld") }).screens).toEqual(own.map((s) => (s.id === "lld" ? { ...s, state: "off" } : s)));
    expect(normalizeLearnConfig({ screens: own.filter((s) => s.id !== "hld") }).screens).toEqual(own.map((s) => (s.id === "hld" ? { ...s, state: "off" } : s)));
  });

  it("puts the leaderboard's page after Contests in a setting saved before it, as Achievements is, and shows it with its feature", () => {
    const saved = [{ id: "aaj", state: "on", signIn: false }, { id: "contests", state: "on", signIn: false }, { id: "help", state: "on", signIn: false }];
    const read = (achievements: string, leaderboard: boolean) => normalizeLearnConfig({ screens: [...saved, { id: "achievements", state: achievements, signIn: true }], features: { leaderboard } });
    expect(read("on", true).screens.slice(1, 4)).toEqual([saved[1], { id: "battles", state: "off", signIn: false }, { id: "leaderboard", state: "on", signIn: true }]);
    expect([leaderboardShows(read("on", true)), leaderboardShows(read("on", false)), leaderboardShows(read("off", true))]).toEqual([true, false, false]);
    expect(normalizeLearnConfig({ screens: [{ id: "leaderboard", state: "off", signIn: false }, ...saved, { id: "achievements", state: "on", signIn: false }] }).screens[0]).toEqual({ id: "leaderboard", state: "off", signIn: false });
  });

  it("puts Battles after Contests, off, in a setting saved before it, and leaves it where staff put it", () => {
    const [aaj, contests] = [{ id: "aaj", state: "on", signIn: false }, { id: "contests", state: "on", signIn: true }];
    expect(normalizeLearnConfig({ screens: [contests, aaj] }).screens.slice(0, 3)).toEqual([contests, { id: "battles", state: "off", signIn: true }, aaj]);
    const own = { id: "battles", state: "on", signIn: false };
    expect(normalizeLearnConfig({ screens: [own, contests, aaj] }).screens.slice(0, 2)).toEqual([own, contests]);
    expect(DEFAULT_LEARN_CONFIG.screens.find((s) => s.id === "battles")!.state).toBe("off");
  });

  it("keeps every feature but those of FEATURES_ON off until staff turn it on: one it does not name is as it starts, one Learn no longer has is dropped", () => {
    expect(Object.keys(DEFAULT_LEARN_CONFIG.features)).toEqual([...LEARN_FEATURE_IDS]);
    expect(LEARN_FEATURE_IDS.filter((id) => DEFAULT_LEARN_CONFIG.features[id])).toEqual(["courseOrder", "planPage", "stageTests"]);
    expect([...FEATURES_ON]).toEqual(["courseOrder", "planPage", "stageTests"]);
    expect(normalizeLearnConfig({ features: { courseOrder: false } }).features).toMatchObject({ courseOrder: false, planPage: true });
    const read = normalizeLearnConfig({ features: { discussion: true, gone: true } });
    expect(read.features).toEqual({ ...DEFAULT_LEARN_CONFIG.features, discussion: true });
    expect(featureOn(read, "discussion")).toBe(true);
    expect(featureOn(read, "leaderboard")).toBe(false);
    expect(learnConfigProblems({ ...DEFAULT_LEARN_CONFIG, features: { leaderboard: "yes" } })).toEqual(["features.leaderboard: on or off"]);
    expect(learnConfigProblems({ ...DEFAULT_LEARN_CONFIG, features: [] })).toEqual(["features: each on or off"]);
    // A wrong one leaves them all as they start.
    expect(normalizeLearnConfig({ features: { discussion: true, leaderboard: "yes" } }).features).toEqual(DEFAULT_LEARN_CONFIG.features);
  });

  it("holds a saved setting to every screen once, whole numbers in bounds, and one screen on", () => {
    expect(learnConfigProblems(null)).toEqual(["The setting is not an object"]);
    const bad = learnConfigProblems({
      launch: "yes",
      screens: [{ id: "aaj", state: "off", signIn: false }, { id: "aaj", state: "maybe", signIn: 1 }, { id: "nope" }],
      freezesPerMonth: 40,
      coins: { ...DEFAULT_COINS, track: 1.5 },
      socialProofFloor: -1,
    });
    expect(bad).toEqual(
      expect.arrayContaining([
        "launch: on or off",
        "screens: aaj is listed twice",
        "screens: aaj is on, soon or off",
        "screens: aaj needs sign-in or not",
        "screens[2]: not a screen of Learn",
        "screens: at least one screen is on",
        "freezesPerMonth: a whole number from 0 to 31",
        "coins.track: a whole number from 0 to 100000",
        "socialProofFloor: a whole number from 0 to 1000000",
      ]),
    );
    expect(bad.some((p) => p.startsWith("screens: plan, "))).toBe(true);
  });

  it("shows a public count only at or above the floor", () => {
    expect(socialProof(49, { socialProofFloor: 50 })).toBeNull();
    expect(socialProof(50, { socialProofFloor: 50 })).toBe(50);
    expect(socialProof(0, { socialProofFloor: 0 })).toBeNull();
  });

  describe("TP1 keys", () => {
    const promo = { id: "plan-card", enabled: true, screen: "plan", title: "Make a plan", body: "Ten minutes a day.", cta: { label: "Start", to: "plan" }, count: "plans" };

    it("defaults to Hinglish reading on, Easy/Medium/Hard, the 17 patterns, no promos or topics, two video hosts, peer solutions off, no support email", () => {
      expect(DEFAULT_LEARN_CONFIG.reading).toEqual({ hinglish: true });
      expect(DEFAULT_LEARN_CONFIG.levelNames).toEqual({ easy: "Easy", medium: "Medium", hard: "Hard" });
      expect(DEFAULT_LEARN_CONFIG.patterns).toBe(DEFAULT_PATTERNS);
      expect(DEFAULT_PATTERNS).toHaveLength(17);
      expect(DEFAULT_LEARN_CONFIG.promos).toEqual([]);
      expect(DEFAULT_LEARN_CONFIG.popularTopics).toEqual([]);
      expect(DEFAULT_LEARN_CONFIG.video.hosts).toEqual(DEFAULT_VIDEO_HOSTS);
      expect(DEFAULT_LEARN_CONFIG.peerSolutions).toBe("off");
      expect(DEFAULT_LEARN_CONFIG.supportEmail).toBeNull();
    });

    it("reads a setting saved before TP1 with the defaults, and is right as it is", () => {
      const before = { launch: true, screens: DEFAULT_LEARN_CONFIG.screens, freezesPerMonth: 2, coins: DEFAULT_COINS, socialProofFloor: 50 };
      expect(learnConfigProblems(before)).toEqual([]);
      expect(normalizeLearnConfig(before)).toEqual(DEFAULT_LEARN_CONFIG);
    });

    it("keeps what a person set right", () => {
      const set = {
        ...DEFAULT_LEARN_CONFIG,
        reading: { hinglish: false },
        levelNames: { easy: "Warm-up", medium: "Steady", hard: "Stretch" },
        patterns: [{ name: "Two pointers", words: ["two-pointers", "two-pointers"] }],
        promos: [promo, { ...promo, id: "solve", cta: null, count: null, body: "" }],
        popularTopics: [{ tag: "dp", label: "Dynamic programming" }],
        video: { hosts: ["www.youtube-nocookie.com"] },
        peerSolutions: "on",
        supportEmail: "help@example.in",
      };
      expect(learnConfigProblems(set)).toEqual([]);
      const read = normalizeLearnConfig(set);
      expect(read.reading.hinglish).toBe(false);
      expect(read.levelNames.hard).toBe("Stretch");
      expect(read.patterns).toEqual([{ name: "Two pointers", words: ["two-pointers"] }]);
      expect(read.promos).toHaveLength(2);
      expect(read.promos[1]!.cta).toBeNull();
      expect(read.popularTopics).toEqual([{ tag: "dp", label: "Dynamic programming" }]);
      expect(read.peerSolutions).toBe("on");
      expect(read.supportEmail).toBe("help@example.in");
    });

    it("names every wrong TP1 key, and reads a wrong one as its default", () => {
      const bad = {
        ...DEFAULT_LEARN_CONFIG,
        reading: { hinglish: "yes" },
        levelNames: { easy: "x".repeat(25), medium: "Same", hard: "same" },
        patterns: [{ name: "", words: ["Two Pointers"] }],
        promos: Array.from({ length: 7 }, (_, i) => ({ ...promo, id: `p${i}` })),
        popularTopics: [{ tag: "dp", label: "" }, { tag: "dp", label: "DP" }],
        video: { hosts: ["https://evil.example"] },
        peerSolutions: "maybe",
        supportEmail: "not an email",
      };
      expect(learnConfigProblems(bad)).toEqual(
        expect.arrayContaining([
          "reading.hinglish: on or off",
          "levelNames.easy: 1 to 24 characters",
          "patterns[0].name: 1 to 40 characters",
          "patterns[0].words: 1 to 40 tag words (a-z, 0-9, -)",
          "promos: a list of at most 6",
          "popularTopics[0].label: 1 to 40 characters",
          "popularTopics: dp is listed twice",
          "video.hosts: at most 10 host names such as www.youtube-nocookie.com",
          "peerSolutions: on or off",
          "supportEmail: an email address, or none",
        ]),
      );
      expect(learnConfigProblems({ ...DEFAULT_LEARN_CONFIG, levelNames: { easy: "A", medium: "B", hard: "b" } })).toEqual(["levelNames: three different names"]);
      const read = normalizeLearnConfig(bad);
      for (const key of ["reading", "levelNames", "patterns", "promos", "popularTopics", "video", "peerSolutions", "supportEmail"] as const) expect(read[key]).toEqual(DEFAULT_LEARN_CONFIG[key]);
    });

    it("holds a promo to a screen of Learn, a Learn address and a real count", () => {
      const problems = (p: object) => learnConfigProblems({ ...DEFAULT_LEARN_CONFIG, promos: [{ ...promo, ...p }] });
      expect(problems({ screen: "nowhere" })).toEqual(["promos[0].screen: a screen of Learn"]);
      for (const to of ["https://example.com", "//example.com", "javascript:alert(1)", "../admin", "Plan"]) expect(problems({ cta: { label: "Go", to } })).toEqual(["promos[0].cta.to: a Learn address such as plan or practice?topic=dp"]);
      for (const to of ["plan", "practice?topic=dp", "course/track-cpp", "sheet/dsa-cp?level=1"]) expect(problems({ cta: { label: "Go", to } })).toEqual([]);
      expect(problems({ count: "online" })).toEqual(["promos[0].count: plans, learners, problemsSolved or none"]);
      expect(problems({ id: "Bad Id" })).toEqual(["promos[0].id: 1 to 40 characters (a-z, 0-9, -)"]);
      expect(learnConfigProblems({ ...DEFAULT_LEARN_CONFIG, promos: [promo, promo] })).toEqual(["promos: plan-card is listed twice"]);
    });

    it("names a problem's level, its patterns and whether a video plays inside Learn", () => {
      expect(levelName("medium", DEFAULT_LEARN_CONFIG)).toBe("Medium");
      expect(levelName("hard", { levelNames: { easy: "A", medium: "B", hard: "C" } })).toBe("C");
      expect(patternsOfTags(["Prefix-Sum", "DP", "arrays"])).toEqual(["Prefix sums", "Dynamic programming"]);
      expect(patternsOfTags(["dp"], [{ name: "Tabulation", words: ["dp"] }])).toEqual(["Tabulation"]);
      expect(videoEmbeddable("https://www.youtube-nocookie.com/embed/abc", DEFAULT_LEARN_CONFIG)).toBe(true);
      expect(videoEmbeddable("https://player.vimeo.com/video/1", DEFAULT_LEARN_CONFIG)).toBe(true);
      expect(videoEmbeddable("http://www.youtube-nocookie.com/embed/abc", DEFAULT_LEARN_CONFIG)).toBe(false);
      expect(videoEmbeddable("https://www.youtube.com/watch?v=abc", DEFAULT_LEARN_CONFIG)).toBe(false);
      expect(videoEmbeddable("https://user@player.vimeo.com/video/1", DEFAULT_LEARN_CONFIG)).toBe(false);
      expect(videoEmbeddable("not a url", DEFAULT_LEARN_CONFIG)).toBe(false);
      // A host the site adds beyond the defaults: the page's CSP has no frame for it, so it opens as a link.
      const more = { video: { hosts: [...DEFAULT_VIDEO_HOSTS, "videos.example.com"] } };
      expect(videoEmbeddable("https://videos.example.com/embed/1", more)).toBe(false);
      expect(videoEmbeddable("https://player.vimeo.com/video/1", more)).toBe(true);
      // A default the site took off does not play inside.
      expect(videoEmbeddable("https://player.vimeo.com/video/1", { video: { hosts: ["www.youtube-nocookie.com"] } })).toBe(false);
    });
  });
});

describe("topicsToRead", () => {
  it("spells the names of the web as they are spelt", () => {
    expect(topicsToRead({ slug: "web-a", tags: ["typescript", "mongodb", "nextjs", "node", "jwt", "css", "status-codes"] }, [])).toEqual(["TypeScript", "MongoDB", "Next.js", "Node.js", "JWT", "CSS", "Status codes"]);
  });
  it("names a problem's topics, staff's patterns first, and never a stage, a type or a language", () => {
    const read = (tags: readonly string[], patterns = DEFAULT_PATTERNS) => topicsToRead({ tags }, patternsOfTags(tags, patterns));
    expect(read(["s1", "arrays", "64-bit", "two-pointers", "java", "long-long"])).toEqual(["Two pointers", "Arrays"]);
    expect(read(["s0", "1-based"])).toEqual([]);
    expect(read(["arrays"], [{ name: "Arrays", words: ["arrays"] }])).toEqual(["Arrays"]);
  });

  it("gives an SQL problem the topics of its own, each once, and its tags where they belong to none", () => {
    expect(topicsToRead({ tags: ["sql", "s2", "joins", "group-by"] }, [])).toEqual(["Joins", "Group by"]);
    expect(topicsToRead({ tags: ["sql", "s2", "my-topic"] }, [])).toEqual(["my-topic"]);
    expect(topicsToRead({ tags: ["joins", "sorting"], languages: ["sql"] }, ["Sorting"])).toEqual(["Joins", "Sorting and limits"]);
    expect(topicsToRead({ tags: ["joins"], languages: ["cpp"] }, [])).toEqual([]);
  });
});
