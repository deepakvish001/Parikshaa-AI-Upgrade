import { describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, LEARN_SCREEN_IDS, type LearnConfig } from "@parikshaa/core/browser";
import type { FlagStore } from "./flag.ts";
import { courseFromAddress, deviceConfig, FULL_CONFIG, homeOf, LAUNCH_HOME, LAUNCH_SCREENS, langOfCourse, LEARN_FULL_KEY, launchRoute, launchShows, learnFullOn, placeQuery, routeSetting } from "./launch.ts";
import { routeOf } from "./LearnApp.tsx";
import { COURSE_SCREEN, LEARN_SCREENS, navScreens, screenOfRoute, tabOf } from "./screens.ts";

/**
 * Learn's launch mode (launch.ts): Learn's settings (migration 0097) and their default, the device's `learn_full`
 * choice, which addresses they show and where they send the rest.
 */

function memory(start: Record<string, string> = {}): FlagStore & { readonly data: Record<string, string> } {
  const data = { ...start };
  return { data, getItem: (key) => data[key] ?? null, setItem: (key, value) => void (data[key] = value) };
}

const set = (config: LearnConfig, id: string, state: "on" | "off" | "soon"): LearnConfig => ({ ...config, screens: config.screens.map((s) => (s.id === id ? { ...s, state } : s)) });

describe("the settings", () => {
  it("default to launch mode, so the launch preview is what a learner sees", () => {
    expect(DEFAULT_LEARN_CONFIG.launch).toBe(true);
    expect(deviceConfig(DEFAULT_LEARN_CONFIG, "", memory())).toBe(DEFAULT_LEARN_CONFIG);
  });

  it("every screen on and no launch shell is the full app; the device's choice does not narrow it", () => {
    expect(FULL_CONFIG.launch).toBe(false);
    expect(FULL_CONFIG.screens.map((s) => s.id)).toEqual([...LEARN_SCREEN_IDS]);
    expect(deviceConfig(FULL_CONFIG, "?learn_full=0", memory())).toBe(FULL_CONFIG);
    for (const route of ["plan", "sheet/dsa", "aptitude/misses", "onboarding", "profile"]) expect(launchRoute(route, FULL_CONFIG)).toBe(route);
  });

  it("a screen turned on opens, one marked Soon is shown (its page says so), one off goes home", () => {
    const config = set(set(DEFAULT_LEARN_CONFIG, "plan", "on"), "sheet", "soon");
    expect(launchRoute("plan", config)).toBe("plan");
    expect(launchRoute("onboarding", config)).toBe("onboarding");
    expect(launchRoute("sheet", config)).toBe("sheet");
    expect(launchRoute("sheet/dsa", config)).toBe("sheet/dsa");
    expect(launchRoute("revision", config)).toBe("courses");
    // Soon is not on: onboarding makes a plan only while the plan is on.
    expect(launchRoute("onboarding", set(DEFAULT_LEARN_CONFIG, "plan", "soon"))).toBe("courses");
  });

  it("(TP1) opens a hub's address while Roadmaps is on, and sends it home while it is off", () => {
    expect(launchRoute("roadmap/learn")).toBe("courses");
    const on = set(DEFAULT_LEARN_CONFIG, "roadmap", "on");
    expect(launchRoute("roadmap", on)).toBe("roadmap");
    expect(launchRoute("roadmap/learn", on)).toBe("roadmap/learn");
    expect(screenOfRoute("roadmap/learn")?.id).toBe("roadmap");
  });

  it("opens a sheet's address while Study plans is on, for a plan's page is one; the bare sheet stays with its own screen", () => {
    const on = set(DEFAULT_LEARN_CONFIG, "study-plans", "on");
    expect(launchRoute("study-plans")).toBe("courses");
    expect([launchRoute("study-plans", on), launchRoute("sheet/first-fifty", on), launchRoute("sheet", on)]).toEqual(["study-plans", "sheet/first-fifty", "courses"]);
    expect(routeSetting(on, "sheet/first-fifty")?.id).toBe("study-plans");
    expect(routeSetting(set(on, "sheet", "on"), "sheet/first-fifty")?.id).toBe("sheet");
    expect(routeSetting(set(DEFAULT_LEARN_CONFIG, "sheet", "soon"), "sheet/dsa")).toMatchObject({ id: "sheet", state: "soon" });
  });

  it("home is Courses in the launch shell and Aaj out of it, while that is on; else the first screen on", () => {
    expect(homeOf(DEFAULT_LEARN_CONFIG)).toBe("courses");
    expect(homeOf({ ...DEFAULT_LEARN_CONFIG, launch: false })).toBe("aaj");
    expect(homeOf(set(DEFAULT_LEARN_CONFIG, "courses", "off"))).toBe("aaj");
    expect(homeOf(set(set({ ...DEFAULT_LEARN_CONFIG, launch: false }, "aaj", "off"), "courses", "soon"))).toBe("contests");
    expect(launchRoute("plan", set(DEFAULT_LEARN_CONFIG, "courses", "off"))).toBe("aaj");
  });
});

describe("?learn_full", () => {
  it("1 shows everything and is kept on the device; 0 goes back", () => {
    const store = memory();
    expect(learnFullOn("?learn_full=1", store)).toBe(true);
    expect(store.data[LEARN_FULL_KEY]).toBe("1");
    // A later page without it keeps the choice.
    expect(deviceConfig(DEFAULT_LEARN_CONFIG, "", store)).toBe(FULL_CONFIG);
    expect(deviceConfig(DEFAULT_LEARN_CONFIG, "?learn_v2=1", store)).toBe(FULL_CONFIG);
    expect(deviceConfig(DEFAULT_LEARN_CONFIG, "?learn_full=0", store)).toBe(DEFAULT_LEARN_CONFIG);
    expect(store.data[LEARN_FULL_KEY]).toBe("0");
    expect(deviceConfig(DEFAULT_LEARN_CONFIG, "", store)).toBe(DEFAULT_LEARN_CONFIG);
  });

  it("ignores any other value, and storage that is missing or refuses", () => {
    expect(learnFullOn("?learn_full=yes", memory())).toBe(false);
    expect(learnFullOn("?learn_full=1", null)).toBe(true);
    const refusing: FlagStore = {
      getItem: () => {
        throw new Error("private mode");
      },
      setItem: () => {
        throw new Error("private mode");
      },
    };
    expect(learnFullOn("?learn_full=1", refusing)).toBe(true);
    expect(learnFullOn("", refusing)).toBe(false);
  });
});

describe("the addresses", () => {
  it("shows Aaj, Courses, Contests, a course, a lesson, a problem's workspace and its editorial, and signing in and up", () => {
    for (const route of ["aaj", "courses", "contests", "course", "course/cpp", "course/track-java", "lessons/what-is-a-program", "problems/hello-name", "problems/hello-name/editorial", "signin", "signup"]) {
      expect(launchShows(route), route).toBe(true);
      expect(launchRoute(route)).toBe(route);
    }
  });

  it("sends every other screen, their sub-addresses and onboarding to the Courses page", () => {
    expect(LAUNCH_HOME).toBe("courses");
    const hidden = LEARN_SCREENS.map((s) => s.id).filter((id) => !LAUNCH_SCREENS.includes(id));
    expect(hidden).not.toContain("contests");
    expect(hidden).toEqual(expect.arrayContaining(["plan", "roadmap", "ai-track", "practice", "sheet", "sql", "aptitude", "potd", "companies", "experiences", "build", "interview", "revision", "daily", "lists", "notes", "profile"]));
    for (const route of [...hidden, "onboarding", "sheet/dsa", "aptitude/percentages", "aptitude/misses", "problems/hello-name/notes"]) {
      expect(launchShows(route), route).toBe(false);
      expect(launchRoute(route)).toBe("courses");
    }
  });

  it("has the older site's addresses too: a mail's stop link whatever is on, a profile, a contest, a referral's page", () => {
    expect(["reminders", "u/asha", "contests/weekly-12", "plus"].map((path) => routeOf("demo", `/practice/demo/${path}`))).toEqual(["reminders", "profile/asha", "contests/weekly-12", "pricing"]);
    expect(launchRoute("reminders")).toBe("reminders");
    expect(routeOf("demo", "/practice/demo/no-such-page")).toBeNull();
    // What coins buy is on no other page: hidden, it goes home.
    expect([launchRoute("achievements/rewards/coins"), launchRoute("achievements/rewards/coins", FULL_CONFIG), launchRoute("help/a")]).toEqual([LAUNCH_HOME, "achievements/rewards/coins", null]);
    expect(launchRoute(null)).toBeNull();
  });
});

/** Every screen with a page: the Leaderboard's is there while its feature is on. */
const WITH_BOARD: LearnConfig = { ...FULL_CONFIG, features: { ...FULL_CONFIG.features, leaderboard: true } };

describe("the screens it offers", () => {
  it("are Aaj, Courses and Contests (owner, 15 Dec 2026), in that order; the full app's list is every screen, without a course's page", () => {
    expect(LAUNCH_SCREENS).toEqual(["aaj", "courses", "contests"]);
    expect(navScreens(DEFAULT_LEARN_CONFIG).map((s) => s.id)).toEqual(["aaj", "courses", "contests"]);
    expect(navScreens(WITH_BOARD)).toEqual(LEARN_SCREENS);
    expect(navScreens(FULL_CONFIG)).toEqual(LEARN_SCREENS.filter((s) => s.id !== "leaderboard"));
    expect(LEARN_SCREENS.some((s) => s.id === "course")).toBe(false);
  });

  it("follow the settings' order, and carry the Soon mark", () => {
    const config: LearnConfig = { ...DEFAULT_LEARN_CONFIG, screens: [{ id: "contests", state: "on", signIn: false }, { id: "plan", state: "soon", signIn: true }, ...DEFAULT_LEARN_CONFIG.screens.filter((s) => s.id !== "contests" && s.id !== "plan")] };
    expect(navScreens(config).map((s) => [s.id, s.soon === true])).toEqual([["contests", false], ["plan", true], ["aaj", false], ["courses", false]]);
  });

  it("stand in the side bar's own order on a site whose settings were saved before the newer screens came: nobody moved those", () => {
    const later = ["core-cs", "blog", "achievements", "ide", "hall-of-fame", "pricing", "referral", "help", "saved-code", "reports", "posts", "account"];
    const saved = [...LEARN_SCREEN_IDS.filter((id) => !later.includes(id)), ...later] as (typeof LEARN_SCREEN_IDS)[number][];
    const of = (ids: typeof saved): LearnConfig => ({ ...WITH_BOARD, screens: ids.map((id) => ({ id, state: "on", signIn: false })) });
    expect(navScreens(of(saved))).toEqual(LEARN_SCREENS);
    // One of them moved by staff is a move like any other.
    const moved = ["blog", ...saved.filter((id) => id !== "blog")] as typeof saved;
    expect(navScreens(of(moved)).map((s) => s.id)).toEqual(moved);
  });

  it("are Learn's own: core's list has the same screens, and the side bar has its own order until staff change it", () => {
    expect([...LEARN_SCREEN_IDS].sort()).toEqual(LEARN_SCREENS.map((s) => s.id as string).sort());
  });

  it("has ML, Web, FDE, LLD and HLD Problems after DSA's, and a problem's workspace and editorial under the page its problem is on", () => {
    expect(LEARN_SCREENS.map((s) => s.id).slice(2, 8)).toEqual(["practice", "ml", "web", "fde", "lld", "hld"]);
    expect(["practice", "ml", "web", "fde", "lld", "hld"].map((id) => screenOfRoute(id)?.title[0])).toEqual(["DSA Problems", "ML Problems", "Web Problems", "FDE Problems", "LLD Problems", "HLD Problems"]);
    const under = (slug: string) => [`problems/${slug}`, `problems/${slug}/editorial`].map((route) => screenOfRoute(route)?.under);
    expect([under("two-sum"), under("ml-dot-product"), under("web-login-form"), under("fde-courier"), under("lld-parking-lot"), under("hld-short-links")]).toEqual([["practice", "practice"], ["ml", "ml"], ["web", "web"], ["fde", "fde"], ["lld", "lld"], ["hld", "hld"]]);
    // Off until staff turn them on: their addresses go home, and nothing offers them.
    expect([launchRoute("ml"), launchRoute("web"), launchRoute("fde"), launchRoute("lld"), launchRoute("hld")]).toEqual([LAUNCH_HOME, LAUNCH_HOME, LAUNCH_HOME, LAUNCH_HOME, LAUNCH_HOME]);
    expect(navScreens(DEFAULT_LEARN_CONFIG).some((s) => s.id === "ml" || s.id === "web" || s.id === "fde" || s.id === "lld" || s.id === "hld")).toBe(false);
  });

  it("a course's page has an address of its own, under Courses", () => {
    expect(screenOfRoute("course")).toBe(COURSE_SCREEN);
    expect(screenOfRoute("course/cpp")).toBe(COURSE_SCREEN);
    expect(COURSE_SCREEN).toMatchObject({ group: "main", under: "courses" });
    expect(routeOf("demo", "/practice/demo/course/dsa-java")).toBe("course/dsa-java");
    expect(tabOf("course")).toBe("courses");
    expect(tabOf("courses")).toBe("courses");
  });

  it("reads the course a lesson or problem was opened in from the address, and its language from its name", () => {
    expect(courseFromAddress("?track=dsa-cp&course=cpp")).toBe("cpp");
    expect(courseFromAddress("?course=dsa-java")).toBe("dsa-java");
    for (const bad of ["", "?course=", "?course=C%2B%2B", "?course=-cpp", `?course=${"a".repeat(42)}`]) expect(courseFromAddress(bad), bad).toBeNull();
    expect([langOfCourse("cpp"), langOfCourse("track-java"), langOfCourse("cp-cpp"), langOfCourse("learn-javascript"), langOfCourse("learn-c"), langOfCourse("dsa"), langOfCourse(null)]).toEqual(["cpp", "java", "cpp", "javascript", "c", null, null]);
  });

  it("keeps only the sheet and the course in a way back, never the staff flags the device keeps", () => {
    expect(placeQuery("?learn_v2=1&learn_full=1")).toBe("");
    expect(placeQuery("")).toBe("");
    expect(placeQuery("?learn_full=1&track=dsa-cp&course=cpp&learn_v2=1")).toBe("?track=dsa-cp&course=cpp");
    expect(placeQuery("?course=java&off=tok_123")).toBe("?course=java");
  });
});
