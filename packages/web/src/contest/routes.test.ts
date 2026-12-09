import { afterEach, describe, expect, it } from "vitest";
import { contestRouteOf, handOffPending, isContestPath, keepReturn, returnKey, safeReturn, takeHandOff } from "./routes.ts";

/**
 * The contest app's addresses (CONTEST.md §3.1), and the hand-off back from Google's sign-in (§2.1 step 2): the session
 * comes back to the site's root, and the contest page kept before leaving is where the learner lands, signed in.
 */

afterEach(() => {
  sessionStorage.clear();
  window.history.replaceState(null, "", "/");
});

describe("a contest's addresses", () => {
  it("names each page, and nothing else", () => {
    expect(contestRouteOf("demo", "/practice/demo/contest")).toEqual({ screen: "list" });
    expect(contestRouteOf("demo", "/practice/demo/contest/")).toEqual({ screen: "list" });
    expect(contestRouteOf("demo", "/practice/demo/contest/weekly-13")).toEqual({ screen: "brief", slug: "weekly-13" });
    expect(contestRouteOf("demo", "/practice/demo/contest/weekly-13/check")).toEqual({ screen: "check", slug: "weekly-13" });
    expect(contestRouteOf("demo", "/practice/demo/contest/weekly-13/live")).toEqual({ screen: "live", slug: "weekly-13" });
    expect(contestRouteOf("demo", "/practice/demo/contest/weekly-13/board")).toEqual({ screen: "board", slug: "weekly-13" });
    expect(contestRouteOf("demo", "/practice/demo/contest/weekly-13/result")).toEqual({ screen: "result", slug: "weekly-13" });
    expect(contestRouteOf("demo", "/practice/demo/contest/weekly-13/integrity/case_9X")).toEqual({ screen: "case", slug: "weekly-13", caseId: "case_9X" });
    expect(contestRouteOf("demo", "/practice/demo/contest/guardian/gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys1")).toEqual({ screen: "guardian", token: "gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys1" });
    // A contest may still be called "guardian".
    expect(contestRouteOf("demo", "/practice/demo/contest/guardian")).toEqual({ screen: "brief", slug: "guardian" });
    expect(contestRouteOf("demo", "/practice/demo/contest/guardian/live")).toEqual({ screen: "live", slug: "guardian" });
    expect(contestRouteOf("demo", "/practice/demo/contest/Weekly")).toBeNull();
    expect(contestRouteOf("demo", "/practice/demo/contest/weekly-13/nope")).toBeNull();
    expect(contestRouteOf("demo", "/practice/other/contest")).toBeNull();
  });

  it("claims only its own part of the site: Learn keeps the rest, and practice contests stay Learn's", () => {
    expect(isContestPath("demo", "/practice/demo/contest/weekly-13")).toBe(true);
    expect(isContestPath("demo", "/practice/demo/contest/guardian/x")).toBe(true);
    expect(isContestPath("demo", "/practice/demo")).toBe(false);
    expect(isContestPath("demo", "/practice/demo/contests")).toBe(false);
    expect(isContestPath("demo", "/practice/demo/problems/pair-sum")).toBe(false);
  });

  it("comes back only to one of its own pages on this site", () => {
    expect(safeReturn("demo", "/practice/demo/contest/weekly-13")).toBe(true);
    expect(safeReturn("demo", "/practice/demo/contest/weekly-13?x=1")).toBe(false);
    expect(safeReturn("demo", "//evil.example/practice/demo/contest")).toBe(false);
    expect(safeReturn("demo", "/practice/other/contest/weekly-13")).toBe(false);
    expect(safeReturn("demo", "/practice/demo/aaj")).toBe(false);
    expect(safeReturn("demo", null)).toBe(false);
  });
});

describe("the hand-off from Google's sign-in", () => {
  it("takes the session at the site's root back to the brief, and leaves nothing behind", () => {
    keepReturn("demo", "/practice/demo/contest/weekly-13");
    window.history.replaceState(null, "", "/practice/demo#session=pl_fresh");
    expect(handOffPending("demo")).toBe(true);
    expect(takeHandOff("demo")).toEqual({ session: "pl_fresh", path: "/practice/demo/contest/weekly-13" });
    expect(window.location.pathname).toBe("/practice/demo/contest/weekly-13");
    expect(window.location.hash).toBe("");
    expect(sessionStorage.getItem(returnKey("demo"))).toBeNull();
    expect(takeHandOff("demo")).toBeNull();
  });

  it("brings a failed sign-in back to the brief, saying so", () => {
    keepReturn("demo", "/practice/demo/contest/weekly-13");
    window.history.replaceState(null, "", "/practice/demo?signin_error=sign_in_failed");
    expect(takeHandOff("demo")).toEqual({ session: null, path: "/practice/demo/contest/weekly-13?signin_error=sign_in_failed" });
    expect(window.location.search).toBe("?signin_error=sign_in_failed");
  });

  it("is Learn's when nothing was kept, when it lands anywhere but the root, or when what was kept is not a contest page", () => {
    window.history.replaceState(null, "", "/practice/demo#session=pl_fresh");
    expect(handOffPending("demo")).toBe(false);
    keepReturn("demo", "/practice/demo/contest/weekly-13");
    window.history.replaceState(null, "", "/practice/demo/aaj#session=pl_fresh");
    expect(handOffPending("demo")).toBe(false);
    sessionStorage.setItem(returnKey("demo"), "/practice/demo/aaj");
    window.history.replaceState(null, "", "/practice/demo#session=pl_fresh");
    expect(handOffPending("demo")).toBe(false);
  });

  it("keeps nothing that is not one of its pages", () => {
    keepReturn("demo", "/practice/demo/settings");
    expect(sessionStorage.getItem(returnKey("demo"))).toBeNull();
  });
});
