import { describe, expect, it } from "vitest";
import type { FlagStore } from "./flag.ts";
import { LAUNCH_MODE, LAUNCH_SCREENS, LEARN_FULL_KEY, launchModeOn, launchRoute, launchShows, learnFullOn } from "./launch.ts";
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
  it("shows Aaj, the course, a lesson, a problem's workspace and signing in and up", () => {
    for (const route of ["aaj", "course", "lessons/what-is-a-program", "problems/hello-name", "signin", "signup"]) {
      expect(launchShows(route), route).toBe(true);
      expect(launchRoute(route)).toBe(route);
    }
  });

  it("sends every other screen, their sub-addresses and onboarding to the course", () => {
    const hidden = LEARN_SCREENS.map((s) => s.id).filter((id) => id !== "aaj");
    expect(hidden).toEqual(expect.arrayContaining(["plan", "roadmap", "ai-track", "sheet", "sql", "aptitude", "potd", "ai-drill", "contests", "companies", "experiences", "build", "interview", "revision", "daily", "lists", "notes", "profile"]));
    for (const route of [...hidden, "onboarding", "sheet/dsa", "aptitude/percentages", "aptitude/misses"]) {
      expect(launchShows(route), route).toBe(false);
      expect(launchRoute(route)).toBe("course");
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
  it("are Aaj and the course, in that order; the full app's list is every screen, without the course", () => {
    expect(LAUNCH_SCREENS).toEqual(["aaj", "course"]);
    expect(navScreens(true).map((s) => s.id)).toEqual(["aaj", "course"]);
    expect(navScreens(false)).toBe(LEARN_SCREENS);
    expect(LEARN_SCREENS.some((s) => s.id === "course")).toBe(false);
  });

  it("the course has an address and a tab of its own, in Seekho", () => {
    expect(screenOfRoute("course")).toBe(COURSE_SCREEN);
    expect(COURSE_SCREEN.group).toBe("learn");
    expect(tabOf("course")).toBe("learn");
  });
});
