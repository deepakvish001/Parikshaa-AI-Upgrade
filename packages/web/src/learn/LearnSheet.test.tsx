import { onlineManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TrackView } from "../practice/client.ts";
import { bilingual, DSA, fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { CATALOG, SHEET, SHEET_CARD } from "./fixtures-tp1.ts";
import { FM } from "./focus-mode.tsx";
import { withQuery } from "./address.ts";
import { filtersFrom, FS } from "./folder-sheet.tsx";
import { SH } from "./LearnSheet.tsx";
import { fromTrack } from "./sheet-model.ts";
import { keptView, viewKey } from "./learn-mode.ts";
import { fill, T } from "./text.ts";
import { chooseTextLang, TEXT_KEY } from "./text-lang.ts";

/**
 * A sheet (TP1 L2b, #32-#38; tracker row 140, K2-4) against a fake of the practice site's API, practised (folder-sheet.tsx)
 * unless a test says it is read. A track shown as one (a site without a live catalog sheet): the plan's track module by
 * module with the learner's standing (words, not colour alone), progress by level, the next item, folding, search and the
 * filters, another track at its address, signed out, the states and the reading language. A catalog sheet: two levels in
 * tables, the filters in the address, one at random, the columns, ⋯, a lesson ticked done, a star, a note, "Choose how you
 * learn" and Focus mode, the learners-now count only at the floor, share, and About / FAQ. Axe finds nothing.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);

const SQL: TrackView = { slug: "sql", title: "SQL in 30 days", description: "", items: 1, done: 0, modules: [{ title: "Select", done: 0, items: [{ kind: "problem", slug: "select-all", title: "Select every row", difficulty: "easy", estMinutes: 10, status: null, locked: false }] }] };

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  localStorage.setItem("parikshaa.learn.read-mode", "practise");
  api = fakeApi();
  api.routes["GET /practice/demo/tracks"] = () => ({
    body: { tracks: [{ slug: "sql", title: SQL.title, description: "", modules: 1, items: 1, done: 0 }, { slug: "dsa", title: DSA.title, description: "", modules: 3, items: 5, done: 2 }] },
  });
  api.routes["GET /practice/demo/plan"] = () => ({ body: { plan: { track: { slug: "dsa", title: DSA.title } } } });
  api.routes["GET /practice/demo/tracks/dsa"] = () => ({ body: DSA });
  api.routes["GET /practice/demo/tracks/sql"] = () => ({ body: SQL });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  onlineManager.setOnline(true);
  document.documentElement.removeAttribute("data-theme");
});

/** A folder of the sheet, by its name. */
const folder = (name: string) => screen.getByRole("button", { name });
/** A choice of the ⋯ menu. */
const choose = async (name: string) => {
  await userEvent.click(screen.getByRole("button", { name: SH.more }));
  await userEvent.click(screen.getByRole("menuitem", { name }));
};

describe("the sheet's pure parts", () => {
  it("reads q, show, level and saved from the address, and changes it keeping the rest of the query", () => {
    expect(filtersFrom(new URLSearchParams("?learn_v2=1&q=sort&show=todo&level=3&saved=1"))).toEqual({ q: "sort", show: "todo", level: "3", saved: true });
    expect(filtersFrom(new URLSearchParams("?show=everything&level=9&saved=yes"))).toEqual({ q: "", show: "all", level: "", saved: false });
    expect(withQuery("?learn_v2=1&q=old", { q: "pair", show: "todo", level: null })).toBe("?learn_v2=1&q=pair&show=todo");
    expect(withQuery("?q=x&show=done", { q: "", show: null })).toBe("");
  });

  it("makes a track one level: each module a section of itself, levels by the site's names", () => {
    const model = fromTrack(DSA, { easy: "Gentle", medium: "Medium", hard: "Hard" });
    expect(model.sections.map((s) => s.subsections.map((x) => x.title))).toEqual([["Sorting"], ["Searching"], ["Graphs"]]);
    expect(model.levels).toEqual([
      { tier: 1, label: "Gentle", done: 1, total: 1 },
      { tier: 2, label: "Medium", done: 0, total: 1 },
      { tier: 3, label: "Hard", done: 0, total: 1 },
    ]);
    expect(model.catalog).toBe(false);
    expect(model.track).toBe("dsa");
    // An MCQ item shows in its module but counts in no total or level: a quiz, not a problem (owner, 17 Dec 2026).
    const quiz = { kind: "problem" as const, slug: "which-sort", title: "Which sort is stable?", difficulty: "easy" as const, estMinutes: 5, status: "done" as const, locked: false, languages: [] };
    const withQuiz = fromTrack({ ...DSA, modules: DSA.modules.map((m, i) => (i === 0 ? { ...m, items: [...m.items, quiz] } : m)) }, { easy: "Gentle", medium: "Medium", hard: "Hard" });
    expect(withQuiz.sections[0]!.subsections[0]!.items.map((x) => x.slug)).toContain("which-sort");
    expect(withQuiz.sections[0]).toMatchObject({ done: 2, total: 2 });
    expect(withQuiz.levels).toEqual(model.levels);
  });
});

describe("a track as a sheet (no live catalog sheet)", () => {
  beforeEach(() => {
    api.routes["GET /practice/demo/catalog"] = () => ({ body: { ...CATALOG, sheets: [] } });
  });

  it("calls an MCQ a quiz, leaves it out of the count, and has no 0 of 0 for a module of quizzes", async () => {
    const quiz = (slug: string, title: string, status: "done" | null) => ({ kind: "problem" as const, slug, title, difficulty: null, estMinutes: 5, status, locked: false, languages: [] });
    const checks = { title: "Checks", done: 1, items: [quiz("which-sort", "Which sort is stable?", null), quiz("big-o", "What does O(n) say?", "done")] };
    api.routes["GET /practice/demo/tracks/dsa"] = () => ({ body: { ...DSA, items: 7, done: 3, modules: [checks, ...DSA.modules] } });
    at("/sheet");
    renderLearn();
    expect(await screen.findByText("2 of 5 done")).toBeInTheDocument();
    // Next is the first thing not done, a quiz too.
    expect(screen.getByRole("link", { name: "Next: Which sort is stable?" })).toBeInTheDocument();
    const checksFolder = folder("Checks");
    expect(checksFolder.closest(".fo-fh")).not.toHaveTextContent(" of ");
    await userEvent.click(checksFolder);
    expect(screen.getAllByRole("rowheader").map((x) => x.textContent)).toEqual(["Which sort is stable?Quiz", "What does O(n) say?Quiz"]);
  });

  it("opens the plan's track: progress, levels, the next item, one module open at a time, standing in words", async () => {
    at("/sheet");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: DSA.title })).toBeInTheDocument();
    const head = container.querySelector<HTMLElement>(".fo-hdr")!;
    expect(head).toHaveTextContent("2 of 5 done");
    expect(within(head).getByText("Easy")).toHaveTextContent("Easy 1/1");
    expect(within(head).getByText("Hard")).toHaveTextContent("Hard 0/1");
    // The description is the About, Markdown drawn as elements.
    expect(screen.getByText("graphs", { selector: "strong" })).toBeInTheDocument();
    // Next: the first item not done and not locked, a lesson, opened in Learn with its sheet.
    expect(screen.getByRole("link", { name: "Next: Searching a sorted array" })).toHaveAttribute("href", `/practice/${SITE}/lessons/binary-search?track=dsa`);
    // Every module shut to begin with; the one that is pressed opens, with its rows and no folder inside it.
    expect(folder("Sorting")).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(folder("Searching"));
    expect(folder("Searching")).toHaveAttribute("aria-expanded", "true");
    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
    const pair = screen.getByRole("link", { name: "Pair with target sum" });
    expect(pair).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
    const row = pair.closest("tr")!;
    expect(within(row).getByRole("img", { name: FS.stTried })).toBeInTheDocument();
    // Beside it: its editorial, the learner's note, its star (on: it is in Bookmarks), and the way to solve it.
    expect(within(row).getByRole("link", { name: "Editorial of Pair with target sum" })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum/editorial`);
    expect(await within(row).findByRole("button", { name: "Open your note on Pair with target sum" })).toBeInTheDocument();
    await waitFor(() => expect(within(row).getByRole("button", { name: "Save Pair with target sum" })).toHaveAttribute("aria-pressed", "true"));
    expect(within(row).getByRole("link", { name: "Solve: Pair with target sum" })).toBeInTheDocument();
    // The other tracks, the chosen one marked. A sheet does not ask how to learn by itself.
    const sheets = screen.getByRole("navigation", { name: SH.sheets });
    expect(within(sheets).getByRole("link", { name: DSA.title })).toHaveAttribute("aria-current", "page");
    expect(screen.queryByText(SH.signedOut)).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: FM.title })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(folder("Graphs"));
    expect(folder("Searching")).toHaveAttribute("aria-expanded", "false");
    expect(within(screen.getByRole("link", { name: "Shortest paths" }).closest("tr")!).getByRole("img", { name: FS.stLocked })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Editorial of Shortest paths: needs Plus" })).toBeInTheDocument();
  });

  it("read: its modules as cards and as folders in the side bar; one that begins with a lesson opens it", async () => {
    localStorage.removeItem("parikshaa.learn.read-mode");
    at("/sheet");
    const { container } = renderLearn();
    const side = await screen.findByRole("navigation", { name: "Folders" });
    expect(side).toHaveTextContent("2 of 5 done");
    const main = within(screen.getByRole("main"));
    expect(main.getByRole("button", { name: /^Searching/ })).toHaveTextContent("1 lesson, 1 problem");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(main.getByRole("button", { name: /^Searching/ }));
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/lessons/binary-search?track=dsa`);
  });

  it("searches and filters every module, keeps the filters in the address, and opens another track at its address", async () => {
    at("/sheet?learn_v2=1");
    renderLearn();
    const search = await screen.findByRole("searchbox", { name: fill(FS.searchProblems, { n: 5 }) });
    await userEvent.type(search, "sort");
    // The rows that match, under their modules' names; the rest go.
    expect(screen.getByRole("link", { name: "Sort colours" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Searching a sorted array" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Pair with target sum" })).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("3 matches");
    expect(new URLSearchParams(window.location.search).get("q")).toBe("sort");
    expect(new URLSearchParams(window.location.search).get("learn_v2")).toBe("1");
    await userEvent.clear(search);
    await userEvent.selectOptions(screen.getByRole("combobox", { name: FS.status }), FS.done);
    expect(screen.getByRole("link", { name: "Stable sorting" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Pair with target sum" })).not.toBeInTheDocument();
    expect(window.location.search).toContain("show=done");
    await userEvent.type(search, "zzz");
    expect(screen.getByText(FS.none)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: FS.clearAll }));
    expect(window.location.search).toBe("?learn_v2=1");
    // A match's module goes into it.
    await userEvent.type(search, "pair");
    await userEvent.click(screen.getByRole("button", { name: /^Searching/ }));
    expect(folder("Searching")).toHaveAttribute("aria-expanded", "true");
    expect(search).toHaveValue("");

    await userEvent.click(within(screen.getByRole("navigation", { name: SH.sheets })).getByRole("link", { name: SQL.title }));
    expect(await screen.findByRole("heading", { level: 1, name: SQL.title })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/sheet/sql`);
    // The side bar still marks the sheet.
    expect(screen.getByRole("navigation", { name: "Learn menu" }).querySelector('[aria-current="page"]')).toHaveTextContent("DSA sheet");
  });

  it("signed out: the first track without standing, no share, and a way to sign in that comes back here", async () => {
    localStorage.removeItem(SESSION);
    at("/sheet");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: SQL.title })).toBeInTheDocument();
    expect(screen.getByText(SH.signedOut)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: SH.signIn })).toHaveAttribute("href", `/practice/${SITE}/signin?next=sheet%2Fsql`);
    await userEvent.click(screen.getByRole("button", { name: SH.more }));
    expect(screen.queryByRole("menuitem", { name: SH.share })).not.toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(api.calls.some((c) => c.path.endsWith("/plan"))).toBe(false);
    expect(api.calls.every((c) => c.auth === null)).toBe(true);
    expect(await violations(container)).toEqual([]);
  });

  it("says when the site has no sheet, when a read fails, and while offline", async () => {
    api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [] } });
    api.routes["GET /practice/demo/plan"] = () => ({ body: { plan: null } });
    at("/sheet");
    const first = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: SH.noneTitle })).toBeInTheDocument();
    expect(await violations(first.container)).toEqual([]);
    first.unmount();

    api.routes["GET /practice/demo/tracks/dsa"] = () => ({ status: 500, body: { error: "internal", message: "boom" } });
    at("/sheet/dsa");
    const second = renderLearn();
    expect(await screen.findByRole("button", { name: /Try again/ })).toBeInTheDocument();
    expect(await violations(second.container)).toEqual([]);
    second.unmount();

    act(() => onlineManager.setOnline(false));
    at("/sheet/dsa");
    renderLearn();
    await waitFor(() => expect(screen.getByRole("heading", { level: 1, name: "DSA sheet" })).toBeInTheDocument());
    expect(await screen.findByText(/net/i)).toBeInTheDocument();
  });

  it("Start focus mode goes on in the track's own order (no `?seq=`: the track is not a catalog sheet)", async () => {
    at("/sheet");
    renderLearn();
    await screen.findByRole("heading", { level: 1, name: DSA.title });
    await choose(SH.startFocus);
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/lessons/binary-search?track=dsa`);
  });

  it("a catalog that cannot be read still shows the track", async () => {
    api.routes["GET /practice/demo/catalog"] = () => ({ status: 500, body: { error: "internal" } });
    at("/sheet");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: DSA.title })).toBeInTheDocument();
  });
});

describe("a catalog sheet (0099)", () => {
  async function openSheet(path = "/sheet") {
    at(path);
    const view = renderLearn();
    await screen.findByRole("radio", { name: "Practise" });
    return view;
  }

  it("opens the live sheet: folders in folders, the sheet's level names, resources, standing", async () => {
    const { container } = await openSheet();
    expect(screen.getByRole("heading", { level: 1, name: SHEET.title })).toBeInTheDocument();
    expect(screen.getByText(SHEET.subtitle)).toHaveAttribute("data-content");
    // Below the floor: no count of learners.
    expect(screen.queryByText(/learning now/)).not.toBeInTheDocument();
    const head = container.querySelector<HTMLElement>(".fo-hdr")!;
    expect(within(head).getByText("Warm-up")).toHaveTextContent("Warm-up 2/3");
    expect(within(head).getByText("Stretch")).toHaveTextContent("Stretch 0/1");
    // A section has its lists as folders, and a list its rows.
    await userEvent.click(folder("Getting started"));
    expect(screen.getByRole("heading", { level: 3, name: /How to learn/ })).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    await userEvent.click(folder("Output format"));
    const table = screen.getByRole("table");
    expect(within(table).getByRole("columnheader", { name: FS.colLearn })).toBeInTheDocument();
    expect(within(table).getByRole("rowheader", { name: /Sum of two/ })).toBeInTheDocument();
    expect(within(table).getAllByText("Steady").length).toBeGreaterThan(0);
    expect(within(table).getAllByRole("img", { name: FS.stTried })).toHaveLength(1);
    expect(await violations(container)).toEqual([]);
    // A video opens on its site; a lesson is ticked here, and has no editorial.
    await userEvent.click(folder("How to learn"));
    const hello = screen.getByRole("link", { name: "Hello, world" }).closest("tr")!;
    expect(within(hello).getByRole("link", { name: /Video for Hello, world/ })).toHaveAttribute("href", "https://www.youtube-nocookie.com/embed/abc");
    const lessonRow = screen.getByRole("link", { name: "How to learn coding" }).closest("tr")!;
    expect(lessonRow).toHaveClass("fo-is-done");
    expect(within(lessonRow).getByRole("checkbox", { name: "Mark How to learn coding done" })).toBeChecked();
    expect(within(lessonRow).getByRole("link", { name: "How to learn coding" })).toHaveAttribute("href", `/practice/${SITE}/lessons/how-to-learn-coding?track=dsa-cp&seq=dsa-cp`);
    expect(within(lessonRow).queryByRole("link", { name: /^Editorial/ })).toBeNull();
  });

  it("filters by level from the address and the menu, and offers one at random that is still to do", async () => {
    await openSheet("/sheet/dsa-cp?level=2");
    // Only Steady: from both sections, other levels gone.
    const level = screen.getByRole("combobox", { name: FS.level });
    expect(level).toHaveDisplayValue("Steady");
    expect(screen.getByRole("link", { name: "Sum of two" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Pair with target sum" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Hello, world" })).not.toBeInTheDocument();
    await userEvent.selectOptions(level, "Stretch");
    expect(window.location.search).toContain("level=3");
    expect(screen.getByRole("link", { name: "Trapping rain water" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: FS.clear }));
    expect(window.location.search).toBe("");
    expect(folder("DSA 1: array techniques")).toHaveAttribute("aria-expanded", "false");
    // One at random: the first item still to do (Math.random 0): exact-output; another, never the same one.
    vi.spyOn(Math, "random").mockReturnValue(0);
    await userEvent.click(screen.getByRole("button", { name: FS.random }));
    const dialog = screen.getByRole("dialog", { name: FS.tryThis });
    expect(within(dialog).getByText("Exact output")).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: FS.another }));
    expect(within(dialog).queryByText("Exact output")).toBeNull();
    await userEvent.click(within(dialog).getByRole("button", { name: FS.another }));
    await userEvent.click(within(dialog).getByRole("link", { name: FS.solve }));
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/problems/exact-output?seq=dsa-cp`);
  });

  it("takes columns away and brings them back, kept on the device", async () => {
    const view = await openSheet("/sheet/dsa-cp?level=2");
    expect(screen.getByRole("columnheader", { name: FS.colTime })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: FS.columns }));
    const time = within(screen.getByRole("group", { name: FS.columns })).getByRole("checkbox", { name: "Time" });
    expect(time).toBeChecked();
    await userEvent.click(time);
    expect(screen.queryByRole("columnheader", { name: FS.colTime })).toBeNull();
    // Escape shuts the menu and gives the button the focus.
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("group", { name: FS.columns })).toBeNull();
    expect(screen.getByRole("button", { name: FS.columns })).toHaveFocus();
    view.unmount();
    await openSheet("/sheet/dsa-cp?level=2");
    expect(screen.queryByRole("columnheader", { name: FS.colTime })).toBeNull();
  });

  it("draws a long search a part at a time, and the rest on asking", async () => {
    const [first, ...rest] = SHEET.sections;
    const sub = first!.subsections[0]!;
    const rows = Array.from({ length: 220 }, (_, i) => ({ ...sub.items[0]!, slug: `row-${i}`, title: `Row ${i}`, status: null }));
    api.routes["GET /practice/demo/catalog/sheets/dsa-cp"] = bilingual({ ...SHEET, sections: [{ ...first!, subsections: [{ ...sub, items: rows }] }, ...rest] });
    await openSheet("/sheet/dsa-cp?q=row");
    expect(screen.getByRole("status")).toHaveTextContent("220 matches");
    expect(screen.getAllByRole("link", { name: /^Row \d+$/ })).toHaveLength(120);
    await userEvent.click(screen.getByRole("button", { name: FS.more }));
    expect(screen.getAllByRole("link", { name: /^Row \d+$/ })).toHaveLength(220);
  });

  it("asks for the site's tracks only when the catalog has no sheet to show", async () => {
    await openSheet();
    await act(async () => undefined);
    expect(api.calls.filter((c) => c.path === "/practice/demo/tracks")).toEqual([]);
  });

  it("a hand-picked sheet (its slug not its track's) keeps itself in every row and Next", async () => {
    api.routes["GET /practice/demo/catalog"] = bilingual({ ...CATALOG, sheets: [...CATALOG.sheets, { ...SHEET_CARD, slug: "blind-75", title: "Blind 75" }] });
    api.routes["GET /practice/demo/catalog/sheets/blind-75"] = bilingual({ ...SHEET, slug: "blind-75", title: "Blind 75" });
    await openSheet(`/sheet/blind-75?at=${SHEET.sections[0]!.subsections[0]!.id}`);
    // A lesson row goes back to this sheet (`?seq=blind-75`), not to its track's own sheet (dsa-cp).
    expect(screen.getByRole("link", { name: "How to learn coding" })).toHaveAttribute("href", `/practice/${SITE}/lessons/how-to-learn-coding?track=dsa-cp&seq=blind-75`);
    expect(screen.getByRole("link", { name: "Hello, world" })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-world?seq=blind-75`);
    expect(screen.getByRole("link", { name: "Next: Exact output" })).toHaveAttribute("href", `/practice/${SITE}/problems/exact-output?seq=blind-75`);
  });

  describe("a study plan", () => {
    const plan = (slug: string, title: string, group: string, live = true) => ({ ...SHEET_CARD, slug, title, group, live });
    beforeEach(() => {
      api.routes["GET /practice/demo/catalog"] = bilingual({
        ...CATALOG,
        sheets: [plan("first-fifty", "First fifty", "plan-interview"), plan("graph-ladder", "Graph ladder", "plan-topic"), ...CATALOG.sheets, plan("top-hundred", "Top hundred", "plan-interview"), plan("not-yet", "Not yet", "plan-interview", false)],
      });
      api.routes["GET /practice/demo/catalog/sheets/first-fifty"] = bilingual({ ...SHEET, slug: "first-fifty", title: "First fifty" });
    });

    it("stands among its section's plans, under Study Plans", async () => {
      at("/sheet/first-fifty");
      renderLearn(SITE);
      await screen.findByRole("heading", { level: 1, name: "First fifty" });
      const strip = screen.getByRole("navigation", { name: "For interviews" });
      expect(within(strip).getAllByRole("link").map((a) => a.textContent)).toEqual(["First fifty", "Top hundred"]);
      expect(document.querySelector('.ln-side a[aria-current="page"]')).toHaveTextContent("Study Plans");
      // Read, the way back to them is in the line above.
      await userEvent.click(screen.getByRole("radio", { name: "Read" }));
      const crumbs = screen.getByRole("navigation", { name: T.breadcrumb[0] });
      expect(within(crumbs).getByRole("link", { name: "Study Plans" })).toHaveAttribute("href", `/practice/${SITE}/study-plans`);
    });

    it("is not opened by the bare sheet, nor among another sheet's others", async () => {
      at("/sheet");
      renderLearn(SITE);
      await screen.findByRole("heading", { level: 1, name: SHEET.title });
      expect(screen.queryByRole("link", { name: "First fifty" })).toBeNull();
    });

    it("alone on the site, leaves the bare sheet to a track that is no plan's", async () => {
      api.routes["GET /practice/demo/catalog"] = bilingual({ ...CATALOG, sheets: [plan("first-fifty", "First fifty", "plan-interview")] });
      api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [{ slug: "plan-first-fifty", title: "First fifty", description: "", modules: 1, items: 1, done: 0 }, { slug: "dsa", title: DSA.title, description: "", modules: 1, items: 1, done: 0 }] } });
      at("/sheet");
      renderLearn(SITE);
      expect(await screen.findByRole("heading", { level: 1, name: DSA.title })).toBeInTheDocument();
      expect(screen.queryByText("First fifty")).toBeNull();
    });
  });

  it("ticks a lesson done, saves a problem to Bookmarks, and keeps a note on it", async () => {
    const first = SHEET.sections[0]!;
    const lesson = { ...first.subsections[0]!.items[0]!, status: null };
    api.routes["GET /practice/demo/catalog/sheets/dsa-cp"] = bilingual({
      ...SHEET,
      sections: [{ ...first, subsections: [{ ...first.subsections[0]!, items: [lesson, first.subsections[0]!.items[1]!] }, first.subsections[1]!] }, SHEET.sections[1]!],
    });
    api.routes["POST /practice/demo/lessons/how-to-learn-coding/done"] = () => ({ body: { coins: 0 } });
    api.routes["PUT /practice/demo/lists/Bookmarks/exact-output"] = () => ({ status: 204, body: null });
    api.routes["GET /practice/demo/notes/problem/exact-output"] = () => ({ body: { kind: "problem", ref: "exact-output", title: "", body: "", updatedAt: null } });
    api.routes["PUT /practice/demo/notes/problem/exact-output"] = () => ({ body: { kind: "problem", ref: "exact-output", title: "", body: "", updatedAt: null } });
    await openSheet(`/sheet/dsa-cp?at=${first.subsections[0]!.id}`);
    await userEvent.click(screen.getByRole("checkbox", { name: "Mark How to learn coding done" }));
    await waitFor(() => expect(api.calls.some((c) => c.method === "POST" && c.path.endsWith("/lessons/how-to-learn-coding/done"))).toBe(true));
    await userEvent.click(folder("Output format"));
    const save = await screen.findByRole("button", { name: "Save Exact output" });
    expect(save).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(save);
    await waitFor(() => expect(api.calls.some((c) => c.method === "PUT" && c.path.endsWith("/lists/Bookmarks/exact-output"))).toBe(true));
    await userEvent.click(screen.getByRole("button", { name: "Add a note on Exact output" }));
    const dialog = screen.getByRole("dialog", { name: "Exact output" });
    await userEvent.type(await within(dialog).findByRole("textbox", { name: FS.noteLabel }), "Mind the newline");
    await userEvent.click(within(dialog).getByRole("button", { name: FS.keep }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    const put = api.calls.find((c) => c.method === "PUT" && c.path.endsWith("/notes/problem/exact-output"));
    expect(put?.body).toEqual({ body: "Mind the newline" });
  });

  it("asks how to learn from its menu alone; Focus kept opens the next item in the sheet's order", async () => {
    const { container, unmount } = await openSheet();
    expect(screen.queryByRole("dialog", { name: FM.title })).not.toBeInTheDocument();
    await choose(SH.changeView);
    const chooser = await screen.findByRole("dialog", { name: FM.title });
    // The sheet's own way (list) is the suggested one, and has focus.
    const list = within(chooser).getByRole("button", { name: new RegExp(`^${FM.list}`) });
    await waitFor(() => expect(list).toHaveFocus());
    expect(list).toHaveAccessibleDescription(new RegExp(FM.suggested));
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(chooser).getByRole("checkbox", { name: FM.remember }));
    await userEvent.click(within(chooser).getByRole("button", { name: new RegExp(`^${FM.focus}`) }));
    expect(window.location.pathname).toBe(`/practice/${SITE}/problems/exact-output`);
    expect(window.location.search).toBe("?seq=dsa-cp");
    expect(keptView(SITE)).toBe("focus");
    unmount();

    // Kept: opening the sheet goes on in Focus mode once, then stays the list (back from an item).
    sessionStorage.clear();
    at("/sheet/dsa-cp");
    const again = renderLearn();
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/problems/exact-output`));
    again.unmount();
    await openSheet("/sheet/dsa-cp");
    // Chosen again without keeping it: the kept choice is forgotten.
    await choose(SH.changeView);
    await userEvent.click(within(await screen.findByRole("dialog", { name: FM.title })).getByRole("button", { name: new RegExp(`^${FM.list}`) }));
    expect(localStorage.getItem(viewKey(SITE))).toBeNull();
    expect(screen.queryByRole("dialog", { name: FM.title })).not.toBeInTheDocument();
  });

  it("back on the sheet after choosing Focus mode, the list stays (no second jump that would trap Back)", async () => {
    const first = await openSheet("/sheet/dsa-cp");
    await choose(SH.changeView);
    const chooser = await screen.findByRole("dialog", { name: FM.title });
    await userEvent.click(within(chooser).getByRole("checkbox", { name: FM.remember }));
    await userEvent.click(within(chooser).getByRole("button", { name: new RegExp(`^${FM.focus}`) }));
    expect(window.location.pathname).toBe(`/practice/${SITE}/problems/exact-output`);
    first.unmount();

    // Same tab, sessionStorage kept: the learner pressed Back to the sheet.
    at("/sheet/dsa-cp");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: SHEET.title })).toBeInTheDocument();
    await new Promise((r) => setTimeout(r, 20));
    expect(window.location.pathname).toBe(`/practice/${SITE}/sheet/dsa-cp`);
    expect(screen.queryByRole("dialog", { name: FM.title })).not.toBeInTheDocument();
  });

  it("Start focus mode opens the next item, keeping the sheet", async () => {
    await openSheet();
    await choose(SH.startFocus);
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/problems/exact-output?seq=dsa-cp`);
  });

  it("shows learners now only when the API counts them (at the floor), and shares progress signed in", async () => {
    api.routes["GET /practice/demo/catalog/sheets/dsa-cp"] = bilingual({ ...SHEET, online: 64 });
    const share = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "share", { value: share, configurable: true });
    try {
      await openSheet();
      expect(screen.getByText("64 learning now")).toBeInTheDocument();
      await choose(SH.share);
      expect(share).toHaveBeenCalledWith({ title: SHEET.title, text: "I have done 3 of 8 in DSA and CP sheet.", url: `${window.location.origin}/practice/${SITE}/sheet/dsa-cp` });
    } finally {
      delete (navigator as { share?: unknown }).share;
    }
  });

  it("About and FAQ at the bottom; the FAQ opens a question", async () => {
    const { container } = await openSheet();
    expect(screen.getByRole("heading", { level: 2, name: SH.about })).toBeInTheDocument();
    expect(screen.getByText("Focus mode", { selector: "strong" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("tab", { name: SH.faqTab }));
    const question = screen.getByText(SHEET.faq[0]!.q);
    await userEvent.click(question);
    expect(question.closest("details")).toHaveAttribute("open");
    expect(await violations(container)).toEqual([]);
  });

  it("signed out: no ticks, no stars on problems, no notes, no share; a lesson saves on the device", async () => {
    localStorage.removeItem(SESSION);
    const { container } = await openSheet(`/sheet/dsa-cp?at=${SHEET.sections[0]!.subsections[0]!.id}`);
    expect(screen.queryByRole("button", { name: /note on/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Save Exact output" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Save How to learn coding" }));
    expect(screen.getByRole("button", { name: "Save How to learn coding" })).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse(localStorage.getItem("parikshaa.learn.lessons.saved") ?? "[]")).toEqual([{ slug: "how-to-learn-coding", title: "How to learn coding" }]);
    await userEvent.click(screen.getByRole("button", { name: SH.more }));
    expect(screen.queryByRole("menuitem", { name: SH.share })).not.toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    expect(await violations(container)).toEqual([]);
  });

  it("a sheet with nothing in it says so", async () => {
    api.routes["GET /practice/demo/catalog/sheets/dsa-cp"] = () => ({ body: { ...SHEET, sections: [], levels: [] } });
    at("/sheet/dsa-cp");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: SH.emptySheet })).toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: FM.title })).not.toBeInTheDocument();
  });
});

describe("the sheet in the reading language (tracker row 142q, H6)", () => {
  afterEach(() => chooseTextLang("en"));

  it("follows the learner's choice: the track's title and description in Hinglish, marked en-IN, module and item titles with them", async () => {
    api.routes["GET /practice/demo/catalog"] = () => ({ body: { ...CATALOG, sheets: [] } });
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    api.routes["GET /practice/demo/tracks/dsa"] = bilingual(DSA, {
      title: "Placement ke liye DSA",
      description: "Sorting, searching aur **graphs**.",
      modules: [{ ...DSA.modules[0]!, title: "Sorting ka kram", items: [{ ...DSA.modules[0]!.items[0]!, title: "Stable sorting kya hai" }, DSA.modules[0]!.items[1]!] }, ...DSA.modules.slice(1)],
    });
    at(`/sheet/dsa?at=dsa-m2`);
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Placement ke liye DSA" })).toHaveAttribute("lang", "en-IN");
    expect(container.querySelector(".ls-about-body")).toHaveAttribute("lang", "en-IN");
    expect(screen.getByText("graphs", { selector: "strong" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Sorting ka kram/ })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    // English again: the open modules stay open, the words change.
    act(() => chooseTextLang("en"));
    expect(await screen.findByRole("heading", { level: 1, name: DSA.title })).toHaveAttribute("lang", "en");
    expect(screen.getByRole("link", { name: "Searching a sorted array" })).toBeInTheDocument();
  });
});
