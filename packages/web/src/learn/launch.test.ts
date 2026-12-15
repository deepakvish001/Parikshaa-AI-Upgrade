import { describe, expect, it } from "vitest";
import type { FlagStore } from "./flag.ts";
import { courseFromAddress, LAUNCH_HOME, LAUNCH_MODE, LAUNCH_SCREENS, langOfCourse, LEARN_FULL_KEY, launchModeOn, launchRoute, launchShows, learnFullOn, placeQuery } from "./launch.ts";
import { routeOf } from "./LearnApp.tsx";
import { COURSE_SCREEN, LEARN_SCREENS, navScreens, screenOfRoute, tabOf } from "./screens.ts";

/**
 * Learn's launch mode (launch.ts): the one switch, the device's `learn_full`
 * choice, which addresses it shows and where it sends the rest.
 */

function memory(start: Record<string, string> = {}): FlagStore & { readonly data: Record<string, string> } {
  const data = { ...start };
  return { data, getItem: (key) => data[key] ?? null, setItem: (key, value) => void (data[key] = value) };
}

describe("the switch", () => {
  it("is on, so the launch preview is what a learner sees", () => {
    expect(LAUNCH_MODE).toBe(true);
    expect(launchModeOn("", memory())).toBe(true);
  });

  it("off, Learn is the full app whatever the device asked", () => {
    expect(launchModeOn("", memory(), false)).toBe(false);
    expect(launchModeOn("?learn_full=0", memory(), false)).toBe(false);
  });
});

describe("?learn_full", () => {
  it("1 shows everything and is kept on the device; 0 goes back", () => {
    const store = memory();
    expect(learnFullOn("?learn_full=1", store)).toBe(true);
    expect(store.data[LEARN_FULL_KEY]).toBe("1");
    // A later page without it keeps the choice.
    expect(launchModeOn("", store)).toBe(false);
    expect(launchModeOn("?learn_v2=1", store)).toBe(false);
    expect(launchModeOn("?learn_full=0", store)).toBe(true);
    expect(store.data[LEARN_FULL_KEY]).toBe("0");
    expect(launchModeOn("", store)).toBe(true);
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
    expect(hidden).toEqual(expect.arrayContaining(["plan", "roadmap", "ai-track", "practice", "sheet", "sql", "aptitude", "potd", "ai-drill", "companies", "experiences", "build", "interview", "revision", "daily", "lists", "notes", "profile"]));
    for (const route of [...hidden, "onboarding", "sheet/dsa", "aptitude/percentages", "aptitude/misses", "problems/hello-name/notes"]) {
      expect(launchShows(route), route).toBe(false);
      expect(launchRoute(route)).toBe("courses");
    }
  });

  it("leaves an address Learn does not have as it is: the reminder email's unsubscribe link, a profile, a referral link", () => {
    for (const path of ["/practice/demo/reminders", "/practice/demo/u/asha", "/practice/demo/plus", "/practice/demo/contests/weekly-12"]) {
      expect(routeOf("demo", path), path).toBeNull();
    }
    expect(launchRoute(null)).toBeNull();
  });
});

describe("the screens it offers", () => {
  it("are Aaj, Courses and Contests (owner, 15 Dec 2026), in that order; the full app's list is every screen, without a course's page", () => {
    expect(LAUNCH_SCREENS).toEqual(["aaj", "courses", "contests"]);
    expect(navScreens(true).map((s) => s.id)).toEqual(["aaj", "courses", "contests"]);
    expect(navScreens(false)).toBe(LEARN_SCREENS);
    expect(LEARN_SCREENS.some((s) => s.id === "course")).toBe(false);
  });

  it("a course's page has an address of its own, under Courses in Seekho", () => {
    expect(screenOfRoute("course")).toBe(COURSE_SCREEN);
    expect(screenOfRoute("course/cpp")).toBe(COURSE_SCREEN);
    expect(COURSE_SCREEN).toMatchObject({ group: "learn", under: "courses" });
    expect(routeOf("demo", "/practice/demo/course/dsa-java")).toBe("course/dsa-java");
    expect(tabOf("course")).toBe("learn");
    expect(tabOf("courses")).toBe("learn");
  });

  it("reads the course a lesson or problem was opened in from the address, and its language from its name", () => {
    expect(courseFromAddress("?track=dsa-cp&course=cpp")).toBe("cpp");
    expect(courseFromAddress("?course=dsa-java")).toBe("dsa-java");
    for (const bad of ["", "?course=", "?course=C%2B%2B", "?course=-cpp", `?course=${"a".repeat(42)}`]) expect(courseFromAddress(bad), bad).toBeNull();
    expect([langOfCourse("cpp"), langOfCourse("track-java"), langOfCourse("cp-cpp"), langOfCourse("javascript"), langOfCourse("dsa"), langOfCourse(null)]).toEqual(["cpp", "java", "cpp", null, null, null]);
  });

  it("keeps only the sheet and the course in a way back, never the staff flags the device keeps", () => {
    expect(placeQuery("?learn_v2=1&learn_full=1")).toBe("");
    expect(placeQuery("")).toBe("");
    expect(placeQuery("?learn_full=1&track=dsa-cp&course=cpp&learn_v2=1")).toBe("?track=dsa-cp&course=cpp");
    expect(placeQuery("?course=java&off=tok_123")).toBe("?course=java");
  });
});
