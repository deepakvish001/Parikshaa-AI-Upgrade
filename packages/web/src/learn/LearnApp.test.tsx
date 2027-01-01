import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, PLUS_SOON, renderLearn, SESSION } from "./fake-api.tsx";
import { routeOf } from "./LearnApp.tsx";
import { findScreens } from "./search.tsx";
import { LEARN_GROUPS, LEARN_SCREENS } from "./screens.ts";
import { D, T, pick } from "./text.ts";

/**
 * Learn v2's shell (K1-3) does what DESIGN-SYSTEM §7 and §9 ask, in English
 * only (tracker row 142u: no language in its menu, the app's language does not
 * reach it), and axe finds nothing in it.
 *
 * axe runs the WCAG 2.0–2.2 A and AA rules. Two need a laid-out page, which
 * jsdom does not have, so they are off here and left to the browser check
 * (e2e learn-shell.spec.ts, @axe-core/playwright): colour-contrast and
 * target-size (learn.css gives every control 40 px on a phone).
 */
async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** jsdom has no matchMedia; this one answers by a rule that a test can change. */
function mockMedia(initial: (query: string) => boolean) {
  let matches = initial;
  const listeners = new Set<() => void>();
  window.matchMedia = vi.fn((query: string) => ({
    matches: matches(query),
    media: query,
    onchange: null,
    addEventListener: (_: string, fn: () => void) => listeners.add(fn),
    removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
  return {
    set(next: (query: string) => boolean) {
      matches = next;
      act(() => listeners.forEach((fn) => fn()));
    },
  };
}
const wide = () => false;
const narrow = (query: string) => query === "(max-width: 1180px)";
const phone = (query: string) => query === "(max-width: 860px)" || query === "(max-width: 1180px)";

const SITE = "demo";
const at = (path: string) => window.history.replaceState(null, "", path);
const en = (tri: readonly [string]) => tri[0];

beforeEach(() => {
  localStorage.clear();
  at(`/practice/${SITE}`);
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  mockMedia(wide);
  // A signed-in learner's day (fake-api.tsx), in their evening: only Aaj's greeting reads the clock.
  localStorage.setItem(SESSION, "pl_good");
  // "More" is shut until it is opened (its own test); open here, so that every screen is there to look at.
  localStorage.setItem("parikshaa.learn.folded", "");
  fakeApi();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 9, 27, 19, 0));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  // @ts-expect-error jsdom has none; each test sets its own.
  delete window.matchMedia;
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.lang = "";
});

const sideNav = () => screen.getByRole("navigation", { name: en(T.nav) });
/** The bar round it, with the name: it is what turns small. */
const sideBar = () => sideNav().parentElement!;
const menuItems = () => [...screen.getByRole("menu").querySelectorAll<HTMLElement>('[role="menuitem"], [role="menuitemradio"]')];

describe("addresses", () => {
  it("map to a screen, the site's root to Aaj, anything else to nothing", () => {
    expect(routeOf(SITE, "/practice/demo")).toBe("aaj");
    expect(routeOf(SITE, "/practice/demo/")).toBe("aaj");
    expect(routeOf(SITE, "/practice/demo/sql")).toBe("sql");
    expect(routeOf(SITE, "/practice/demo/sql/")).toBe("sql");
    // A problem opens its workspace (K2-5), and a practice contest its page (LearnRound.tsx).
    expect(routeOf(SITE, "/practice/demo/problems/two-sum")).toBe("problems/two-sum");
    expect(routeOf(SITE, "/practice/demo/contests/weekly-12")).toBe("contests/weekly-12");
    expect(routeOf(SITE, "/practice/demo/no-such-page")).toBeNull();
    expect(routeOf(SITE, "/practice/demo-2/sql")).toBeNull();
    // A hub of the catalog (TP1): `roadmap/<hub>`, under Roadmaps.
    expect(routeOf(SITE, "/practice/demo/roadmap/learn")).toBe("roadmap/learn");
  });
});

describe("the words", () => {
  it("has every shell text and every screen in English only, with no Devanagari (owner, 16 Dec 2026)", () => {
    for (const tri of [...Object.values(T), ...LEARN_GROUPS.map((g) => g.name), ...LEARN_SCREENS.flatMap((s) => [s.title, s.desc])]) {
      expect(tri).toHaveLength(1);
      expect(tri[0].trim()).not.toBe("");
      expect(tri[0]).not.toMatch(/[\u0900-\u097F]/);
    }
  });

  it("reads a Tri's English text (tracker row 142u)", () => {
    expect(pick(T.more)).toBe("More");
  });
});

/** The screens the menu lists here: the Leaderboard's own switch is off in these tests, and its screen goes with it. */
const SHOWN = LEARN_SCREENS.filter((s) => s.id !== "leaderboard");

describe("Learn v2's shell", () => {
  it("has its landmarks, a skip link, and Aaj on the learner's day at the site's root", async () => {
    renderLearn();
    expect(sideNav()).toBeInTheDocument();
    expect(screen.getByRole("banner")).toBeInTheDocument();
    const main = screen.getByRole("main");
    expect(await screen.findByRole("complementary", { name: "Beside your day" })).toBeInTheDocument();
    // A screen has its own heading; only a page under one says where it is.
    expect(screen.queryByRole("navigation", { name: en(T.breadcrumb) })).not.toBeInTheDocument();

    const skip = screen.getByRole("link", { name: en(T.skip) });
    expect(skip).toHaveAttribute("href", "#ln-main");
    await userEvent.click(skip);
    expect(main).toHaveFocus();

    await screen.findByRole("region", { name: "Pair with target sum" });
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Tuesday, 27 October");
    expect(screen.getByText(/left today, about \d+ minutes/)).toBeInTheDocument();
    expect(document.title).toBe("Today · Parikshaa Learn");
  });

  it("lists every screen in its group, each a link to its own address, Aaj current", () => {
    renderLearn();
    const nav = sideNav();
    for (const group of LEARN_GROUPS) {
      const list = within(nav).getByRole("list", { name: en(group.name) });
      const names = within(list)
        .getAllByRole("link")
        .map((link) => link.textContent);
      expect(names).toEqual(SHOWN.filter((s) => s.group === group.id).map((s) => en(s.title)));
    }
    for (const s of SHOWN) {
      expect(within(nav).getByRole("link", { name: en(s.title) })).toHaveAttribute("href", `/practice/${SITE}/${s.id}`);
    }
    expect(within(nav).getByRole("link", { name: "Today" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getAllByRole("link", { current: "page" })).toHaveLength(1);
  });

  it("goes to a screen in the page: its placeholder, its address, the focus on the new content; back works", async () => {
    renderLearn();
    await userEvent.click(within(sideNav()).getByRole("link", { name: "Roadmap" }));
    expect(window.location.pathname).toBe(`/practice/${SITE}/roadmap`);
    // Roadmaps is the hub's own chunk (LearnHub.tsx; TP1 L2a): the catalog's first hub, under the screen's own name.
    expect(await screen.findByRole("heading", { level: 1, name: "Roadmap" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveFocus();
    expect(within(sideNav()).getByRole("link", { name: "Roadmap" })).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("complementary", { name: "Beside your day" })).not.toBeInTheDocument();
    expect(document.title).toBe("Roadmap · Parikshaa Learn");

    window.history.pushState(null, "", `/practice/${SITE}/jobs`);
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(screen.getByRole("heading", { level: 1, name: "Jobs & resume" })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("link", { name: en(T.toToday) }));
    expect(await screen.findByRole("heading", { level: 1, name: "Tuesday, 27 October" })).toBeInTheDocument();
  });

  it("opens a hub's address (TP1) under Roadmap", async () => {
    at(`/practice/${SITE}/roadmap/learn`);
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Courses" })).toBeInTheDocument();
    expect(within(sideNav()).getByRole("link", { name: "Roadmap" })).toHaveAttribute("aria-current", "page");
  });

  it("draws the proctored contests in the contests screen, inside the shell (CONTEST.md §8.4 #1)", async () => {
    at(`/practice/${SITE}/contests`);
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
    expect(await screen.findByText(/^No contest is coming up yet\./)).toBeInTheDocument();
    // In Learn's shell: its menu stays, and the contest app's own frame does not come.
    expect(sideNav()).toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Contest pages" })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("says when an address is not here, with the way to Today", () => {
    at(`/practice/${SITE}/no-such-page`);
    renderLearn();
    expect(screen.getByRole("heading", { level: 1, name: en(T.notHereTitle) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(T.toToday) })).toHaveAttribute("href", `/practice/${SITE}/aaj`);
  });

  it("opens what an address of the older site was for, at its own address", async () => {
    for (const [old, now] of [["/problems", "/practice"], ["/tracks", "/courses"], ["/revise", "/revision"], ["/u/asha", "/profile/asha"], ["/problems/lift?contest=weekly-12", "/contests/weekly-12/lift"]] as const) {
      at(`/practice/${SITE}${old}`);
      const { unmount } = renderLearn();
      expect(window.location.pathname, old).toBe(`/practice/${SITE}${now}`);
      unmount();
    }
  });

  it("narrows the side bar at 1180 px and below; every link keeps its name", async () => {
    const media = mockMedia(wide);
    renderLearn();
    expect(sideBar()).not.toHaveClass("ln-mini");
    media.set(narrow);
    const nav = sideNav();
    expect(sideBar()).toHaveClass("ln-mini");
    for (const s of SHOWN) {
      expect(within(nav).getByRole("link", { name: en(s.title) })).toBeInTheDocument();
    }
    for (const group of LEARN_GROUPS) expect(within(nav).getByRole("list", { name: en(group.name) })).toBeInTheDocument();
    const top = screen.getByRole("banner");
    expect(within(top).getByRole("button", { name: en(T.searchFor) })).toBeInTheDocument();
    expect(within(top).getByRole("button", { name: "Sahayak" })).toBeInTheDocument();
    // The width decides how it starts; the learner may still widen it.
    await userEvent.click(within(top).getByRole("button", { name: en(T.expand) }));
    expect(sideBar()).not.toHaveClass("ln-mini");
    media.set(wide);
    expect(sideBar()).not.toHaveClass("ln-mini");
  });

  it("says Soon by Sahayak in the top bar, while AI is coming in the paid plan (142t)", async () => {
    mockMedia(narrow);
    fakeApi().routes["GET /practice/demo/plus"] = () => ({ body: PLUS_SOON });
    renderLearn();
    expect(await within(screen.getByRole("banner")).findByRole("button", { name: "Sahayak Soon" })).toBeInTheDocument();
  });

  it("keeps More shut until the learner opens it, and never hides the screen on show", async () => {
    localStorage.removeItem("parikshaa.learn.folded");
    const { unmount } = renderLearn();
    const more = () => within(sideNav()).getByRole("button", { name: "More" });
    expect(more()).toHaveAttribute("aria-expanded", "false");
    expect(within(sideNav()).queryByRole("link", { name: "SQL" })).not.toBeInTheDocument();
    await userEvent.click(more());
    expect(more()).toHaveAttribute("aria-expanded", "true");
    expect(within(sideNav()).getByRole("link", { name: "SQL" })).toBeInTheDocument();
    await userEvent.click(more());
    expect(localStorage.getItem("parikshaa.learn.folded")).toBe("more");
    unmount();
    at(`/practice/${SITE}/lists`);
    renderLearn();
    expect(within(sideNav()).getByRole("link", { current: "page" })).toHaveAttribute("href", `/practice/${SITE}/lists`);
  });

  it("Focus puts the menus away and leaves the page, on this device until it is switched off", async () => {
    const { container, unmount } = renderLearn();
    const focus = () => within(screen.getByRole("banner")).getByRole("switch", { name: en(T.focus) });
    expect(focus()).toHaveAttribute("aria-checked", "false");
    await userEvent.click(focus());
    expect(focus()).toHaveAttribute("aria-checked", "true");
    expect(screen.queryByRole("navigation", { name: en(T.nav) })).not.toBeInTheDocument();
    expect(await screen.findByRole("region", { name: "Pair with target sum" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    unmount();
    renderLearn();
    expect(screen.queryByRole("navigation", { name: en(T.nav) })).not.toBeInTheDocument();
    await userEvent.click(focus());
    expect(sideNav()).toBeInTheDocument();
  });

  it("narrows and widens the side bar by its button and by Ctrl+\\ on a wide screen", async () => {
    renderLearn();
    await userEvent.click(screen.getByRole("button", { name: en(T.collapse) }));
    expect(sideBar()).toHaveClass("ln-mini");
    await userEvent.click(screen.getByRole("button", { name: en(T.expand) }));
    expect(sideBar()).not.toHaveClass("ln-mini");
    fireEvent.keyDown(window, { key: "\\", ctrlKey: true });
    expect(sideBar()).toHaveClass("ln-mini");
    fireEvent.keyDown(window, { key: "\\", ctrlKey: true });
    expect(sideBar()).not.toHaveClass("ln-mini");
  });

  it("on a phone, has the first screens in tabs at the bottom instead of the side bar, and Aur lists every screen", async () => {
    mockMedia(phone);
    renderLearn();
    expect(screen.queryByRole("navigation", { name: en(T.nav) })).not.toBeInTheDocument();
    const tabs = screen.getByRole("navigation", { name: en(T.phoneNav) });
    expect(within(tabs).getAllByRole("link").map((c) => c.textContent)).toEqual(["Today", "My Prep", "DSA", "Courses", "Contests"]);
    expect(within(tabs).queryByRole("button")).not.toBeInTheDocument();
    const openMore = () => userEvent.click(screen.getByRole("button", { name: en(T.menu) }));
    expect(within(tabs).getByRole("link", { name: "Today" })).toHaveAttribute("aria-current", "page");

    await openMore();
    const sheet = screen.getByRole("dialog", { name: "More" });
    for (const s of SHOWN) expect(within(sheet).getByRole("link", { name: en(s.title) })).toBeInTheDocument();
    await userEvent.click(within(sheet).getByRole("link", { name: "Revision" }));
    expect(screen.queryByRole("dialog", { name: "More" })).not.toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 2, name: "2 cards before you forget." })).toBeInTheDocument();
    expect(within(tabs).getByRole("link", { name: "Today" })).not.toHaveAttribute("aria-current");

    await userEvent.click(within(tabs).getByRole("link", { name: "DSA" }));
    expect(window.location.pathname).toBe(`/practice/${SITE}/practice`);
    expect(within(tabs).getByRole("link", { name: "DSA" })).toHaveAttribute("aria-current", "page");

    // Sahayak is asked from the sheet: one tap more than a tab, on every page.
    await openMore();
    await userEvent.click(within(screen.getByRole("dialog", { name: "More" })).getByRole("button", { name: en(T.askSahayak) }));
    const pane = screen.getByRole("dialog", { name: "Sahayak" });
    expect(within(pane).getByRole("button", { name: en(T.close) })).toHaveFocus();
    await userEvent.click(within(pane).getByRole("button", { name: en(T.close) }));
    expect(screen.queryByRole("dialog", { name: "Sahayak" })).not.toBeInTheDocument();

    // The top bar's menu button opens the same sheet.
    await userEvent.click(screen.getByRole("button", { name: en(T.menu) }));
    expect(screen.getByRole("dialog", { name: "More" })).toBeInTheDocument();
  });

  it("searches with Ctrl+K: the list filters as you type, arrows choose, Enter goes, Escape closes", async () => {
    renderLearn();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    // Search is a chunk of its own, loaded when it first opens.
    const dialog = await screen.findByRole("dialog", { name: en(T.searchDialog) });
    const box = within(dialog).getByRole("combobox", { name: en(T.searchField) });
    expect(box).toHaveFocus();
    expect(within(dialog).getAllByRole("option")).toHaveLength(SHOWN.length);

    await userEvent.type(box, "sql");
    expect(within(dialog).getAllByRole("option").map((o) => o.querySelector("b")?.textContent)).toEqual(["SQL"]);
    await userEvent.clear(box);
    await userEvent.type(box, "zzz");
    expect(within(dialog).queryByRole("listbox")).not.toBeInTheDocument();
    expect(within(dialog).getAllByText("Nothing found").length).toBeGreaterThan(0);

    // A word of a screen's description finds it too.
    await userEvent.clear(box);
    await userEvent.type(box, "mistake notebook");
    expect(within(dialog).getAllByRole("option")).toHaveLength(1);

    await userEvent.clear(box);
    expect(within(dialog).getAllByRole("option")[0]).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    const third = within(dialog).getAllByRole("option")[2]!;
    expect(third).toHaveAttribute("aria-selected", "true");
    expect(box).toHaveAttribute("aria-activedescendant", third.id);
    await userEvent.keyboard("{ArrowUp}");
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Enter}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/${SHOWN[2]!.id}`);
    await userEvent.click(within(sideNav()).getByRole("link", { name: "Revision" }));
    // Revision is a screen of its own now (K2-3), in a chunk of its own.
    expect(await screen.findByRole("heading", { level: 2, name: "2 cards before you forget." })).toBeInTheDocument();

    // The top bar's button opens it too; Escape closes it and gives the focus back.
    const opener = within(screen.getAllByRole("banner")[0]!).getByRole("button", { name: en(T.searchFor) });
    await userEvent.click(opener);
    expect(await screen.findByRole("dialog", { name: en(T.searchDialog) })).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
    // Ctrl+K again closes it as well as opening it.
    fireEvent.keyDown(window, { key: "K", metaKey: true });
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("finds screens by the shown name, the shown description, or the address", () => {
    expect(findScreens("", en)).toHaveLength(LEARN_SCREENS.length);
    expect(findScreens("ai-track", en).map((s) => s.id)).toEqual(["ai-track"]);
    expect(findScreens("  CONTESTS ", en).map((s) => s.id)).toEqual(["contests"]);
    expect(findScreens("skill certificates", en).map((s) => s.id)).toEqual(["pramaan"]);
  });

  it("speaks English only: no language in the ⋯ menu, and the app's language does not reach Learn (tracker row 142u)", async () => {
    // An earlier Learn kept Hinglish and the app's Hindi as choices.
    localStorage.setItem("parikshaa.language", "hi");
    localStorage.setItem("parikshaa.learn.hinglish", "1");
    const { container } = renderLearn();
    await screen.findByRole("region", { name: "Pair with target sum" });
    expect(within(sideNav()).getByRole("link", { name: "Today" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Tuesday, 27 October");
    expect(container.querySelector(".ln-app")).toHaveAttribute("lang", "en");
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    const menu = screen.getByRole("menu");
    expect(within(menu).queryByRole("menuitemradio")).toBeNull();
    expect(within(menu).queryByRole("group", { name: "Language" })).toBeNull();
    expect(within(menu).queryByText(/Hinglish|हिंदी/)).toBeNull();
  });

  it("moves through the ⋯ menu by keyboard, and Escape gives the focus back", async () => {
    renderLearn();
    const button = screen.getByRole("button", { name: "More options" });
    button.focus();
    await userEvent.keyboard("{ArrowDown}");
    const items = menuItems();
    expect(items.map((i) => i.textContent)).toEqual([en(T.toLight), "Profile", "Settings", "Help", en(D.signOut)]);
    expect(items[0]).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    expect(items.at(-1)).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(items[0]).toHaveFocus();
    await userEvent.keyboard("{End}{ArrowDown}");
    expect(items[0]).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(button).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    expect(menuItems().at(-1)).toHaveFocus();
  });

  it("is dark unless the learner chooses paper, on <html data-theme>, kept on the device", async () => {
    const { unmount } = renderLearn();
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    await userEvent.click(screen.getByRole("menuitem", { name: en(T.toLight) }));
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(localStorage.getItem("parikshaa.learn.theme")).toBe("light");
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    expect(screen.getByRole("menuitem", { name: en(T.toDark) })).toBeInTheDocument();
    unmount();
    expect(document.documentElement).not.toHaveAttribute("data-theme");

    renderLearn();
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
  });

  it("brings the item in again once the typeface is here and names take other lines, unless the learner has moved the list since", () => {
    const box = (top: number, bottom: number) => ({ top, bottom, left: 0, right: 200, width: 200, height: bottom - top, x: 0, y: top, toJSON: () => ({}) });
    let above = 600;
    const rects = vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      const nav = this.closest(".ln-side-nav");
      return this === nav || nav === null ? box(100, 500) : box(100 + above - nav.scrollTop, 134 + above - nav.scrollTop);
    });
    for (const moved of [null, 50]) {
      const told = new Set<() => void>();
      vi.stubGlobal("ResizeObserver", class {
        constructor(private readonly tell: () => void) {}
        observe() {
          told.add(this.tell);
        }
        unobserve() {}
        disconnect() {
          told.delete(this.tell);
        }
      });
      above = 600;
      at("/practice/demo/lists");
      const { unmount } = renderLearn();
      const list = document.querySelector<HTMLElement>(".ln-side-nav")!;
      expect(list.scrollTop).toBe(274);
      if (moved !== null) list.scrollTop = moved;
      above = 560;
      act(() => told.forEach((tell) => tell()));
      expect(list.scrollTop).toBe(moved ?? 234);
      unmount();
    }
    vi.unstubAllGlobals();
    rects.mockRestore();
  });

  it("brings the item on show into the side bar's list by moving that list alone, and marks the edges that hide more", async () => {
    const box = (top: number, bottom: number) => ({ top, bottom, left: 0, right: 200, width: 200, height: bottom - top, x: 0, y: top, toJSON: () => ({}) });
    // A list 400 px high over 1,000 px of items; the one on show is at 600.
    const rects = vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      const nav = this.closest(".ln-side-nav");
      return this === nav || nav === null ? box(100, 500) : box(700 - nav.scrollTop, 734 - nav.scrollTop);
    });
    const sizes = [vi.spyOn(Element.prototype, "scrollHeight", "get").mockReturnValue(1000), vi.spyOn(Element.prototype, "clientHeight", "get").mockReturnValue(400)];
    const into = vi.fn();
    Element.prototype.scrollIntoView = into;
    at("/practice/demo/lists");
    renderLearn();
    const list = document.querySelector<HTMLElement>(".ln-side-nav")!;
    expect(list.scrollTop).toBe(274);
    fireEvent.scroll(list);
    expect(list).toHaveAttribute("data-more", "start end");
    list.scrollTop = 600;
    fireEvent.scroll(list);
    expect(list).toHaveAttribute("data-more", "start");
    list.scrollTop = 0;
    fireEvent.scroll(list);
    expect(list).toHaveAttribute("data-more", "end");
    // The page neither moved nor lost the focus to the bar.
    expect(into).not.toHaveBeenCalled();
    expect(list.contains(document.activeElement)).toBe(false);
    sizes[0]!.mockReturnValue(400);
    fireEvent.scroll(list);
    expect(list).toHaveAttribute("data-more", "");
    expect(list.style.maskImage).toBe("");
    for (const spy of [rects, ...sizes]) spy.mockRestore();
  });

  it("opens Sahayak beside the page, by its buttons and by Ctrl+J", async () => {
    renderLearn();
    const top = screen.getByRole("banner");
    const button = within(top).getByRole("button", { name: "Sahayak" });
    await userEvent.click(button);
    const pane = screen.getByRole("complementary", { name: "Sahayak" });
    expect(button).toHaveAttribute("aria-pressed", "true");
    // Opened on Aaj itself it is about nothing in particular: the panel (its own chunk) says what it answers on.
    expect(await within(pane).findByRole("heading", { name: "Sahayak answers on a problem or a lesson" })).toBeInTheDocument();
    expect(await within(pane).findByText("85 credits left")).toBeInTheDocument();
    expect(within(pane).getByRole("button", { name: en(T.close) })).toHaveFocus();
    await userEvent.click(within(pane).getByRole("button", { name: en(T.close) }));
    expect(screen.queryByRole("complementary", { name: "Sahayak" })).not.toBeInTheDocument();

    fireEvent.keyDown(window, { key: "j", ctrlKey: true });
    expect(screen.getByRole("complementary", { name: "Sahayak" })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "j", ctrlKey: true });
    expect(screen.queryByRole("complementary", { name: "Sahayak" })).not.toBeInTheDocument();

    // Aaj's "why it fails" asks Sahayak too.
    await userEvent.click(screen.getByRole("button", { name: "Ask why it fails" }));
    expect(screen.getByRole("complementary", { name: "Sahayak" })).toBeInTheDocument();
  });
});

describe("axe", () => {
  it("finds nothing on Aaj, a placeholder and the page that is not there, wide and narrow", async () => {
    const media = mockMedia(wide);
    const { container } = renderLearn();
    await screen.findByRole("region", { name: "Pair with target sum" });
    expect(await violations(container)).toEqual([]);
    media.set(narrow);
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(sideNav()).getByRole("link", { name: "Profile" }));
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Sahayak" }));
    expect(await violations(container)).toEqual([]);
  });

  it("finds nothing with search, the ⋯ menu, and on paper", async () => {
    const { container } = renderLearn();
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    await screen.findByRole("combobox");
    expect(await violations(container)).toEqual([]);
    await userEvent.type(screen.getByRole("combobox"), "zzz");
    expect(await violations(container)).toEqual([]);
    await userEvent.keyboard("{Escape}");
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("menuitem", { name: en(T.toLight) }));
    expect(await violations(container)).toEqual([]);
  });

  it("finds nothing on a phone: tabs, the Aur sheet and Sahayak's sheet", async () => {
    mockMedia(phone);
    const { container } = renderLearn();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: en(T.menu) }));
    expect(await violations(container)).toEqual([]);
    await userEvent.keyboard("{Escape}");
    await userEvent.click(screen.getByRole("button", { name: en(T.menu) }));
    await userEvent.click(screen.getByRole("button", { name: en(T.askSahayak) }));
    expect(await violations(container)).toEqual([]);
  });
});
