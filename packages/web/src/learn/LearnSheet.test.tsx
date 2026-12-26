import { onlineManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { TrackView } from "../practice/client.ts";
import { PR } from "./problem-rows.tsx";
import { bilingual, DSA, fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { CATALOG, SHEET, SHEET_CARD } from "./fixtures-tp1.ts";
import { FM } from "./focus-mode.tsx";
import { filtersFrom, filtersQuery, fromTrack, SH } from "./LearnSheet.tsx";
import { keptView, viewKey } from "./learn-mode.ts";
import { T } from "./text.ts";
import { chooseTextLang, TEXT_KEY } from "./text-lang.ts";

/**
 * A sheet (TP1 L2b, #32-#38; tracker row 140, K2-4) against a fake of the practice site's API. A track shown as one
 * (a site without a live catalog sheet): the plan's track module by module with the learner's standing (words, not
 * colour alone), progress by level, the next item, folding, search and the to-do filter, another track at its
 * address, signed out, the states and the reading language. A catalog sheet: two levels in tables, the level
 * chips and the filters in the address, random unsolved, ⋯, a lesson ticked done, a bookmark, "Choose how you learn"
 * and Focus mode, the learners-now count only at the floor, share, and About / FAQ. Axe finds nothing.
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

describe("the sheet's pure parts", () => {
  it("reads and writes q, show and level in the address, keeping the rest of the query", () => {
    const f = filtersFrom("?learn_v2=1&q=sort&show=todo&level=3,1,9");
    expect(f.q).toBe("sort");
    expect(f.show).toBe("todo");
    expect([...f.levels].sort()).toEqual([1, 3]);
    expect(filtersQuery("?learn_v2=1&q=old", { ...f, q: " pair " })).toBe("?learn_v2=1&q=pair&show=todo&level=1%2C3");
    expect(filtersQuery("?q=x&show=done", { q: "", show: "all", levels: new Set() })).toBe("");
    expect(filtersFrom("?show=everything").show).toBe("all");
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

  it("calls an MCQ a quiz, says how many it leaves out of the count, and has no 0 / 0 for a module of quizzes", async () => {
    const quiz = (slug: string, title: string, status: "done" | null) => ({ kind: "problem" as const, slug, title, difficulty: null, estMinutes: 5, status, locked: false, languages: [] });
    const checks = { title: "Checks", done: 1, items: [quiz("which-sort", "Which sort is stable?", null), quiz("big-o", "What does O(n) say?", "done")] };
    api.routes["GET /practice/demo/tracks/dsa"] = () => ({ body: { ...DSA, items: 7, done: 3, modules: [checks, ...DSA.modules] } });
    at("/sheet");
    renderLearn();
    expect(await screen.findByText("5 lessons and problems, plus 2 quizzes, in 4 sections.")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: SH.sheetProgress })).toHaveAttribute("aria-valuetext", "2 of 5 done");
    expect(screen.getByText("2 quizzes, not counted")).toBeInTheDocument();
    // Up next: no level for it, so no empty place between two dots.
    const next = screen.getByRole("region", { name: SH.next });
    expect(within(next).getByText("Quiz · 5 min")).toBeInTheDocument();
    expect(within(next).getByRole("link", { name: SH.nextQuiz })).toBeInTheDocument();
    const module = screen.getByRole("button", { name: /·\s*Checks/ });
    expect(module).not.toHaveTextContent("/");
    expect(screen.queryByRole("progressbar", { name: /^Checks/ })).toBeNull();
    expect(screen.getAllByRole("rowheader").map((x) => x.textContent)).toEqual(["QuizWhich sort is stable?", "QuizWhat does O(n) say?"]);
  });

  it("opens the first module with any item not done, an MCQ too, though its counts leave the MCQ out", async () => {
    const quiz = { kind: "problem" as const, slug: "which-sort", title: "Which sort is stable?", difficulty: "easy" as const, estMinutes: 5, status: null, locked: false, languages: [] };
    api.routes["GET /practice/demo/tracks/dsa"] = () => ({ body: { ...DSA, modules: DSA.modules.map((m, i) => (i === 0 ? { ...m, items: [...m.items, quiz] } : m)) } });
    at("/sheet");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: DSA.title })).toBeInTheDocument();
    // Sorting's lesson and code problem are done (2 of 2 counted), but its MCQ is not: Sorting opens, not Searching.
    expect(screen.getByRole("button", { name: /·\s*Sorting/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /·\s*Searching/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("progressbar", { name: SH.sheetProgress })).toHaveAttribute("aria-valuetext", "2 of 5 done");
  });

  it("opens the plan's track: progress, levels, the next item, the first unfinished module open, standing in words", async () => {
    at("/sheet");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: DSA.title })).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: SH.sheetProgress })).toHaveAttribute("aria-valuetext", "2 of 5 done");
    const levels = screen.getByRole("group", { name: SH.byLevel });
    expect(within(levels).getByText("Easy").closest("li")).toHaveTextContent("Easy 1/1");
    expect(within(levels).getByText("Hard").closest("li")).toHaveTextContent("Hard 0/1");
    // The description is the About, Markdown drawn as elements.
    expect(screen.getByText("graphs", { selector: "strong" })).toBeInTheDocument();
    // Up next: the first item not done and not locked, a lesson, opened in Learn with its sheet.
    const next = screen.getByRole("region", { name: SH.next });
    expect(within(next).getByText("Searching a sorted array")).toBeInTheDocument();
    expect(within(next).getByRole("link", { name: /Read the lesson/ })).toHaveAttribute("href", `/practice/${SITE}/lessons/binary-search?track=dsa`);
    // Module 2 is open (Sorting is done); module 1 folded; one level, so no sub-section heading.
    expect(screen.getByRole("button", { name: /·\s*Searching/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /·\s*Sorting/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
    const pair = screen.getByRole("link", { name: "Pair with target sum" });
    expect(pair).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
    const row = pair.closest("tr")!;
    expect(row).toHaveTextContent(SH.stTried);
    // Its resources: the editorial, the learner's note, its bookmark (on: it is in Bookmarks).
    expect(within(row).getByRole("link", { name: "Editorial of Pair with target sum" })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum/editorial`);
    expect(await within(row).findByRole("img", { name: "You have a note on Pair with target sum" })).toBeInTheDocument();
    await waitFor(() => expect(within(row).getByRole("button", { name: "Save Pair with target sum" })).toHaveAttribute("aria-pressed", "true"));
    // The other tracks, the chosen one marked. A track never asks List or Focus mode.
    const sheets = screen.getByRole("navigation", { name: SH.sheets });
    expect(within(sheets).getByRole("link", { name: DSA.title })).toHaveAttribute("aria-current", "page");
    expect(screen.queryByText(SH.signedOut)).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: FM.title })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: /·\s*Graphs/ }));
    expect(screen.getByRole("link", { name: "Shortest paths" }).closest("tr")).toHaveTextContent(SH.stLocked);
    expect(screen.getByRole("img", { name: "Editorial of Shortest paths: needs Plus" })).toBeInTheDocument();
  });

  it("searches and filters every module, keeps the filters in the address, and opens another track at its address", async () => {
    at("/sheet?learn_v2=1");
    renderLearn();
    const search = await screen.findByRole("searchbox", { name: SH.search });
    await userEvent.type(search, "sort");
    // Matches open their modules; the rest go.
    expect(screen.getByRole("link", { name: "Sort colours" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Searching a sorted array" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Pair with target sum" })).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("3 match");
    expect(new URLSearchParams(window.location.search).get("q")).toBe("sort");
    expect(new URLSearchParams(window.location.search).get("learn_v2")).toBe("1");
    await userEvent.clear(search);
    await userEvent.click(screen.getByRole("radio", { name: /Done/ }));
    expect(screen.getByRole("link", { name: "Stable sorting" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Pair with target sum" })).not.toBeInTheDocument();
    expect(window.location.search).toContain("show=done");
    await userEvent.type(search, "zzz");
    expect(screen.getByText(SH.noMatch)).toBeInTheDocument();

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
    expect(screen.queryByRole("button", { name: SH.share })).not.toBeInTheDocument();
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
    await userEvent.click(await screen.findByRole("button", { name: SH.startFocus }));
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
  /** Opens the sheet and answers "Choose how you learn" with the list. */
  async function openList(path = "/sheet") {
    at(path);
    const view = renderLearn();
    const chooser = await screen.findByRole("dialog", { name: FM.title });
    await userEvent.click(within(chooser).getByRole("button", { name: new RegExp(`^${FM.list}`) }));
    expect(screen.queryByRole("dialog", { name: FM.title })).not.toBeInTheDocument();
    return view;
  }

  it("opens the live sheet: two levels in tables, the sheet's level names, resources, standing", async () => {
    const { container } = await openList();
    expect(screen.getByRole("heading", { level: 1, name: SHEET.title })).toBeInTheDocument();
    expect(screen.getByText(SHEET.subtitle)).toHaveAttribute("data-content");
    expect(screen.getByText("8 lessons and problems in 2 sections.")).toBeInTheDocument();
    // Below the floor: no count of learners.
    expect(screen.queryByText(/learning now/)).not.toBeInTheDocument();
    const levels = screen.getByRole("group", { name: SH.byLevel });
    expect(within(levels).getByText("Warm-up").closest("li")).toHaveTextContent("Warm-up 2/3");
    expect(within(levels).getByText("Stretch").closest("li")).toHaveTextContent("Stretch 0/1");
    // The first unfinished section open, its sub-sections as headings, each a table.
    expect(screen.getByRole("button", { name: /Getting started/ })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /DSA 1: array techniques/ })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("heading", { level: 3, name: /How to learn/ })).toBeInTheDocument();
    const output = screen.getByRole("region", { name: /Output format/ });
    expect(within(output).getByRole("columnheader", { name: SH.colEditorial })).toBeInTheDocument();
    expect(within(output).getByRole("rowheader", { name: /Sum of two/ })).toBeInTheDocument();
    expect(within(output).getByText("Steady")).toBeInTheDocument();
    expect(within(output).getAllByText(SH.stTried)).toHaveLength(1);
    // A video opens on its site; a lesson has no editorial.
    const hello = screen.getByRole("link", { name: "Hello, world" }).closest("tr")!;
    expect(within(hello).getByRole("link", { name: /Video for Hello, world/ })).toHaveAttribute("href", "https://www.youtube-nocookie.com/embed/abc");
    const lessonRow = screen.getByRole("link", { name: "How to learn coding" }).closest("tr")!;
    expect(lessonRow).toHaveClass("ls-is-done");
    expect(within(lessonRow).getByRole("checkbox", { name: "Mark How to learn coding done" })).toBeChecked();
    expect(within(lessonRow).getByRole("link", { name: "How to learn coding" })).toHaveAttribute("href", `/practice/${SITE}/lessons/how-to-learn-coding?track=dsa-cp&seq=dsa-cp`);
    expect(within(lessonRow).getAllByText(SH.none).length).toBeGreaterThan(0);
    // Every cell named for a phone's card.
    expect(hello.querySelectorAll("td[data-label]")).toHaveLength(6);
    expect(screen.getByText(SH.doneByJudge)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("filters by level from the address and the chips, picks a random item to do, and opens or folds every section", async () => {
    await openList("/sheet/dsa-cp?level=2");
    // Only Steady: both sections open, other levels gone.
    expect(screen.getByRole("button", { name: "Steady" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Sum of two" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Pair with target sum" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Hello, world" })).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("3 match");
    await userEvent.click(screen.getByRole("button", { name: "Stretch" }));
    expect(window.location.search).toContain("level=2%2C3");
    expect(screen.getByRole("link", { name: "Trapping rain water" })).toBeInTheDocument();
    // ⋯ clears them.
    await userEvent.click(screen.getByRole("button", { name: SH.more }));
    await userEvent.click(screen.getByRole("menuitem", { name: SH.reset }));
    expect(window.location.search).toBe("");
    expect(screen.getByRole("button", { name: /DSA 1: array techniques/ })).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(screen.getByRole("button", { name: SH.more }));
    await userEvent.click(screen.getByRole("menuitem", { name: SH.expandAll }));
    expect(screen.getByRole("button", { name: /DSA 1: array techniques/ })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("button", { name: SH.more }));
    await userEvent.click(screen.getByRole("menuitem", { name: SH.collapseAll }));
    expect(screen.getByRole("button", { name: /Getting started/ })).toHaveAttribute("aria-expanded", "false");
    // Random unsolved: the first item still to do (Math.random 0): exact-output.
    vi.spyOn(Math, "random").mockReturnValue(0);
    await userEvent.click(screen.getByRole("button", { name: SH.random }));
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/problems/exact-output?seq=dsa-cp`);
  });

  it("with hundreds of rows open lays out only the sections near the screen, every row still there; a short sheet as ever", async () => {
    const [first, ...rest] = SHEET.sections;
    const sub = first!.subsections[0]!;
    const rows = Array.from({ length: 220 }, (_, i) => ({ ...sub.items[0]!, slug: `row-${i}`, title: `Row ${i}`, status: null }));
    const view = await openList();
    await userEvent.click(screen.getByRole("button", { name: SH.more }));
    await userEvent.click(screen.getByRole("menuitem", { name: SH.expandAll }));
    expect(document.querySelectorAll(".ls-panel")).toHaveLength(2);
    expect(document.querySelectorAll(".ls-long")).toHaveLength(0);
    view.unmount();

    api.routes["GET /practice/demo/catalog/sheets/dsa-cp"] = bilingual({ ...SHEET, sections: [{ ...first!, subsections: [{ ...sub, items: rows }] }, ...rest] });
    renderLearn();
    await screen.findByRole("heading", { level: 1, name: SHEET.title });
    // One section of 220 rows open: past the mark, sized by its rows till it is laid out.
    expect(document.querySelector<HTMLElement>(".ls-long")!.style.getPropertyValue("--ls-rows")).toBe("220");
    expect(screen.getAllByRole("link", { name: /^Row \d+$/ })).toHaveLength(220);
  });

  it("asks for the site's tracks only when the catalog has no sheet to show", async () => {
    await openList();
    await act(async () => undefined);
    expect(api.calls.filter((c) => c.path === "/practice/demo/tracks")).toEqual([]);
  });

  it("a hand-picked sheet (its slug not its track's) keeps itself in every row, Next and Random unsolved", async () => {
    api.routes["GET /practice/demo/catalog"] = bilingual({ ...CATALOG, sheets: [...CATALOG.sheets, { ...SHEET_CARD, slug: "blind-75", title: "Blind 75" }] });
    api.routes["GET /practice/demo/catalog/sheets/blind-75"] = bilingual({ ...SHEET, slug: "blind-75", title: "Blind 75" });
    await openList("/sheet/blind-75");
    // A lesson row goes back to this sheet (`?seq=blind-75`), not to its track's own sheet (dsa-cp).
    expect(screen.getByRole("link", { name: "How to learn coding" })).toHaveAttribute("href", `/practice/${SITE}/lessons/how-to-learn-coding?track=dsa-cp&seq=blind-75`);
    expect(screen.getByRole("link", { name: "Hello, world" })).toHaveAttribute("href", `/practice/${SITE}/problems/hello-world?seq=blind-75`);
    expect(screen.getByRole("link", { name: SH.nextProblem })).toHaveAttribute("href", `/practice/${SITE}/problems/exact-output?seq=blind-75`);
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

    it("stands among its section's plans, under Study Plans, its problems at a glance", async () => {
      localStorage.setItem(viewKey(SITE), "list");
      at("/sheet/first-fifty");
      renderLearn(SITE);
      await screen.findByRole("heading", { level: 1, name: "First fifty" });
      const strip = screen.getByRole("navigation", { name: "Interview lists" });
      expect(within(strip).getAllByRole("link").map((a) => a.textContent)).toEqual(["First fifty", "Top hundred"]);
      // Its progress is in its head, its problems a square each, and every section is open.
      expect(screen.getByRole("progressbar", { name: SH.sheetProgress }).closest(".ph-head")).not.toBeNull();
      const squares = within(screen.getByRole("list", { name: PR.squares[0] })).getAllByRole("link");
      expect(squares.length).toBeGreaterThan(0);
      expect(squares[0]).toHaveAttribute("href", expect.stringContaining("?seq=first-fifty"));
      for (const section of document.querySelectorAll(".ls-mod-btn")) expect(section).toHaveAttribute("aria-expanded", "true");
      expect(screen.queryByRole("group", { name: SH.byLevel })).toBeNull();
      const crumbs = screen.getByRole("navigation", { name: T.breadcrumb[0] });
      expect(within(crumbs).getByRole("link", { name: "Study Plans" })).toHaveAttribute("href", `/practice/${SITE}/study-plans`);
      expect(document.querySelector('.ln-side a[aria-current="page"]')).toHaveTextContent("Study Plans");
    });

    it("is not opened by the bare sheet, nor among another sheet's others", async () => {
      localStorage.setItem(viewKey(SITE), "list");
      at("/sheet");
      renderLearn(SITE);
      await screen.findByRole("heading", { level: 1, name: SHEET.title });
      expect(screen.queryByRole("link", { name: "First fifty" })).toBeNull();
      expect(screen.queryByRole("list", { name: PR.squares[0] })).toBeNull();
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

  it("ticks a lesson done and saves a problem to Bookmarks", async () => {
    const first = SHEET.sections[0]!;
    const lesson = { ...first.subsections[0]!.items[0]!, status: null };
    api.routes["GET /practice/demo/catalog/sheets/dsa-cp"] = bilingual({
      ...SHEET,
      sections: [{ ...first, subsections: [{ ...first.subsections[0]!, items: [lesson, first.subsections[0]!.items[1]!] }, first.subsections[1]!] }, SHEET.sections[1]!],
    });
    api.routes["POST /practice/demo/lessons/how-to-learn-coding/done"] = () => ({ body: { coins: 0 } });
    api.routes["PUT /practice/demo/lists/Bookmarks/exact-output"] = () => ({ status: 204, body: null });
    await openList();
    await userEvent.click(screen.getByRole("checkbox", { name: "Mark How to learn coding done" }));
    await waitFor(() => expect(api.calls.some((c) => c.method === "POST" && c.path.endsWith("/lessons/how-to-learn-coding/done"))).toBe(true));
    const save = await screen.findByRole("button", { name: "Save Exact output" });
    expect(save).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(save);
    await waitFor(() => expect(api.calls.some((c) => c.method === "PUT" && c.path.endsWith("/lists/Bookmarks/exact-output"))).toBe(true));
  });

  it("asks List or Focus mode on the first opening; Focus kept opens the next item in the sheet's order", async () => {
    at("/sheet");
    const { container, unmount } = renderLearn();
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

    // Kept: opening the sheet goes on in Focus mode once, then stays the list (back from an item), without asking.
    sessionStorage.clear();
    at("/sheet/dsa-cp");
    const again = renderLearn();
    await waitFor(() => expect(window.location.pathname).toBe(`/practice/${SITE}/problems/exact-output`));
    again.unmount();
    at("/sheet/dsa-cp");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: SHEET.title })).toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: FM.title })).not.toBeInTheDocument();
    // "Change learning view" forgets the kept choice and asks again.
    await userEvent.click(screen.getByRole("button", { name: SH.more }));
    await userEvent.click(screen.getByRole("menuitem", { name: SH.changeView }));
    expect(localStorage.getItem(viewKey(SITE))).toBeNull();
    const asked = await screen.findByRole("dialog", { name: FM.title });
    await userEvent.keyboard("{Escape}");
    expect(asked).not.toBeInTheDocument();
  });

  it("back on the sheet after choosing Focus mode, the list stays (no second jump that would trap Back)", async () => {
    at("/sheet/dsa-cp");
    const first = renderLearn();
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

  it("asks once per sheet when the choice is not kept; Start focus mode opens the next item", async () => {
    const { unmount } = await openList();
    await userEvent.click(screen.getByRole("button", { name: SH.startFocus }));
    expect(`${window.location.pathname}${window.location.search}`).toBe(`/practice/${SITE}/problems/exact-output?seq=dsa-cp`);
    unmount();
    // Not asked again on this sheet.
    at("/sheet/dsa-cp");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: SHEET.title })).toBeInTheDocument();
    expect(screen.queryByRole("dialog", { name: FM.title })).not.toBeInTheDocument();
  });

  it("shows learners now only when the API counts them (at the floor), and shares progress signed in", async () => {
    api.routes["GET /practice/demo/catalog/sheets/dsa-cp"] = bilingual({ ...SHEET, online: 64 });
    const share = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "share", { value: share, configurable: true });
    try {
      await openList();
      expect(screen.getByText("64 learning now")).toBeInTheDocument();
      await userEvent.click(screen.getByRole("button", { name: SH.share }));
      expect(share).toHaveBeenCalledWith({ title: SHEET.title, text: "I have done 3 of 8 in DSA and CP sheet.", url: `${window.location.origin}/practice/${SITE}/sheet/dsa-cp` });
    } finally {
      delete (navigator as { share?: unknown }).share;
    }
  });

  it("About and FAQ at the bottom: Know more goes there; the FAQ opens a question", async () => {
    const { container } = await openList();
    await userEvent.click(screen.getByRole("button", { name: SH.knowMore }));
    expect(screen.getByRole("heading", { level: 2, name: SH.about })).toHaveFocus();
    expect(screen.getByText("Focus mode", { selector: "strong" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("tab", { name: SH.faqTab }));
    const question = screen.getByText(SHEET.faq[0]!.q);
    await userEvent.click(question);
    expect(question.closest("details")).toHaveAttribute("open");
    expect(await violations(container)).toEqual([]);
  });

  it("signed out: no ticks, no bookmarks of problems, no share; a lesson saves on the device", async () => {
    localStorage.removeItem(SESSION);
    const { container } = await openList();
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Save Exact output" })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Save How to learn coding" }));
    expect(screen.getByRole("button", { name: "Save How to learn coding" })).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse(localStorage.getItem("parikshaa.learn.lessons.saved") ?? "[]")).toEqual([{ slug: "how-to-learn-coding", title: "How to learn coding" }]);
    expect(screen.queryByRole("button", { name: SH.share })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("a sheet with nothing in it says so and does not ask", async () => {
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
    at("/sheet/dsa");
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
