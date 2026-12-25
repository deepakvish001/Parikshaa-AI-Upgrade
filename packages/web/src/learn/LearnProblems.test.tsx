import { onlineManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ProblemSummary } from "../practice/client.ts";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { PROGRESS } from "./fixtures-tp1.ts";
import { DEFAULT_LEARN_CONFIG, type LearnConfig } from "@parikshaa/core/browser";
import type { CompanyCard } from "../practice/client.ts";
import { filterProblems, groupProblems, sameTopic, mostAsked, PB, PV, readParams, topicsOf, withPatterns, writeParams } from "./LearnProblems.tsx";
import { chooseTextLang, TEXT_KEY } from "./text-lang.ts";

/**
 * Abhyas, Learn's problems bank (tracker row 140, K2-4), against a fake of the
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
    expect(sheet).toHaveTextContent("1 / 2");
    expect(within(sheet).getByRole("progressbar")).toHaveAccessibleName("DSA for placements: 1 of 2 done");
    const quizzes = screen.getByText("CS quizzes").closest("a")!;
    expect(quizzes).toHaveTextContent(/^CS quizzes$/);
    expect(within(quizzes).queryByRole("progressbar")).toBeNull();
  });

  it("leaves a study plan's track and the mocks' out of the sheets, with the way to every plan beside them while that screen is on", async () => {
    const track = (slug: string, title: string) => ({ slug, title, description: "", modules: 1, items: 2, done: 0 });
    api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [track("dsa", "DSA for placements"), track("plan-first-fifty", "First fifty"), track("company-mocks", "Company mocks")] } });
    const withOn = (on: readonly string[]) => ({ ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: on.includes(s.id) ? "on" : s.state })) });
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withOn(["practice", "study-plans"]) });
    at("/practice");
    const first = renderLearn(SITE, { launch: "switch" });
    const sheets = await screen.findByRole("region", { name: en(PB.sheets) });
    expect(within(sheets).getAllByRole("listitem")).toHaveLength(1);
    expect(within(sheets).getByRole("link", { name: "All study plans" })).toHaveAttribute("href", `/practice/${SITE}/study-plans`);
    first.unmount();
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withOn(["practice"]) });
    renderLearn(SITE, { launch: "switch" });
    expect(within(await screen.findByRole("region", { name: en(PB.sheets) })).queryByRole("link", { name: "All study plans" })).toBeNull();
  });

  it("lists the sheets and the problems with the learner's standing in words, 50 to a page", async () => {
    at("/practice");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: en(PB.title) })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /DSA for placements/ })).toHaveAttribute("href", `/practice/${SITE}/sheet/dsa`);
    expect(screen.getByRole("progressbar", { name: "DSA for placements: 2 of 5 done" })).toBeInTheDocument();
    const row = screen.getByRole("link", { name: "Pair with target sum" }).closest("tr")!;
    expect(row).toHaveTextContent(en(PB.tried));
    expect(row).toHaveTextContent("Asked at Infosys");
    expect(row).toHaveTextContent("42%");
    expect(screen.getByRole("link", { name: "Pair with target sum" })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
    expect(screen.getByRole("link", { name: "Shortest paths" }).closest("tr")).toHaveTextContent("—");
    expect(screen.getByRole("status")).toHaveTextContent("63 of 63 problems");
    expect(screen.getAllByRole("row")).toHaveLength(51);
    expect(await violations(container)).toEqual([]);
    const pages = screen.getByRole("navigation", { name: "Pages" });
    expect(pages).toHaveTextContent("Page 1 of 2");
    expect(within(pages).getByRole("button", { name: "Previous page" })).toBeDisabled();
    await userEvent.click(within(pages).getByRole("button", { name: "Next page" }));
    expect(screen.getAllByRole("row")).toHaveLength(14);
    expect(within(pages).getByRole("button", { name: "Next page" })).toBeDisabled();
    await userEvent.selectOptions(within(pages).getByRole("combobox", { name: "Per page" }), "10");
    expect(pages).toHaveTextContent("Page 1 of 7");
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
    const levels = screen.getByRole("radiogroup", { name: en(PB.level) });
    await userEvent.click(within(levels).getByRole("radio", { name: "Hard" }));
    expect(screen.getByRole("status")).toHaveTextContent("1 of 63 problems");
    await userEvent.click(within(levels).getByRole("radio", { name: "All" }));
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(PB.status) }), "solved");
    expect(screen.getByRole("link", { name: "Valid brackets" })).toBeInTheDocument();
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(PB.status) }), "all");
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
    expect(await screen.findByText(en(PB.signedOut))).toBeInTheDocument();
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
    expect(within(screen.getByRole("main")).getByRole("heading", { level: 1 })).toHaveTextContent("Practice");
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
    // A bank without such names (SQL): its tags, without the subject and the stage.
    expect(topicsOf([problem("q", "Q", { tags: ["sql", "joins"] }), problem("r", "R", { tags: ["sql", "s2", "filtering", "joins"] })])).toEqual([["joins", 2], ["filtering", 1]]);
    // One of them with a name hides none of the others' tags.
    expect(topicsOf([problem("q", "Q", { languages: ["sql"], tags: ["joins", "sorting"], patterns: ["Sorting"] }), problem("r", "R", { languages: ["sql"], tags: ["joins", "group-by"] })])).toEqual([["joins", 2], ["group-by", 1], ["Sorting", 1]]);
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
    expect(chips).toEqual([["Arrays", 2], ["joins", 2], ["ties", 4]]);
    for (const [name, n] of chips) expect(filterProblems(bank, { text: "", level: "all", status: "all", topic: name, pattern: "", company: "" }), name).toHaveLength(n);
  });

  it("shows the first twelve topics, the rest on asking, and the one an address names whatever its place", async () => {
    const five = problem("five", "Five topics", { patterns: ["Topic A", "Topic B", "Topic C", "Topic D", "Topic O"] });
    const many = Array.from({ length: 15 }, (_, i) => Array.from({ length: 15 - i }, (_, n) => problem(`t${i}-${n}`, `T ${i} ${n}`, { patterns: [`Topic ${String.fromCharCode(65 + i)}`] }))).flat();
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [...many, five] } });
    at("/practice?topic=Topic%20O");
    renderLearn();
    const chips = await screen.findByRole("group", { name: en(PB.topics) });
    const names = () => within(chips).getAllByRole("button").map((b) => b.firstChild!.textContent);
    expect(names()).toEqual([..."ABCDEFGHIJKLO"].map((l) => `Topic ${l}`).concat("More topics (2)"));
    expect(within(chips).getByRole("button", { name: /^Topic O/ })).toHaveAttribute("aria-pressed", "true");
    // A row names three, then how many more.
    expect(screen.getByRole("link", { name: "Five topics" }).closest("tr")).toHaveTextContent("Topic A · Topic B · Topic C +2 more");
    await userEvent.click(within(chips).getByRole("button", { name: "More topics (2)" }));
    expect(names()).toHaveLength(16);
    expect(within(chips).getByRole("button", { name: "Fewer topics" })).toHaveAttribute("aria-expanded", "true");
  });

  it("keeps a topic's chip where the keyboard is when it is switched off: one past the twelfth, and one that is no topic", async () => {
    const many = Array.from({ length: 13 }, (_, i) => Array.from({ length: 13 - i }, (_, n) => problem(`t${i}-${n}`, `T ${i} ${n}`, { tags: ["odd-tag"], patterns: [`Topic ${String.fromCharCode(65 + i)}`] }))).flat();
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: many } });
    for (const [topic, name] of [["Topic%20M", /^Topic M/], ["odd-tag", "odd-tag"]] as const) {
      at(`/practice?topic=${topic}`);
      const { unmount } = renderLearn();
      const chips = await screen.findByRole("group", { name: en(PB.topics) });
      const chip = within(chips).getByRole("button", { name });
      expect(chip).toHaveAttribute("aria-pressed", "true");
      chip.focus();
      await userEvent.keyboard("{Enter}");
      expect(chip).toHaveAttribute("aria-pressed", "false");
      expect(chip).toHaveFocus();
      // Nothing is hidden once the thirteenth shows: no "More topics (0)".
      expect(within(chips).queryAllByRole("button", { name: /More topics/ })).toHaveLength(topic === "odd-tag" ? 1 : 0);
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
    await screen.findByRole("heading", { level: 1, name: en(PB.title) });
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
    expect(rows[1]).toHaveTextContent("Two pointers · Arrays");
    expect(await violations(container)).toEqual([]);

    // A link from elsewhere (search, the dashboard) changes the address: the page reads it again.
    act(() => {
      window.history.pushState(null, "", `/practice/${SITE}/practice?topic=stack&level=easy`);
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    // The tag it asked for, which is narrower than the topic it belongs to.
    expect(screen.getByRole("button", { name: "stack" })).toHaveAttribute("aria-pressed", "true");
    expect(within(screen.getByRole("radiogroup", { name: en(PB.level) })).getByRole("radio", { name: "Easy" })).toBeChecked();
    expect(within(screen.getByRole("radiogroup", { name: PV.view })).getByRole("radio", { name: PV.views.all })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent("1 of 3 problems");
  });

  it("opens filtered from its address, in staff's level names", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["practice"], { levelNames: { easy: "Warm-up", medium: "Steady", hard: "Stretch" } }) });
    at("/practice?level=hard&view=company");
    renderLearn();
    const levels = await screen.findByRole("radiogroup", { name: en(PB.level) });
    expect(await within(levels).findByRole("radio", { name: "Stretch" })).toBeChecked();
    expect(screen.getByRole("status")).toHaveTextContent("1 of 3 problems");
    expect(screen.getByText(PV.noCompanyReports)).toBeInTheDocument();
  });

  it("shows the learner's ring by level, DSA only (never MCQ or SQL), with every part in words; none on an MCQ-only site; hidden signed out", async () => {
    at("/practice");
    const first = renderLearn();
    const ring = await screen.findByRole("group", { name: PV.ring });
    expect(ring).toHaveTextContent("Easy");
    // DSA's 32 of 640, not the bank's 44 of 800 (MCQ and SQL left out).
    expect(screen.getByText("32 of 640 solved")).toBeInTheDocument();
    expect(screen.queryByText("44 of 800 solved")).not.toBeInTheDocument();
    expect(await violations(first.container)).toEqual([]);
    first.unmount();
    // A bank of MCQs alone (no DSA problem) has no ring, and no empty card in its place.
    const none = { easy: 0, medium: 0, hard: 0, total: 0 };
    const mcqOnly = { solved: { easy: 1, medium: 0, hard: 0, total: 1 }, available: { easy: 2, medium: 1, hard: 0, total: 3 } };
    api.routes["GET /practice/demo/progress"] = () => ({ body: { ...PROGRESS, ...mcqOnly, bySubject: { dsa: { solved: none, available: none }, sql: { solved: none, available: none }, mcq: mcqOnly } } });
    const mcq = renderLearn();
    expect(await screen.findByRole("status")).toBeInTheDocument();
    await waitFor(() => expect(mcq.container.querySelector(".lp-ring")).toBeNull());
    expect(screen.queryByRole("group", { name: PV.ring })).not.toBeInTheDocument();
    expect(screen.queryByText(PV.ringFailed)).not.toBeInTheDocument();
    mcq.unmount();
    api.routes["GET /practice/demo/progress"] = () => ({ status: 500, body: { error: "internal" } });
    const second = renderLearn();
    expect(await screen.findByText(PV.ringFailed)).toBeInTheDocument();
    second.unmount();
    localStorage.removeItem(SESSION);
    renderLearn();
    await screen.findByRole("link", { name: "Valid brackets" });
    expect(screen.queryByRole("group", { name: PV.ring })).not.toBeInTheDocument();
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
    const panel = await screen.findByRole("complementary", { name: "Top companies (3)" });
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
    await waitFor(() => expect(container.querySelector(".lp-body")).not.toHaveClass("lp-with-panel"));
    expect(screen.queryByText(/Top companies/)).toBeNull();
  });

  it("keeps the panel off while the Companies screen is off, and opens it as a section on a narrow screen", async () => {
    at("/practice");
    const first = renderLearn();
    await screen.findByRole("link", { name: "Valid brackets" });
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
    first.unmount();
    window.matchMedia = vi.fn((query: string) => ({ matches: query === "(max-width: 1180px)" || query === "(max-width: 860px)", media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["practice", "companies"]) });
    const { container } = renderLearn();
    const heading = await screen.findByRole("heading", { name: "Top companies (3)" });
    const section = heading.closest("details")!;
    expect(section).not.toHaveAttribute("open");
    await userEvent.click(heading);
    expect(section).toHaveAttribute("open");
    expect(await violations(container)).toEqual([]);
  });

  it("keeps the SQL list as it was: no views, ring or company panel", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["practice", "companies", "sql"]) });
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [problem("big", "Big countries", { languages: ["sql"], tags: ["joins"] })] } });
    at("/sql?topic=joins");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: en(PB.sqlTitle) })).toBeInTheDocument();
    expect(screen.queryByRole("radiogroup", { name: PV.view })).not.toBeInTheDocument();
    expect(screen.queryByRole("group", { name: PV.ring })).not.toBeInTheDocument();
    expect(screen.queryByRole("complementary")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^joins/ })).toHaveAttribute("aria-pressed", "true");
  });
});
