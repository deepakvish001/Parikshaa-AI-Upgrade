import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, LEARN_FEATURE_IDS, type LearnConfig } from "@parikshaa/core/browser";
import { safeNext } from "./data.tsx";
import { fakeApi, renderLearn, SESSION } from "./fake-api.tsx";
import { lanePage } from "./lane-pages.tsx";
import { FULL_CONFIG, launchRoute } from "./launch.ts";
import { routeOf } from "./LearnApp.tsx";
import { screenOfRoute } from "./screens.ts";

/** TP2 to TP8's seam (docs/learn/launch/tp-all/SEAM.md): the lanes' pages, their addresses, and the slots in shared pages. */

/** The screens the lanes brought, or took over from a placeholder. */
const LANE_SCREENS = ["core-cs", "blog", "companies", "experiences", "profile", "achievements", "ide", "hall-of-fame", "pricing", "referral", "help", "saved-code", "reports", "posts", "account"] as const;

const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);

async function serious(container: Element): Promise<string[]> {
  // jsdom lays nothing out: colour and target size are the browser check's (LearnApp.test.tsx).
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  at("");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  // A wide page: the side bar with its names.
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  fakeApi();
});
afterEach(() => vi.unstubAllGlobals());

describe("the lanes' screens", () => {
  it("are off by default, with every feature but the three that start on, and each has a page", () => {
    for (const id of LANE_SCREENS) {
      expect(DEFAULT_LEARN_CONFIG.screens.find((s) => s.id === id)?.state, id).toBe("off");
      expect(launchRoute(id), id).toBe("courses");
      expect(lanePage(id), id).not.toBeNull();
    }
    for (const id of LEARN_FEATURE_IDS) expect(DEFAULT_LEARN_CONFIG.features[id], id).toBe(["courseOrder", "planPage", "stageTests"].includes(id));
    expect(lanePage("practice")).toBeNull();
    expect(lanePage("aaj")).toBeNull();
  });

  it("have addresses below them, one or two parts, which open once the screen is on; off, they stay the current site's", () => {
    for (const route of ["achievements/rewards", "companies/infosys/30-days", "help/cannot-run-code", "aptitude/ages/set-1", "plan/new"]) {
      expect(routeOf("demo", `/practice/demo/${route}`), route).toBe(route);
      // Below Achievements the current site has nothing to offer (what coins buy is Learn's page alone): it goes home.
      expect(launchRoute(route), route).toBe(route.startsWith("achievements/") ? "courses" : null);
      expect(launchRoute(route, FULL_CONFIG), route).toBe(route);
      expect(screenOfRoute(route)?.id, route).toBe(route.split("/")[0]);
      expect(safeNext(route), route).toBe(route);
    }
    // The leaderboard's old address, a tab of Achievements, is its own page's; that page is shut on a site without the board.
    expect(routeOf("demo", "/practice/demo/achievements/leaderboard")).toBe("leaderboard");
    expect(launchRoute("leaderboard")).toBe("courses");
    for (const route of ["achievements/", "achievements/a/b/c", "achievements/A", "contests/weekly-12", "help/../courses"]) {
      expect(routeOf("demo", `/practice/demo/${route}`.replace(/\/$/, "//x")), route).toBeNull();
    }
    // A topic was the shell's own before the lanes: hidden, it goes home as it did.
    expect(launchRoute("aptitude/ages")).toBe("courses");
  });

  it("say they are not built yet, under their own name", async () => {
    at("/ide");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Code editor" })).toBeInTheDocument();
  });

  it("open from the ⋯ menu and the side bar in launch mode while they are on", async () => {
    const api = fakeApi();
    const config: LearnConfig = { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "account" || s.id === "help" ? { ...s, state: "on" } : s)) };
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: config });
    renderLearn(undefined, { launch: "switch" });
    const nav = screen.getByRole("navigation", { name: "Learn menu" });
    await waitFor(() => expect(within(nav).getByRole("link", { name: "Settings" })).toHaveAttribute("href", "/practice/demo/account"));
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    await userEvent.click(within(screen.getByRole("menu")).getByRole("menuitem", { name: "Help" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Help" })).toBeInTheDocument();
  });
});

describe("the side bar's folding groups", () => {
  it("fold away and stay folded on this device, never over the screen on show", async () => {
    at("/notes");
    const { unmount } = renderLearn();
    const nav = screen.getByRole("navigation", { name: "Learn menu" });
    // Notes is one of More's: folded by the learner or not, the group shows while its screen does.
    const more = within(nav).getByRole("button", { name: "More" });
    expect(more).toHaveAttribute("aria-expanded", "true");
    expect(within(nav).getByRole("link", { name: "Notes" })).toHaveAttribute("aria-current", "page");
    await userEvent.click(within(nav).getByRole("link", { name: "Courses" }));
    expect(more).toHaveAttribute("aria-expanded", "false");
    expect(within(nav).queryByRole("link", { name: "Notes" })).toBeNull();
    await userEvent.click(more);
    expect(within(nav).getByRole("link", { name: "Notes" })).toBeInTheDocument();
    unmount();
    renderLearn();
    expect(within(screen.getByRole("navigation", { name: "Learn menu" })).getByRole("button", { name: "More" })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("the slots", () => {
  it("show a tab in Achievements only while its feature is on, each with an address", async () => {
    at("/achievements/rewards");
    const { unmount } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Achievements" })).toBeInTheDocument();
    expect(screen.queryByRole("tab")).toBeNull();
    unmount();
    const { container } = renderLearn(undefined, { features: ["rewards"] });
    const tabs = await screen.findAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent)).toEqual(["Badges", "Rewards"]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    await userEvent.click(tabs[0]!);
    expect(window.location.pathname).toBe("/practice/demo/achievements/badges");
    await screen.findByRole("tab", { name: "Badges", selected: true });
    expect(await serious(container)).toEqual([]);
  });

  it("give a problem its Discussion tab only while discussion is on", async () => {
    at("/problems/two-sum");
    const { unmount } = renderLearn();
    await screen.findByRole("tab", { name: "Editorial" });
    expect(screen.queryByRole("tab", { name: "Discussion" })).toBeNull();
    unmount();
    renderLearn(undefined, { features: ["discussion"] });
    const tab = await screen.findByRole("tab", { name: "Discussion" });
    await userEvent.click(tab);
    expect(tab).toHaveAttribute("aria-selected", "true");
  });
});
