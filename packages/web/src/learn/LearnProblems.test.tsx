import { onlineManager } from "@tanstack/react-query";
import { act, configure, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ProblemSummary } from "../practice/client.ts";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { CATALOG, PROGRESS, SHEET_CARD } from "./fixtures-tp1.ts";
import { DEFAULT_LEARN_CONFIG, type LearnConfig } from "@parikshaa/core/browser";
import type { CompanyCard } from "../practice/client.ts";
import { byAcceptance, filterProblems, groupProblems, sameTopic, mostAsked, PB, PV, readParams, stagesOf, withPatterns, writeParams } from "./LearnProblems.tsx";
import { topicsOf } from "@parikshaa/core/topics";
import { FP, stageAt, stagesOfParts } from "./family-path.tsx";
import { pagesToName } from "./page-kit.tsx";
import { PC } from "./plan-cards.tsx";
import { PR } from "./problems-rail.tsx";
import { TT } from "./topic-tiles.tsx";
import { chooseTextLang, TEXT_KEY } from "./text-lang.ts";

// The first page of a file loads its chunk, slowly on a busy machine.
configure({ asyncUtilTimeout: 5_000 });

/**
 * Problems, Learn's bank (tracker row 140, K2-4), against a fake of the
 * practice site's API: the sheets with progress, every problem with the
 * learner's standing in words, search and the filters (topic, level, standing,
 * pattern, company), 50 at a time; signed out without standing; the states;
 * axe finding nothing.
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const en = (tri: readonly [string]) => tri[0];
const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
const problem = (slug: string, title: string, extra: Partial<ProblemSummary> = {}): ProblemSummary => ({
  slug,
  title,
  difficulty: "easy",
  tags: [],
  patterns: [],
  companies: [],
  kind: "code",
  acceptance: 0.5,
  solvedBy: 10,
  status: null,
  ...extra,
});
const PROBLEMS: readonly ProblemSummary[] = [
  problem("pair-sum", "Pair with target sum", { difficulty: "medium", tags: ["arrays"], patterns: ["Two pointers"], companies: [{ slug: "infosys", name: "Infosys" }], status: "attempted", acceptance: 0.42, solvedBy: 120 }),
  problem("valid-brackets", "Valid brackets", { tags: ["stack"], patterns: ["Stacks and queues"], status: "solved", acceptance: 0.71 }),
  problem("bellman", "Shortest paths", { difficulty: "hard", tags: ["graphs"], acceptance: null, solvedBy: 0 }),
  ...Array.from({ length: 60 }, (_, i) => problem(`extra-${i}`, `Practice set ${String(i + 1).padStart(2, "0")}`, { tags: ["arrays"] })),
];

/** The filters behind "More filters": views, patterns, companies, the course's stages. */
const moreFilters = async () => userEvent.click(await screen.findByRole("button", { name: PV.moreFilters }));

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
  api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: PROBLEMS } });
  api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [{ slug: "dsa", title: "DSA for placements", description: "", modules: 3, items: 5, done: 2 }] } });
});
afterEach(() => {
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
  document.documentElement.removeAttribute("data-theme");
});

describe("the problems bank", () => {
  it("counts a sheet as its own page does, leaving quizzes out; a sheet of quizzes has no 0 / 0", async () => {
    api.routes["GET /practice/demo/tracks"] = () => ({
      body: {
        tracks: [
          { slug: "dsa", title: "DSA for placements", description: "", modules: 3, items: 5, done: 2, progress: { done: 1, total: 2 } },
          { slug: "cs", title: "CS quizzes", description: "", modules: 1, items: 4, done: 1, progress: { done: 0, total: 0 } },
        ],
      },
    });
    at("/practice");
    renderLearn();
    const sheet = (await screen.findByText("DSA for placements")).closest("a")!;
    expect(sheet).toHaveTextContent("DSA for placements 1 of 2 done");
    expect(screen.getByText("CS quizzes").closest("a")!).toHaveTextContent(/^CS quizzes$/);
  });

  it("leaves a study plan's track and the mocks' out of the sheets, with the way to every plan beside them while that screen is on", async () => {
    const track = (slug: string, title: string) => ({ slug, title, description: "", modules: 1, items: 2, done: 0 });
    api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [track("dsa", "DSA for placements"), track("plan-first-fifty", "First fifty"), track("company-mocks", "Company mocks")] } });
    const withOn = (on: readonly string[]) => ({ ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: on.includes(s.id) ? "on" : s.state })) });
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withOn(["practice", "study-plans"]) });
    at("/practice");
    const first = renderLearn(SITE, { launch: "switch" });
    const row = await screen.findByRole("list", { name: PC.plans });
    expect(within(row).getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByRole("link", { name: PC.all })).toHaveAttribute("href", `/practice/${SITE}/study-plans`);
    first.unmount();
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withOn(["practice"]) });
    renderLearn(SITE, { launch: "switch" });
    expect(await screen.findByRole("list", { name: PC.plans })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: PC.all })).toBeNull();
  });

  it("has the catalog's study plans above the list, the ones begun first, and a way to move along them", async () => {
    const plan = (slug: string, title: string, group: string, done: number) => ({ ...SHEET_CARD, slug, title, group, live: true, stats: { ...SHEET_CARD.stats, problems: 50 }, progress: { done, total: 50 } });
    api.routes["GET /practice/demo/catalog"] = () => ({ body: { ...CATALOG, sheets: [plan("sql-50", "SQL 50", "plan-sql", 0), plan("interview-75", "Interview 75", "plan-interview", 0), plan("dp-50", "DP 50", "plan-topic", 3), plan("mine", "Not a plan", "sheet", 9)] } });
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: { ...DEFAULT_LEARN_CONFIG, launch: false, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "practice" || s.id === "study-plans" ? { ...s, state: "on" } : s)) } });
    at("/practice");
    renderLearn(SITE, { launch: "switch" });
    const row = await screen.findByRole("list", { name: PC.plans });
    await waitFor(() => expect(within(row).getAllByRole("link").map((a) => a.textContent)).toEqual(["DP 50 3 of 50 done", "Interview 75 50 problems", "SQL 50 50 problems"]));
    expect(within(row).getAllByRole("link")[0]).toHaveAttribute("href", `/practice/${SITE}/sheet/dp-50`);
    const moved = vi.fn();
    row.scrollBy = moved as never;
    await userEvent.click(screen.getByRole("button", { name: PC.after }));
    expect(moved).toHaveBeenCalledTimes(1);
  });

  it("lists the sheets and the problems with the learner's standing in words, 50 to a page", async () => {
    at("/practice");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "DSA Problems" })).toBeInTheDocument();
    expect(await screen.findByRole("searchbox", { name: en(PB.search) })).toHaveAttribute("placeholder", "Search 63 problems");
    expect(screen.getByRole("link", { name: "DSA for placements 2 of 5 done" })).toHaveAttribute("href", `/practice/${SITE}/sheet/dsa`);
    const row = screen.getByRole("link", { name: "Pair with target sum" }).closest("tr")!;
    expect(row).toHaveTextContent(en(PB.tried));
    expect(row).toHaveTextContent("Asked at Infosys");
    expect(row).toHaveTextContent("42%, solved by 120");
    expect(screen.getByRole("link", { name: "Pair with target sum" })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
    expect(screen.getByRole("link", { name: "Shortest paths" }).closest("tr")).toHaveTextContent("–, solved by 0");
    expect(screen.getByRole("status")).toHaveTextContent("63 of 63 problems");
    expect(screen.getAllByRole("row")).toHaveLength(51);
    expect(await violations(container)).toEqual([]);
    const pages = screen.getByRole("navigation", { name: "Pages" });
    expect(pages).toHaveTextContent("1 to 50 of 63");
    expect(within(pages).getByRole("button", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
    expect(within(pages).getByRole("button", { name: "Previous page" })).toBeDisabled();
    await userEvent.click(within(pages).getByRole("button", { name: "Next page" }));
    expect(screen.getAllByRole("row")).toHaveLength(14);
    expect(within(pages).getByRole("button", { name: "Next page" })).toBeDisabled();
    expect(pages).toHaveTextContent("51 to 63 of 63");
    await userEvent.selectOptions(within(pages).getByRole("combobox", { name: "Per page" }), "10");
    expect(pages).toHaveTextContent("1 to 10 of 63");
    await userEvent.click(within(pages).getByRole("button", { name: "Page 7" }));
    expect(pages).toHaveTextContent("61 to 63 of 63");
    await userEvent.click(within(pages).getByRole("button", { name: "Page 1" }));
    expect(screen.getAllByRole("row")).toHaveLength(11);
  });

  it("searches and filters by topic, level, standing, pattern and company; clears them", async () => {
    at("/practice");
    renderLearn();
    await userEvent.type(await screen.findByRole("searchbox", { name: en(PB.search) }), "pair");
    expect(screen.getByRole("status")).toHaveTextContent("1 of 63 problems");
    await userEvent.click(screen.getByRole("button", { name: en(PB.clear) }));
    await userEvent.click(screen.getByRole("button", { name: /^Stacks and queues/ }));
    expect(screen.getByRole("button", { name: /^Stacks and queues/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Valid brackets" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 of 63 problems");
    await userEvent.click(screen.getByRole("button", { name: /^Stacks and queues/ }));
    const levels = screen.getByRole("combobox", { name: en(PB.level) });
    await userEvent.selectOptions(levels, "Hard");
    expect(screen.getByRole("status")).toHaveTextContent("1 of 63 problems");
    await userEvent.selectOptions(levels, "all");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(PB.status) }), "solved");
    expect(screen.getByRole("link", { name: "Valid brackets" })).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(PB.status) }), "all");
    await moreFilters();
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(PB.company) }), "infosys");
    expect(screen.getByRole("status")).toHaveTextContent("1 of 63 problems");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(PB.pattern) }), "Two pointers");
    await userEvent.type(screen.getByRole("searchbox", { name: en(PB.search) }), "zzz");
    expect(screen.getByText(en(PB.noMatch))).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: en(PB.clear) }));
    expect(screen.getByRole("status")).toHaveTextContent("63 of 63 problems");
  });

  it("filters in the site's order", () => {
    const keep = filterProblems(PROBLEMS, { text: "", level: "all", status: "todo", topic: "arrays", pattern: "", company: "" });
    expect(keep.map((p) => p.slug).slice(0, 2)).toEqual(["extra-0", "extra-1"]);
    expect(filterProblems(PROBLEMS, { text: "  VALID ", level: "easy", status: "solved", topic: null, pattern: "", company: "" }).map((p) => p.slug)).toEqual(["valid-brackets"]);
  });

  it("reads ?topic= as a tag or its slug (the dashboard's popular topics link by slug)", () => {
    const tagged = [problem("dp-1", "Climb stairs", { tags: ["Dynamic Programming"] }), problem("hm-1", "Two sum", { tags: ["hash map"] })];
    expect(sameTopic("Dynamic Programming", "dynamic-programming")).toBe(true);
    expect(sameTopic("hash map", "hash map")).toBe(true);
    expect(sameTopic("hash map", "hash")).toBe(false);
    // A topic's name is not its slug: "Math" holds more than the tag "math", which the dashboard counts.
    const math = [problem("m-1", "Digits", { tags: ["math"], patterns: ["Math"] }), problem("m-2", "Primes", { tags: ["number-theory"], patterns: ["Math"] })];
    const kept = (topic: string) => filterProblems(math, { text: "", level: "all", status: "all", topic, pattern: "", company: "" }).map((p) => p.slug);
    expect(kept("math")).toEqual(["m-1"]);
    expect(kept("Math")).toEqual(["m-1", "m-2"]);
    const by = (topic: string) => filterProblems(tagged, { text: "", level: "all", status: "all", topic, pattern: "", company: "" }).map((p) => p.slug);
    expect(by("dynamic-programming")).toEqual(["dp-1"]);
    expect(by("hash-map")).toEqual(["hm-1"]);
  });

  it("lists and counts code problems only, their topics and companies too; a quiz-only site keeps its list", async () => {
    const quiz = [problem("stable-quiz", "Which sort is stable?", { kind: "mcq", tags: ["arrays", "graphs"], companies: [{ slug: "tcs", name: "TCS" }] }), problem("discount", "What is the discount?", { kind: "numeric", tags: ["arrays"] })];
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [...quiz, ...PROBLEMS] } });
    at("/practice");
    const { unmount } = renderLearn();
    expect(await screen.findByText(`${PROBLEMS.length} of ${PROBLEMS.length} problems`)).toBeInTheDocument();
    expect(screen.queryByText("Which sort is stable?")).toBeNull();
    expect(screen.getByRole("button", { name: /^Arrays/ })).toHaveTextContent("Arrays61");
    await moreFilters();
    expect(within(screen.getByRole("combobox", { name: en(PB.company) })).queryByRole("option", { name: "TCS" })).toBeNull();
    unmount();

    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: quiz } });
    renderLearn();
    expect(await screen.findByText("2 of 2 problems")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Which sort is stable?" })).toBeInTheDocument();
  });

  it("signed out: no standing filter, a way to sign in; empty, failed and offline", async () => {
    localStorage.removeItem(SESSION);
    at("/practice");
    const first = renderLearn();
    expect(await screen.findByText(PR.signedOut)).toBeInTheDocument();
    expect(screen.queryByRole("combobox", { name: en(PB.status) })).not.toBeInTheDocument();
    expect(api.calls.every((c) => c.auth === null)).toBe(true);
    expect(await violations(first.container)).toEqual([]);
    first.unmount();

    localStorage.setItem(SESSION, "pl_good");
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [] } });
    const second = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: en(PB.noneTitle) })).toBeInTheDocument();
    second.unmount();

    api.routes["GET /practice/demo/problems"] = () => ({ status: 500, body: { error: "internal", message: "boom" } });
    const third = renderLearn();
    expect(await screen.findByRole("button", { name: /Try again/ })).toBeInTheDocument();
    expect(await violations(third.container)).toEqual([]);
    third.unmount();

    act(() => onlineManager.setOnline(false));
    renderLearn();
    await waitFor(() => expect(screen.getByText("This shows once the network is back.")).toBeInTheDocument());
    expect(within(screen.getByRole("main")).getByRole("heading", { level: 1 })).toHaveTextContent("Problems");
  });
});

describe("the list in pieces", () => {
  const NUMBERED = PROBLEMS.map((p, i) => ({ ...p, no: i + 1, languages: ["cpp"] }));
  const OTHER = problem("loose-end", "A loose end", { tags: ["arrays"], languages: ["cpp"] });
  const ALL = [...NUMBERED, OTHER];
  const START = { problems: NUMBERED.slice(0, 50), start: { total: 64, numbered: 63, topics: [{ name: "Arrays", problems: 62 }, { name: "Stacks and queues", problems: 1 }], allTopics: 3, languages: ["cpp", "java"] } };
  /** The pieces asked for, in order; the rest waits for `rest`. */
  const inPieces = () => {
    const asked: (string | null)[] = [];
    const held: { rest: (answer?: object) => void } = { rest: () => undefined };
    api.routes["GET /practice/demo/problems"] = (url) => {
      const part = url.searchParams.get("part");
      asked.push(part);
      return part === "start" ? { body: START } : new Promise((resolve) => (held.rest = (answer = { body: { problems: ALL } }) => resolve(answer as never)));
    };
    return { asked, held };
  };

  it("shows the first page, the counts and the topics from the start, and asks for the rest after it", async () => {
    const { asked, held } = inPieces();
    at("/practice");
    const { container } = renderLearn();
    expect(await screen.findByRole("link", { name: /Pair with target sum/ })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum?order=course`);
    expect(asked).toEqual(["start", "code"]);
    expect(within(screen.getByRole("table")).getAllByRole("row")).toHaveLength(51);
    expect(screen.getByRole("searchbox", { name: en(PB.search) })).toHaveAttribute("placeholder", "Search 64 problems");
    expect(screen.getByText("63 of 63 problems")).toBeInTheDocument();
    const topics = within(screen.getByRole("group", { name: TT.topics }));
    expect(topics.getByRole("button", { name: /Arrays/ })).toHaveTextContent("62");
    expect(topics.getByRole("button", { name: "1 more" })).toBeInTheDocument();
    // Nothing is picked at random, or said of where the learner is, from a part.
    expect(screen.getByRole("button", { name: en(PB.random) })).toBeDisabled();
    expect(await violations(container)).toEqual([]);

    await act(async () => held.rest());
    await waitFor(() => expect(screen.getByRole("button", { name: en(PB.random) })).toBeEnabled());
    expect(screen.getByText("63 of 63 problems")).toBeInTheDocument();
    expect(asked).toEqual(["start", "code"]);
  });

  it("a search typed, a filter or a later page waits for the rest and then says what it finds; no \"none\" before", async () => {
    const { held } = inPieces();
    at("/practice");
    renderLearn();
    const search = await screen.findByRole("searchbox", { name: en(PB.search) });
    await userEvent.type(search, "set 60");
    expect(screen.queryByText(en(PB.noMatch))).toBeNull();
    expect(screen.queryByRole("table")).toBeNull();
    await act(async () => held.rest());
    // What was typed stays, with the page.
    expect(await screen.findByRole("link", { name: /Practice set 60/ })).toBeInTheDocument();
    expect(search).toHaveValue("set 60");
    expect(screen.getByText("1 of 63 problems")).toBeInTheDocument();
  });

  it("the second page is there with the rest", async () => {
    const { held } = inPieces();
    at("/practice");
    renderLearn();
    await screen.findByRole("link", { name: /Pair with target sum/ });
    await userEvent.click(screen.getByRole("button", { name: /Next/ }));
    expect(screen.queryByRole("table")).toBeNull();
    await act(async () => held.rest());
    expect(within(await screen.findByRole("table")).getAllByRole("row")).toHaveLength(14);
  });

  it("keeps the first page when the rest cannot come, and offers it again where it is needed", async () => {
    const { asked, held } = inPieces();
    at("/practice");
    renderLearn();
    await screen.findByRole("link", { name: /Pair with target sum/ });
    await act(async () => held.rest({ status: 500, body: { error: "internal", message: "boom" } }));
    expect(screen.getByRole("link", { name: /Pair with target sum/ })).toBeInTheDocument();
    await userEvent.type(screen.getByRole("searchbox", { name: en(PB.search) }), "loose");
    await userEvent.click(await screen.findByRole("button", { name: /Try again/ }));
    await waitFor(() => expect(asked).toEqual(["start", "code", "code"]));
    await act(async () => held.rest());
    expect(await screen.findByText("0 of 63 problems")).toBeInTheDocument();
  });

  it("a site whose list is no longer than its start is asked once, and is searched at once", async () => {
    const asked: (string | null)[] = [];
    api.routes["GET /practice/demo/problems"] = (url) => {
      asked.push(url.searchParams.get("part"));
      return { body: { problems: NUMBERED.slice(0, 3), start: { total: 3, numbered: 3, topics: [], allTopics: 0, languages: ["cpp"] } } };
    };
    at("/practice?topic=stack");
    renderLearn();
    expect(await screen.findByText("1 of 3 problems")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: en(PB.random) })).toBeEnabled();
    expect(asked).toEqual(["start"]);
  });

  it("asks for the whole at once when the start cannot come; SQL Problems asks for its own alone", async () => {
    const asked: (string | null)[] = [];
    api.routes["GET /practice/demo/problems"] = (url) => {
      const part = url.searchParams.get("part");
      asked.push(part);
      return part === "start" ? { status: 500, body: { error: "internal", message: "boom" } } : { body: { problems: part === "sql" ? [problem("q", "A query", { languages: ["sql"] })] : ALL } };
    };
    at("/practice");
    const first = renderLearn();
    expect(await screen.findByRole("link", { name: /Pair with target sum/ })).toBeInTheDocument();
    expect(asked).toEqual(["start", "code"]);
    first.unmount();
    at("/sql");
    renderLearn();
    expect(await screen.findByRole("link", { name: /A query/ })).toBeInTheDocument();
    expect(asked.slice(2)).toEqual(["sql"]);
  });
});

describe("titles in the reading language (tracker row 142q, H6)", () => {
  afterEach(() => chooseTextLang("en"));

  it("follow the learner's choice: Hinglish where a problem has it, marked en-IN, the rest English; the search finds them", async () => {
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    api.routes["GET /practice/demo/problems"] = (url) => ({
      body: {
        problems: [
          problem("pair-sum", url.searchParams.get("textLang") === "hi-Latn" ? "Target sum wali jodi" : "Pair with target sum", { textLanguages: ["en", "hi-Latn"] }),
          problem("valid-brackets", "Valid brackets", { textLanguages: ["en"] }),
        ],
      },
    });
    api.routes["GET /practice/demo/tracks"] = (url) => ({
      body: {
        tracks: [
          url.searchParams.get("textLang") === "hi-Latn"
            ? { slug: "dsa", title: "Placement ke liye DSA", description: "", modules: 3, items: 5, done: 2, textLanguage: "hi-Latn", textLanguages: ["en", "hi-Latn"] }
            : { slug: "dsa", title: "DSA for placements", description: "", modules: 3, items: 5, done: 2 },
        ],
      },
    });
    at("/practice");
    const { container } = renderLearn();
    const hinglish = await screen.findByRole("link", { name: "Target sum wali jodi" });
    expect(hinglish.querySelector("[lang]")).toHaveAttribute("lang", "en-IN");
    expect(screen.getByRole("link", { name: "Valid brackets" }).querySelector("[lang]")).toHaveAttribute("lang", "en");
    expect(await screen.findByText("Placement ke liye DSA")).toHaveAttribute("lang", "en-IN");
    expect(api.calls.filter((c) => c.path === "/practice/demo/problems")).toHaveLength(1);
    await userEvent.type(screen.getByRole("searchbox", { name: en(PB.search) }), "jodi");
    expect(screen.getByText("1 of 2 problems")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    // Back to English, from another page's switch: the list follows.
    act(() => chooseTextLang("en"));
    expect(await screen.findByText("DSA for placements")).toBeInTheDocument();
  });

  it("mark each title in the language it is on show in, while a switch waits for the other", async () => {
    let release: (() => void) | null = null;
    const list = (url: URL) => ({
      body: { problems: [problem("pair-sum", url.searchParams.get("textLang") === "hi-Latn" ? "Target sum wali jodi" : "Pair with target sum", { textLanguages: ["en", "hi-Latn"] })] },
    });
    api.routes["GET /practice/demo/problems"] = (url) => (url.searchParams.get("textLang") === "hi-Latn" ? new Promise((resolve) => (release = () => resolve(list(url)))) : list(url));
    at("/practice");
    renderLearn();
    const english = await screen.findByRole("link", { name: "Pair with target sum" });
    act(() => chooseTextLang("hi-Latn"));
    await waitFor(() => expect(release).not.toBeNull());
    expect(english.querySelector("[lang]")).toHaveAttribute("lang", "en");
    await act(async () => release?.());
    expect((await screen.findByRole("link", { name: "Target sum wali jodi" })).querySelector("[lang]")).toHaveAttribute("lang", "en-IN");
  });
});

describe("practice views, the address, the ring and the company panel (TP1 L5b)", () => {
  const ASKED: readonly ProblemSummary[] = [
    problem("pair-sum", "Pair with target sum", { tags: ["arrays", "hashing", "two-pointers", "sorting", "greedy"], patterns: ["Two pointers"], companies: [{ slug: "infosys", name: "Infosys" }, { slug: "tcs", name: "TCS" }], asked: 3 }),
    problem("valid-brackets", "Valid brackets", { tags: ["stack"], patterns: ["Stacks and queues"], companies: [{ slug: "infosys", name: "Infosys" }], status: "solved", asked: 7 }),
    problem("bellman", "Shortest paths", { difficulty: "hard", tags: ["graphs"], patterns: ["Graphs"], asked: 0 }),
  ];
  const COMPANIES: readonly CompanyCard[] = [
    { slug: "infosys", name: "Infosys", problems: 2, experiences: 0, logo: null, region: "india" },
    { slug: "tcs", name: "TCS", problems: 1, experiences: 0, logo: null, region: "india" },
    { slug: "acme", name: "Acme", problems: 4, experiences: 0, logo: "/api/practice/demo/companies/acme/logo?v=1", region: "global" },
    { slug: "quiet", name: "Quiet Corp", problems: 0, experiences: 0, logo: null, region: "global" },
  ];
  const withScreens = (on: readonly string[], more: Partial<LearnConfig> = {}): LearnConfig => ({
    ...DEFAULT_LEARN_CONFIG,
    ...more,
    screens: DEFAULT_LEARN_CONFIG.screens.map((x) => ({ ...x, state: on.includes(x.id) ? "on" : x.state })),
  });
  beforeEach(() => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: ASKED } });
    api.routes["GET /practice/demo/companies"] = () => ({ body: { companies: COMPANIES } });
    api.routes["PUT /practice/demo/lists/Bookmarks/valid-brackets"] = () => ({ status: 204, body: null });
    api.routes["DELETE /practice/demo/lists/Bookmarks/pair-sum"] = () => ({ status: 204, body: null });
  });
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("reads and writes the view and filters in the address, and keeps the rest of it", () => {
    expect(readParams("?view=asked&topic=dp&company=infosys&pattern=Two%20pointers&level=hard")).toEqual({ view: "asked", topic: "dp", company: "infosys", pattern: "Two pointers", level: "hard" });
    expect(readParams("?view=nope&company=../x&level=extreme")).toEqual({ view: "all", topic: null, company: "", pattern: "", level: "all" });
    expect(writeParams("?track=dsa&view=asked", { view: "company", topic: "dp", company: "", pattern: "", level: "all" })).toBe("?track=dsa&view=company&topic=dp");
    expect(writeParams("?view=asked", { view: "all", topic: null, company: "", pattern: "", level: "all" })).toBe("");
  });

  it("groups by company and by pattern, most problems first, and sorts by how often asked", () => {
    const byCompany = groupProblems(ASKED, "company");
    expect(byCompany.groups.map((g) => [g.name, g.problems.length])).toEqual([
      ["Infosys", 2],
      ["TCS", 1],
    ]);
    expect(byCompany.without).toBe(1);
    expect(groupProblems(ASKED, "pattern").groups.map((g) => g.name)).toEqual(["Graphs", "Stacks and queues", "Two pointers"]);
    expect(mostAsked(ASKED).map((p) => p.slug)).toEqual(["valid-brackets", "pair-sum"]);
  });

  it("offers topics by name, most problems first: never a stage, a type or a language", () => {
    const tagged = [
      problem("a", "A", { tags: ["s1", "arrays", "64-bit", "two-pointers"], patterns: ["Two pointers"] }),
      problem("b", "B", { tags: ["dsa", "c++", "arrays", "1-based"] }),
      problem("c", "C", { tags: ["java", "classes-and-objects"] }),
    ];
    expect(topicsOf(tagged)).toEqual([["Arrays", 2], ["Two pointers", 1]]);
    expect(filterProblems(tagged, { text: "", level: "all", status: "all", topic: "Arrays", pattern: "", company: "" })).toHaveLength(2);
    // SQL has topics of its own (core sql-topics.ts), for the many tags its writers use.
    expect(topicsOf([problem("q", "Q", { tags: ["sql", "joins"] }), problem("r", "R", { tags: ["sql", "s2", "filtering", "joins"] })])).toEqual([["Joins", 2], ["Select and filter", 1]]);
    // One with a tag that belongs to none of them shows that tag beside the others' topics.
    expect(topicsOf([problem("q", "Q", { languages: ["sql"], tags: ["joins", "sorting"], patterns: ["Sorting"] }), problem("r", "R", { languages: ["sql"], tags: ["my-topic"] })])).toEqual([["Joins", 1], ["my-topic", 1], ["Sorting and limits", 1]]);
    // Staff's own pattern with a plain topic's name: one topic, counted once.
    expect(topicsOf([problem("a", "A", { tags: ["arrays"], patterns: ["Arrays"] })])).toEqual([["Arrays", 1]]);
  });

  it("puts on each chip the number its filter keeps, in a bank of code and SQL problems", () => {
    const bank = [
      problem("q", "Q", { languages: ["sql"], tags: ["sql", "joins", "ties"] }),
      problem("r", "R", { languages: ["sql"], tags: ["sql", "joins"] }),
      problem("a", "A", { tags: ["arrays", "ties"] }),
      problem("b", "B", { tags: ["arrays", "ties"] }),
      problem("c", "C", { tags: ["ties", "64-bit"] }),
    ];
    const chips = topicsOf(bank);
    expect(chips).toEqual([["Arrays", 2], ["Joins", 2], ["Ranking", 1]]);
    for (const [name, n] of chips) expect(filterProblems(bank, { text: "", level: "all", status: "all", topic: name, pattern: "", company: "" }), name).toHaveLength(n);
  });

  it("shows the first nine topics, the rest on asking, and the one an address names whatever its place", async () => {
    const five = problem("five", "Five topics", { patterns: ["Topic A", "Topic B", "Topic C", "Topic D", "Topic O"] });
    const many = Array.from({ length: 15 }, (_, i) => Array.from({ length: 15 - i }, (_, n) => problem(`t${i}-${n}`, `T ${i} ${n}`, { patterns: [`Topic ${String.fromCharCode(65 + i)}`] }))).flat();
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [...many, five] } });
    at("/practice?topic=Topic%20O");
    renderLearn();
    const chips = await screen.findByRole("group", { name: TT.topics });
    const names = () => within(chips).getAllByRole("button").map((b) => [...b.childNodes].find((n) => n.nodeType === Node.TEXT_NODE)!.textContent);
    expect(names()).toEqual(["All topics", ...[..."ABCDEFGHIO"].map((l) => `Topic ${l}`), "5 more"]);
    expect(within(chips).getByRole("button", { name: /^Topic O/ })).toHaveAttribute("aria-pressed", "true");
    // A row names them all: what does not fit is cut on the page alone.
    expect(screen.getByRole("link", { name: "Five topics" }).closest("tr")).toHaveTextContent("Topic A Topic B, Topic C, Topic D, Topic O");
    await userEvent.click(within(chips).getByRole("button", { name: "5 more" }));
    expect(names()).toHaveLength(17);
    expect(within(chips).getByRole("button", { name: "Fewer" })).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps a topic's chip where the keyboard is when it is switched off: one past the ninth, and one that is no topic", async () => {
    const many = Array.from({ length: 11 }, (_, i) => Array.from({ length: 11 - i }, (_, n) => problem(`t${i}-${n}`, `T ${i} ${n}`, { tags: ["odd-tag"], patterns: [`Topic ${String.fromCharCode(65 + i)}`] }))).flat();
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: many } });
    for (const [topic, name] of [["Topic%20K", /^Topic K/], ["odd-tag", "odd-tag"]] as const) {
      at(`/practice?topic=${topic}`);
      const { unmount } = renderLearn();
      const chips = await screen.findByRole("group", { name: TT.topics });
      const chip = within(chips).getByRole("button", { name });
      expect(chip).toHaveAttribute("aria-pressed", "true");
      chip.focus();
      await userEvent.keyboard("{Enter}");
      expect(chip).toHaveAttribute("aria-pressed", "false");
      expect(chip).toHaveFocus();
      // The eleventh shows, so one is left to ask for; without it, two.
      expect(within(chips).getByRole("button", { name: /^\d+ more$/ })).toHaveTextContent(topic === "odd-tag" ? "2 more" : "1 more");
      unmount();
    }
  });

  it("draws a closed section's rows after the page, for the browser's find in page, and at once when it is opened", async () => {
    const idle: (() => void)[] = [];
    vi.stubGlobal("requestIdleCallback", (run: () => void) => idle.push(run));
    vi.stubGlobal("cancelIdleCallback", () => undefined);
    const section = (name: string) => screen.getByText(name, { selector: "summary b" }).closest("details")!;
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: ASKED } });
    at("/practice?view=pattern");
    renderLearn();
    await screen.findByText("Graphs", { selector: "summary b" });
    expect(section("Graphs").open).toBe(true);
    expect(within(section("Graphs")).getByRole("link", { name: "Shortest paths" })).toBeInTheDocument();
    expect(section("Two pointers").querySelector("a")).toBeNull();
    await userEvent.click(screen.getByText("Two pointers", { selector: "summary b" }));
    expect(section("Two pointers").querySelector("a")).toHaveTextContent("Pair with target sum");
    // The rest come one at a time, whenever the browser is idle.
    expect(section("Stacks and queues").querySelector("a")).toBeNull();
    for (let i = 0; i < 3; i++) await act(async () => idle.shift()?.());
    expect(section("Stacks and queues").open).toBe(false);
    expect(section("Stacks and queues").querySelector("a")).toHaveTextContent("Valid brackets");
  });

  it("uses staff's patterns once they differ from the default list", () => {
    const mine = [{ name: "Windows", words: ["sliding-window"] }];
    const list = [problem("w", "W", { tags: ["Sliding Window"], patterns: ["Sliding window"] })];
    expect(withPatterns(list, DEFAULT_LEARN_CONFIG.patterns)).toBe(list);
    expect(withPatterns(list, mine)[0]!.patterns).toEqual(["Windows"]);
  });

  it("switches views, each in the address; back and forward bring them back", async () => {
    at("/practice");
    const { container } = renderLearn();
    await moreFilters();
    const views = await screen.findByRole("radiogroup", { name: PV.view });
    await userEvent.click(within(views).getByRole("radio", { name: PV.views.company }));
    expect(window.location.search).toBe("?view=company");
    const infosys = screen.getByText("Infosys", { selector: "b" }).closest("details")!;
    expect(infosys).toHaveAttribute("open");
    expect(infosys).toHaveTextContent("2 problems · 1 solved");
    expect(screen.getByText("1 of these problems have no company reports, so they are not in a section.")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(within(views).getByRole("radio", { name: PV.views.pattern }));
    expect(screen.getByText("Graphs", { selector: "b" })).toBeInTheDocument();

    await userEvent.click(within(views).getByRole("radio", { name: PV.views.asked }));
    expect(window.location.search).toBe("?view=asked");
    const rows = screen.getAllByRole("row").slice(1);
    expect(rows.map((r) => within(r).getByRole("link").textContent)).toEqual(["Valid brackets", "Pair with target sum"]);
    expect(screen.getByRole("columnheader", { name: PV.colAsked })).toBeInTheDocument();
    expect(rows[0]).toHaveTextContent("7");
    // A row names its topics as the chips do.
    expect(rows[1]).toHaveTextContent("Two pointers Arrays");
    expect(await violations(container)).toEqual([]);

    // A link from elsewhere (search, the dashboard) changes the address: the page reads it again.
    act(() => {
      window.history.pushState(null, "", `/practice/${SITE}/practice?topic=stack&level=easy`);
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    // The tag it asked for, which is narrower than the topic it belongs to.
    expect(screen.getByRole("button", { name: "stack" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("combobox", { name: en(PB.level) })).toHaveDisplayValue("Easy");
    expect(within(screen.getByRole("radiogroup", { name: PV.view })).getByRole("radio", { name: PV.views.all })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent("1 of 3 problems");
  });

  it("opens filtered from its address, in staff's level names", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["practice"], { levelNames: { easy: "Warm-up", medium: "Steady", hard: "Stretch" } }) });
    at("/practice?level=hard&view=company");
    renderLearn();
    const levels = await screen.findByRole("combobox", { name: en(PB.level) });
    await waitFor(() => expect(levels).toHaveDisplayValue("Stretch"));
    expect(screen.getByRole("status")).toHaveTextContent("1 of 3 problems");
    expect(screen.getByText(PV.noCompanyReports)).toBeInTheDocument();
  });

  it("counts the learner's progress, DSA only (never MCQ or SQL), each level in words; none on an MCQ-only site; a way to sign in signed out", async () => {
    at("/practice");
    const first = renderLearn();
    const box = await screen.findByRole("region", { name: PR.progress });
    // DSA's 32 of 640, not the bank's 44 of 800 (MCQ and SQL left out).
    expect(await within(box).findByRole("img", { name: /^32 of 640 solved: Easy 20, / })).toBeInTheDocument();
    expect(within(box).getByRole("list", { name: "Solved by level" })).toHaveTextContent("Easy 20");
    expect(within(box).getByText(PR.streak).closest("div")).toHaveTextContent(String(PROGRESS.streak));
    expect(await violations(first.container)).toEqual([]);
    first.unmount();
    // A bank of MCQs alone (no DSA problem) has no number in the card.
    const none = { easy: 0, medium: 0, hard: 0, total: 0 };
    const mcqOnly = { solved: { easy: 1, medium: 0, hard: 0, total: 1 }, available: { easy: 2, medium: 1, hard: 0, total: 3 } };
    api.routes["GET /practice/demo/progress"] = () => ({ body: { ...PROGRESS, ...mcqOnly, bySubject: { dsa: { solved: none, available: none }, sql: { solved: none, available: none }, mcq: mcqOnly } } });
    const mcq = renderLearn();
    expect(await screen.findByRole("status")).toBeInTheDocument();
    await waitFor(() => expect(mcq.container.querySelector(".ow-ring")).toBeNull());
    expect(screen.queryByText(PR.failed, { exact: false })).not.toBeInTheDocument();
    mcq.unmount();
    api.routes["GET /practice/demo/progress"] = () => ({ status: 500, body: { error: "internal" } });
    const second = renderLearn();
    expect(await screen.findByText(PR.failed, { exact: false })).toBeInTheDocument();
    second.unmount();
    localStorage.removeItem(SESSION);
    renderLearn();
    await screen.findByRole("link", { name: "Valid brackets" });
    expect(screen.queryByRole("img", { name: /solved: / })).not.toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: PR.progress })).getByRole("link", { name: PR.signIn })).toHaveAttribute("href", `/practice/${SITE}/signin?next=practice`);
  });

  it("has the learner's day beside the list: what My Prep has left and the problem of the day; a visitor's own way in", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["practice", "plan", "potd"]) });
    at("/practice");
    const first = renderLearn();
    const prep = await screen.findByRole("region", { name: PR.prep });
    expect(within(prep).getAllByRole("checkbox").map((x) => [x.getAttribute("aria-label"), x.getAttribute("aria-checked")])).toEqual([
      ["Done: Stack: the LIFO idea", "true"],
      ["Done: Pair with target sum", "false"],
      ["Done: Valid brackets", "false"],
      ["Done: Revise: two pointers", "false"],
      ["Done: Update my resume", "false"],
    ]);
    expect(within(prep).getByRole("link", { name: "Valid brackets" })).toHaveAttribute("href", `/practice/${SITE}/problems/valid-brackets`);
    expect(within(prep).getByRole("link", { name: PR.prepOpen })).toHaveAttribute("href", `/practice/${SITE}/plan`);
    const today = screen.getByRole("region", { name: PR.potd });
    expect(within(today).getByRole("link", { name: /^Koko eating bananas/ })).toHaveAttribute("href", `/practice/${SITE}/problems/koko`);
    first.unmount();
    localStorage.removeItem(SESSION);
    api.routes["GET /practice/demo/potd"] = () => ({ body: { today: { day: "2026-10-27", slug: "koko", title: "Koko eating bananas", difficulty: "medium", solved: false, solvedThatDay: false }, calendar: [], date: "2026-10-27", daysOff: [] } });
    renderLearn();
    expect(within(await screen.findByRole("region", { name: PR.prep })).getByText(PR.prepNone)).toBeInTheDocument();
    expect(await screen.findByRole("region", { name: PR.potd })).toBeInTheDocument();
    expect(api.calls.filter((c) => c.auth === null && c.path.endsWith("/home"))).toEqual([]);
  });

  it("keeps one language's problems, in the address too; no pills where every problem has the same one", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [problem("a", "Alpha", { languages: ["cpp", "java"] }), problem("b", "Beta", { languages: ["cpp"] })] } });
    at("/practice?lang=java");
    const first = renderLearn();
    const pills = await screen.findByRole("group", { name: PV.lang });
    expect(within(pills).getByRole("button", { name: "Java" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("status")).toHaveTextContent("1 of 2 problems");
    await userEvent.click(within(pills).getByRole("button", { name: "All" }));
    expect(screen.getByRole("status")).toHaveTextContent("2 of 2 problems");
    expect(window.location.search).toBe("");
    first.unmount();
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [problem("b", "Beta", { languages: ["cpp"] })] } });
    renderLearn();
    await screen.findByRole("link", { name: "Beta" });
    expect(screen.queryByRole("group", { name: PV.lang })).toBeNull();
    expect(readParams("?lang=cobol")).not.toHaveProperty("lang");
  });

  it("sorts by acceptance either way, those nobody tried last", async () => {
    const list = [problem("n", "None", { acceptance: null }), problem("l", "Low", { acceptance: 0.1 }), problem("h", "High", { acceptance: 0.9 })];
    expect(byAcceptance(list, "high").map((p) => p.slug)).toEqual(["h", "l", "n"]);
    expect(byAcceptance(list, "low").map((p) => p.slug)).toEqual(["l", "h", "n"]);
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: list } });
    at("/practice");
    renderLearn();
    await userEvent.selectOptions(await screen.findByRole("combobox", { name: PV.sort }), PV.sortHigh);
    expect(within(screen.getByRole("table")).getAllByRole("link").map((a) => a.textContent)).toEqual(["High", "Low", "None"]);
  });

  it("jumps to a stage of the course, and to the problems outside it", async () => {
    const part = (index: number, stage: string) => ({ index, title: `Module ${index}`, stage, lang: "en" as const });
    const course = Array.from({ length: 70 }, (_, i) => problem(`c${i}`, `Course ${i + 1}`, { no: i + 1, part: i < 60 ? part(0, "Getting started: from zero") : part(1, "Arrays"), status: i < 30 ? "solved" : null }));
    expect(stagesOf(course as never)).toEqual([{ title: "Getting started: from zero", n: 60, done: 30 }, { title: "Arrays", n: 10, done: 0 }]);
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [...course, problem("sql-1", "Clean a table")] } });
    at("/practice");
    const { container } = renderLearn();
    await moreFilters();
    const strip = await screen.findByRole("region", { name: PV.stages });
    expect(strip).toHaveTextContent("You are in Getting started");
    await userEvent.click(within(strip).getByRole("button", { name: "Stage 1: Arrays, 10 problems, 0 solved" }));
    expect(strip).toHaveTextContent("You are in Arrays");
    expect(screen.getByRole("navigation", { name: "Pages" })).toHaveTextContent("51 to 70 of 70");
    expect(await violations(container)).toEqual([]);
    // A filter that keeps none of a stage's problems is cleared to go there.
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(PB.status) }), "solved");
    await userEvent.click(within(strip).getByRole("button", { name: /^Stage 1/ }));
    expect(screen.getByRole("link", { name: /Course 61/ })).toBeInTheDocument();
    await userEvent.click(within(strip).getByRole("button", { name: "Other practice: 1 problems outside the course" }));
    expect(window.location.search).toBe("?list=other");
    expect(within(screen.getByRole("table")).getAllByRole("link").map((a) => a.textContent)).toEqual(["Clean a table"]);
    await userEvent.click(within(strip).getByRole("button", { name: /^Stage 0/ }));
    expect(window.location.search).toBe("");
    expect(pagesToName(5, 12)).toEqual([0, 1, 4, 5, 6, 10, 11]);
  });

  it("bookmarks a problem and takes a bookmark away", async () => {
    at("/practice");
    renderLearn();
    const off = await screen.findByRole("button", { name: "Bookmark Valid brackets" });
    await waitFor(() => expect(screen.getByRole("button", { name: "Bookmark Pair with target sum" })).toHaveAttribute("aria-pressed", "true"));
    expect(off).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(off);
    expect(off).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: "Bookmark Pair with target sum" }));
    await waitFor(() => expect(api.calls.some((c) => c.method === "DELETE" && c.path === "/practice/demo/lists/Bookmarks/pair-sum")).toBe(true));
    expect(api.calls.some((c) => c.method === "PUT" && c.path === "/practice/demo/lists/Bookmarks/valid-brackets")).toBe(true);
  });

  it("lists the top companies while the Companies screen is on: by region, searchable, each a filter", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["practice", "companies"]) });
    at("/practice");
    const { container } = renderLearn();
    await moreFilters();
    const panel = await screen.findByRole("region", { name: "Top companies (3)" });
    // Global first: only Acme (Quiet Corp asked nothing lately).
    const names = () => within(panel).getAllByRole("button", { pressed: false }).map((b) => b.querySelector(".lp-co-name")?.textContent);
    expect(names()).toEqual(["Acme"]);
    expect(within(panel).getByRole("button", { name: "Acme 4 problems asked lately" })).toBeInTheDocument();
    expect(panel.querySelector("img")).toHaveAttribute("src", "/api/practice/demo/companies/acme/logo?v=1");
    await userEvent.click(within(panel).getByRole("radio", { name: "India" }));
    expect(names()).toEqual(["Infosys", "TCS"]);
    await userEvent.type(within(panel).getByRole("searchbox", { name: PV.panelSearch }), "tc");
    const tcs = within(panel).getByRole("button", { name: /TCS/ });
    await userEvent.click(tcs);
    expect(tcs).toHaveAttribute("aria-pressed", "true");
    expect(window.location.search).toBe("?company=tcs");
    expect(screen.getByRole("status")).toHaveTextContent("1 of 3 problems");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(tcs);
    expect(window.location.search).toBe("");
  });

  it("gives the panel no place on a site with no company", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["practice", "companies"]) });
    api.routes["GET /practice/demo/companies"] = () => ({ body: { companies: [] } });
    at("/practice");
    const { container } = renderLearn(SITE, { launch: "switch" });
    await screen.findByRole("status");
    await waitFor(() => expect(container.querySelector(".lp-panel")).toBeNull());
    expect(screen.queryByText(/Top companies/)).toBeNull();
  });

  it("keeps the panel off, and asks nothing of the companies, while the Companies screen is off", async () => {
    at("/practice");
    renderLearn();
    await screen.findByRole("link", { name: "Valid brackets" });
    await moreFilters();
    expect(screen.queryByText(/Top companies/)).not.toBeInTheDocument();
    expect(api.calls.some((c) => c.path.endsWith("/companies"))).toBe(false);
  });

  it("keeps the SQL list as it was: no views or company panel", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["practice", "companies", "sql"]) });
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [problem("big", "Big countries", { languages: ["sql"], tags: ["joins"] })] } });
    // An address from before the topics had names: the tag it says opens the topic it belongs to.
    at("/sql?topic=left-join");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "SQL" })).toBeInTheDocument();
    await screen.findByRole("link", { name: "Big countries" });
    expect(screen.queryByRole("button", { name: PV.moreFilters })).not.toBeInTheDocument();
    expect(screen.queryByRole("list", { name: PC.plans })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Joins/ })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("ML, Web, FDE, LLD and HLD Problems", () => {
  const PARTS = [
    { title: "Reading shapes", stage: "Python and NumPy for ML", lang: "en", id: "M0", track: "ml-m0" },
    { title: "Floating point traps", stage: "Python and NumPy for ML", lang: "en", id: "M0", track: "ml-m0" },
    { title: "Vectors and distance", stage: "Maths 1: vectors and matrices", lang: "en", id: "M1", track: "ml-m1" },
    { title: "Tokenizers", stage: "Transformers and LLMs", lang: "en", id: "M11", track: "ml-m11" },
  ];
  const { patterns: _, ...plain } = problem("x", "x");
  const ml = (slug: string, title: string, no: number, module: number, extra: object = {}) => ({ ...plain, patterns: [], slug, title, no, module, languages: ["python"], tags: ["numpy", "linear-algebra"], ...extra });
  const LIST = [
    ml("ml-shape", "Shape of a mess bill", 1, 0, { status: "solved" }),
    ml("ml-average", "Average without a loop", 2, 0),
    ml("ml-tiny", "Too small to add", 3, 1, { tags: ["pca"], difficulty: "hard" }),
    ml("ml-nearest", "Nearest bus stop", 4, 2),
  ];
  beforeEach(() => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: LIST, course: { track: "ml", total: LIST.length, modules: PARTS } } });
  });

  it("shows the path in order above its own list, with what is solved and where to go on, and no plan, sheet or problem of the day", async () => {
    at("/ml");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "ML Problems" })).toBeInTheDocument();
    const path = await screen.findByRole("region", { name: FP.title });
    expect(within(path).getAllByRole("button", { name: /^M\d+ / }).map((b) => b.textContent)).toEqual([
      `M0 Python and NumPy for ML 1 of 3 solved · ${FP.here}`,
      "M1 Maths 1: vectors and matrices 1 problem",
      `M11 Transformers and LLMs ${FP.soon}`,
    ]);
    // Where the learner is stands open.
    expect(within(path).getByRole("list", { name: /Python and NumPy for ML/ })).toHaveTextContent("Reading shapes 1/2 solvedFloating point traps1 problems".replace("shapes 1", "shapes1"));
    expect(screen.getByRole("link", { name: "Continue: #2 Average without a loop" })).toHaveAttribute("href", `/practice/${SITE}/problems/ml-average?order=ml`);
    expect(screen.queryByRole("list", { name: PC.plans })).toBeNull();
    expect(screen.queryByText(PR.prep)).toBeNull();
    expect(screen.queryByRole("button", { name: PV.moreFilters })).toBeNull();
    // Each opens in the page's own order.
    expect(within(screen.getByRole("table")).getAllByRole("link")[0]).toHaveAttribute("href", `/practice/${SITE}/problems/ml-shape?order=ml`);
    expect(await violations(container)).toEqual([]);
  });

  it("filters the list by a stage and a chapter, in the address, and gives it back", async () => {
    at("/ml");
    renderLearn();
    const path = await screen.findByRole("region", { name: FP.title });
    const rows = () => within(screen.getByRole("table")).getAllByRole("link").length;
    expect(rows()).toBe(4);
    await userEvent.click(within(path).getByRole("button", { name: /^M0 / }));
    expect(rows()).toBe(3);
    expect(window.location.search).toContain("stage=m0");
    await userEvent.click(within(path).getByRole("button", { name: /Floating point traps/ }));
    expect(rows()).toBe(1);
    expect(window.location.search).toContain("chapter=2");
    // A topic of a few problems has no chip; a row says its chapter, and the search finds chapters and topics.
    expect(screen.queryByRole("group", { name: TT.topics })).toBeNull();
    expect(screen.getByRole("columnheader", { name: PV.colChapter })).toBeInTheDocument();
    expect(screen.getByRole("row", { name: /Too small to add.*Floating point traps/ })).toBeInTheDocument();
    await userEvent.click(within(path).getByRole("button", { name: FP.all }));
    expect(rows()).toBe(4);
    expect(window.location.search).not.toContain("stage");
  });

  it("searches chapters and topics too, and gives a chip only to a topic of eight problems", async () => {
    const many = Array.from({ length: 8 }, (_, i) => ml(`ml-many-${i}`, `Story ${i}`, 5 + i, 2, { tags: ["numpy", "dot-product"] }));
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [...LIST, ...many], course: { track: "ml", total: 12, modules: PARTS } } });
    at("/ml");
    renderLearn();
    const search = await screen.findByRole("searchbox", { name: en(PB.search) });
    expect(within(screen.getByRole("group", { name: TT.topics })).getAllByRole("button").map((b) => b.textContent)).toEqual([TT.all, "Dot product8"]);
    await userEvent.type(search, "floating");
    expect(screen.getByRole("status")).toHaveTextContent("1 of 12 problems");
    await userEvent.clear(search);
    await userEvent.type(search, "pca");
    expect(screen.getByRole("status")).toHaveTextContent("1 of 12 problems");
  });

  it("opens a stage from a link, one with no problem yet too, and says it is being written", async () => {
    at("/ml?stage=m11");
    renderLearn();
    const path = await screen.findByRole("region", { name: FP.title });
    expect(within(path).getByRole("button", { name: /^M11 / })).toHaveAttribute("aria-pressed", "true");
    expect(within(path).getByText(FP.soonStage)).toBeInTheDocument();
    expect(within(path).getByText("Tokenizers").closest("button")).toBeNull();
    expect(screen.getByText(en(PB.unwritten))).toBeInTheDocument();
  });

  it("names the whole path before the first problem is there, with no count", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [], course: { track: "ml", total: 0, modules: PARTS } } });
    at("/ml");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { name: en(PB.mlNoneTitle) })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: FP.title })).not.toHaveTextContent(/\d+ problems/);
    expect(await violations(container)).toEqual([]);
  });

  it("shows FDE Problems of every kind on one page, its cases (choice questions) among them", async () => {
    const parts = [
      { title: "The job, day by day", stage: "What an FDE does", lang: "en", id: "F0", track: "fde-f0" },
      { title: "Two systems, one truth", stage: "SQL on a database you never saw", lang: "en", id: "F2", track: "fde-f2" },
    ];
    const list = [
      ml("fde-first-monday", "The first Monday at the mill", 1, 0, { kind: "mcq", languages: [], tags: ["fde", "fde-the-job"] }),
      ml("fde-gas-ledgers", "Two gas ledgers", 2, 1, { languages: ["sql"], tags: ["reconciliation"] }),
      ml("fde-gas-refunds", "Refunds nobody matched", 3, 1, { languages: ["python"], tags: ["reconciliation"] }),
    ];
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: list, course: { track: "fde", total: 3, modules: parts } } });
    at("/fde");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "FDE Problems" })).toBeInTheDocument();
    const path = await screen.findByRole("region", { name: FP.title });
    expect(within(path).getAllByRole("button", { name: /^F\d+ / })).toHaveLength(2);
    const links = within(screen.getByRole("table")).getAllByRole("link");
    expect(links.map((l) => l.getAttribute("href"))).toEqual(["fde-first-monday", "fde-gas-ledgers", "fde-gas-refunds"].map((slug) => `/practice/${SITE}/problems/${slug}?order=fde`));
    // Its own section and chapter tags are not topics.
    expect(container).not.toHaveTextContent(/Fde the job/i);
    expect(await violations(container)).toEqual([]);
  });

  it("shows LLD Problems after the same design: its stages, its class problems and its choice questions on one page", async () => {
    const parts = [
      { title: "Classes and objects", stage: "OOP foundations", lang: "en", id: "D0", track: "lld-d0" },
      { title: "Requirements and class diagrams", stage: "The interview, end to end", lang: "en", id: "D10", track: "lld-d10" },
    ];
    const list = [
      ml("lld-tiffin-box", "A tiffin box that counts", 1, 0, { languages: ["java", "python", "cpp", "javascript"], tags: ["classes"] }),
      ml("lld-which-arrow", "Which arrow is it", 2, 1, { kind: "mcq", languages: [], tags: ["lld", "lld-the-interview", "class-diagrams"] }),
    ];
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: list, course: { track: "lld", total: 2, modules: parts } } });
    at("/lld");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "LLD Problems" })).toBeInTheDocument();
    const path = await screen.findByRole("region", { name: FP.title });
    expect(within(path).getAllByRole("button", { name: /^D\d+ / })).toHaveLength(2);
    const links = within(screen.getByRole("table")).getAllByRole("link");
    expect(links.map((l) => l.getAttribute("href"))).toEqual(["lld-tiffin-box", "lld-which-arrow"].map((slug) => `/practice/${SITE}/problems/${slug}?order=lld`));
    expect(container).not.toHaveTextContent(/Lld the interview/i);
    expect(await violations(container)).toEqual([]);
  });

  it("names the path of LLD Problems before its first problem is there", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [], course: { track: "lld", total: 0, modules: [{ title: "Classes and objects", stage: "OOP foundations", lang: "en", id: "D0", track: "lld-d0" }] } } });
    at("/lld");
    renderLearn();
    expect(await screen.findByRole("heading", { name: en(PB.lldNoneTitle) })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: FP.title })).toBeInTheDocument();
  });

  it("shows HLD Problems after the same design: its stages, its Python problems, its choice questions and its numbers on one page", async () => {
    const parts = [
      { title: "What to ask first", stage: "Scope", lang: "en", id: "H0", track: "hld-h0" },
      { title: "Requests a second", stage: "Numbers", lang: "en", id: "H1", track: "hld-h1" },
    ];
    const list = [
      ml("hld-what-to-ask", "Before the first box", 1, 0, { kind: "mcq", languages: [], tags: ["hld", "requirements"] }),
      ml("hld-peak-reads", "The menu at lunch", 2, 1, { kind: "numeric", languages: [], tags: ["hld", "hld-numbers", "traffic"] }),
      ml("hld-hash-ring", "Who holds the key", 3, 1, { tags: ["hashing"] }),
    ];
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: list, course: { track: "hld", total: 3, modules: parts } } });
    at("/hld");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "HLD Problems" })).toBeInTheDocument();
    const path = await screen.findByRole("region", { name: FP.title });
    expect(within(path).getAllByRole("button", { name: /^H\d+ / })).toHaveLength(2);
    const links = within(screen.getByRole("table")).getAllByRole("link");
    expect(links.map((l) => l.getAttribute("href"))).toEqual(["hld-what-to-ask", "hld-peak-reads", "hld-hash-ring"].map((slug) => `/practice/${SITE}/problems/${slug}?order=hld`));
    expect(container).not.toHaveTextContent(/Hld numbers/i);
    expect(await violations(container)).toEqual([]);
  });

  it("names the path of HLD Problems before its first problem is there", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [], course: { track: "hld", total: 0, modules: [{ title: "What to ask first", stage: "Scope", lang: "en", id: "H0", track: "hld-h0" }] } } });
    at("/hld");
    renderLearn();
    expect(await screen.findByRole("heading", { name: en(PB.hldNoneTitle) })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: FP.title })).toBeInTheDocument();
  });

  it("says that there are no web problems yet and leads to the JavaScript ones", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [], course: { track: "web", total: 0, modules: [] } } });
    at("/web?learn_full=1");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Web Problems" })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { name: en(PB.webNoneTitle) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(PB.toJavaScript) })).toHaveAttribute("href", `/practice/${SITE}/practice?lang=javascript`);
    expect(screen.queryByRole("region", { name: FP.title })).toBeNull();
    expect(await violations(container)).toEqual([]);
  });

  it("counts a stage's problems from the list alone, and reads and writes the stage in the address", () => {
    const parts = PARTS.map((p, index) => ({ ...p, lang: "en" as const, index }));
    const all = LIST.map((p) => ({ ...p, part: parts[p.module]! })) as unknown as ProblemSummary[];
    const stages = stagesOfParts(parts, all);
    expect(stages.map((s) => [s.key, s.n, s.done, s.chapters.map((c) => c.n)])).toEqual([["m0", 3, 1, [2, 1]], ["m1", 1, 0, [1]], ["m11", 0, 0, [0]]]);
    expect(stageAt(stages, null)).toBeNull();
    // A stage of Web Problems is drawn by its subject, whatever its number, in either language.
    const web = ["Internet kaise chalta hai", "HTML ke pages", "CSS layout", "DOM aur events", "Chhote components", "Page me TypeScript", "React", "Node.js", "Express", "MongoDB", "Next.js", "Login, testing aur deploy", "Full-stack bugs"];
    const looks = stagesOfParts(web.map((stage, index) => ({ index, id: `W${40 - index}`, stage, title: "x", lang: "en" as const, module: 1, modules: 1 })) as never, []).map((s) => s.look.picture);
    expect(new Set(looks).size).toBe(web.length);
    expect(looks).not.toContain("window");
    // Each of LLD Problems' eleven has a drawing of its own, and so has each of HLD Problems'.
    for (const letter of ["D", "H"]) {
      const drawn = stagesOfParts(Array.from({ length: 11 }, (_, index) => ({ index, id: `${letter}${index}`, stage: `Stage ${index}`, title: "x", lang: "en" as const, module: 1, modules: 1 })) as never, []).map((s) => s.look.picture);
      expect(new Set(drawn).size, letter).toBe(11);
    }
    const params = readParams("?stage=m4&chapter=2");
    expect([params.stage, params.chapter]).toEqual(["m4", 2]);
    expect(writeParams("", params)).toBe("?stage=m4&chapter=2");
    expect(readParams("?chapter=2").chapter).toBeUndefined();
    expect(readParams("?stage=../x").stage).toBeUndefined();
  });
});
