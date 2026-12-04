import { onlineManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ProblemSummary } from "../practice/client.ts";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { filterProblems, PB } from "./LearnProblems.tsx";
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

const en = (tri: readonly [string, string, string]) => tri[0];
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
  problem("valid-brackets", "Valid brackets", { tags: ["stack"], status: "solved", acceptance: 0.71 }),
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
  it("lists the sheets and the problems with the learner's standing in words, 50 at a time", async () => {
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
    await userEvent.click(screen.getByRole("button", { name: /Show 13 more/ }));
    expect(screen.getAllByRole("row")).toHaveLength(64);
    expect(screen.queryByRole("button", { name: /more/ })).not.toBeInTheDocument();
  });

  it("searches and filters by topic, level, standing, pattern and company; clears them", async () => {
    at("/practice");
    renderLearn();
    await userEvent.type(await screen.findByRole("searchbox", { name: en(PB.search) }), "pair");
    expect(screen.getByRole("status")).toHaveTextContent("1 of 63 problems");
    await userEvent.click(screen.getByRole("button", { name: en(PB.clear) }));
    await userEvent.click(screen.getByRole("button", { name: /^stack/ }));
    expect(screen.getByRole("button", { name: /^stack/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Valid brackets" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 of 63 problems");
    await userEvent.click(screen.getByRole("button", { name: /^stack/ }));
    await userEvent.click(screen.getByRole("radio", { name: "Hard" }));
    expect(screen.getByRole("status")).toHaveTextContent("1 of 63 problems");
    await userEvent.click(screen.getByRole("radio", { name: "All" }));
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
