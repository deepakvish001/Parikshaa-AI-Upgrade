import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import { fakeApi, HOME, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { SEARCH } from "./fixtures-tp1.ts";
import { learnPath, optionsOf, readRecent, rememberRecent, RECENT_MAX, stillMatching } from "./search.tsx";
import { TEXT_KEY } from "./text-lang.ts";
import { TopStreak } from "./top-streak.tsx";

/** Learn's search (Ctrl+K, TP1 L5b) and the top bar's streak, in the full app over the fake API. */

// The first test loads the workspace and its editor too: more than the default five seconds on a busy machine.
vi.setConfig({ testTimeout: 30_000 });

const SITE = "demo";
let api: FakeApi;

function mockMedia() {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

async function violations(container: Element) {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false } } });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
}

const open = async () => {
  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
  // Its chunk loads as it first opens: on a busy machine that is slower than a query's own second.
  const dialog = await screen.findByRole("dialog", { name: "Search and go" }, { timeout: 20_000 });
  return { dialog, box: within(dialog).getByRole("combobox", { name: "Search pages" }) };
};
const groups = (dialog: HTMLElement) => within(dialog).queryAllByRole("group").map((g) => g.getAttribute("aria-label"));

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", `/practice/${SITE}`);
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  mockMedia();
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
});
afterEach(() => {
  vi.unstubAllGlobals();
  // @ts-expect-error jsdom has none; each test sets its own.
  delete window.matchMedia;
});

describe("search", () => {
  it("opens on a problem's focus screen too, and Escape closes it there", async () => {
    window.history.replaceState(null, "", `/practice/${SITE}/problems/two-sum`);
    const { unmount } = renderLearn();
    await screen.findByRole("heading", { level: 1, name: "Two sum" });
    const { dialog, box } = await open();
    expect(dialog).toBeInTheDocument();
    await waitFor(() => expect(box).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Search and go" })).not.toBeInTheDocument());
    unmount();
  });

  it("finds courses, lessons, problems, topics and companies under their headings, and the arrows run through them all", async () => {
    const { container, unmount } = renderLearn();
    const { dialog, box } = await open();
    await userEvent.type(box, "sum");
    // The API answers after the last key: its groups follow the pages that match.
    await waitFor(() => expect(groups(dialog)).toEqual(["Pages", "Courses", "Lessons", "Problems", "Topics", "Companies"]));
    expect(api.calls.filter((c) => c.path === "/practice/demo/search")).toHaveLength(1);
    const problems = within(dialog).getByRole("group", { name: "Problems" });
    expect(within(problems).getAllByRole("option").map((o) => o.textContent)).toEqual(["Two sum · Easy · Solved", "Range sum · Easy"]);
    expect(within(within(dialog).getByRole("group", { name: "Topics" })).getByRole("option")).toHaveTextContent("Prefix sums · 24 problems");
    expect(await violations(container)).toEqual([]);

    const options = within(dialog).getAllByRole("option");
    const at = options.findIndex((o) => o.textContent?.startsWith("Two sum"));
    for (let i = 0; i < at; i++) await userEvent.keyboard("{ArrowDown}");
    expect(options[at]).toHaveAttribute("aria-selected", "true");
    expect(box).toHaveAttribute("aria-activedescendant", options[at]!.id);
    await userEvent.keyboard("{Enter}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(window.location.pathname).toBe(`/practice/${SITE}/problems/two-sum`);
    // Kept as a recent result: listed first when the box is empty.
    expect(readRecent()).toEqual([{ to: "problems/two-sum", title: "Two sum", type: "problem" }]);
    unmount();
    window.history.replaceState(null, "", `/practice/${SITE}`);
    renderLearn();
    const again = await open();
    expect(groups(again.dialog)[0]).toBe("Recent");
    expect(within(within(again.dialog).getByRole("group", { name: "Recent" })).getByRole("option")).toHaveTextContent("Two sum · Problem");
  });

  it("asks for titles in the reading language and marks each content title with the language it came in", async () => {
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    const asked: (string | null)[] = [];
    api.routes["GET /practice/demo/search"] = (url) => {
      asked.push(url.searchParams.get("textLang"));
      return {
        body: {
          q: url.searchParams.get("q") ?? "",
          groups: [
            { type: "lesson", items: [{ slug: "jod", title: "Jod samjho", textLanguage: "hi-Latn", minutes: 5, path: "lessons/jod" }] },
            { type: "problem", items: [{ slug: "two-sum", title: "Two sum", textLanguage: "en", difficulty: "easy", kind: "code", status: null, path: "problems/two-sum" }] },
            { type: "topic", items: [{ name: "Prefix sums", problems: 3, path: "practice?topic=prefix-sums" }] },
          ],
        },
      };
    };
    renderLearn();
    const { dialog, box } = await open();
    await userEvent.type(box, "jod");
    await waitFor(() => expect(groups(dialog)).toContain("Lessons"));
    expect(asked).toEqual(["hi-Latn"]);
    expect(within(dialog).getByText("Jod samjho")).toHaveAttribute("lang", "en-IN");
    expect(within(dialog).getByText("Two sum")).toHaveAttribute("lang", "en");
    // A topic's name is not content: it reads in the UI's language.
    expect(within(dialog).getByText("Prefix sums")).not.toHaveAttribute("lang");
    await userEvent.keyboard("{Enter}");
    expect(readRecent()).toEqual([{ to: "lessons/jod", title: "Jod samjho", type: "lesson", lang: "en-IN" }]);
  });

  it("never shows an answer to older words for the words in the box", async () => {
    let answer: (() => void) | null = null;
    api.routes["GET /practice/demo/search"] = (url) =>
      new Promise((resolve) => {
        answer = () => resolve({ body: { ...SEARCH, q: url.searchParams.get("q") ?? "" } });
      });
    renderLearn();
    const { dialog, box } = await open();
    await userEvent.type(box, "sum");
    await waitFor(() => expect(answer).not.toBeNull());
    expect(within(dialog).getByText("Searching courses, lessons and problems…")).toBeInTheDocument();
    await userEvent.type(box, "x");
    act(() => answer!());
    // "sum" answered, but the box says "sumx": only pages (none match), never the old answer.
    await waitFor(() => expect(within(dialog).queryByRole("group", { name: "Problems" })).not.toBeInTheDocument());
  });

  it("gives up the request for older words, keeps of the last answer what still matches while the next comes, and stays on the result chosen", async () => {
    const asked: { q: string; answer: () => void; signal: AbortSignal | null | undefined }[] = [];
    const reply = (q: string) => ({
      body: {
        q,
        // Another order and one more for "su": a hit the learner chose moves.
        groups: [
          { type: "problem", items: [...(q === "su" ? [{ slug: "sub-array", title: "Longest subarray", difficulty: "easy", kind: "code", status: null, path: "problems/sub-array" }] : []), { slug: "two-sum", title: "Two sum", difficulty: "easy", kind: "code", status: null, path: "problems/two-sum" }, ...(q === "s" ? [{ slug: "stack", title: "Stack", difficulty: "easy", kind: "code", status: null, path: "problems/stack" }] : [])] },
        ],
      },
    });
    api.routes["GET /practice/demo/search"] = (url) =>
      new Promise((resolve) => {
        const q = url.searchParams.get("q")!;
        asked.push({ q, answer: () => resolve(reply(q)), signal: vi.mocked(fetch).mock.calls.at(-1)![1]?.signal });
      });
    renderLearn();
    const { dialog, box } = await open();
    const problems = () => within(within(dialog).getByRole("group", { name: "Problems" })).getAllByRole("option").map((o) => o.textContent);
    await userEvent.type(box, "s");
    await waitFor(() => expect(asked.map((a) => a.q)).toEqual(["s"]));
    act(() => asked[0]!.answer());
    await waitFor(() => expect(problems()).toEqual(["Two sum · Easy", "Stack · Easy"]));

    // "su": asked, not answered. Of the answer to "s" only what has "su" in its title is left, and it can be chosen.
    await userEvent.type(box, "u");
    expect(problems()).toEqual(["Two sum · Easy"]);
    await waitFor(() => expect(asked.map((a) => a.q)).toEqual(["s", "su"]));
    await userEvent.keyboard("{ArrowUp}");
    expect(within(dialog).getByRole("option", { selected: true })).toHaveTextContent("Two sum");
    act(() => asked[1]!.answer());
    await waitFor(() => expect(problems()).toEqual(["Longest subarray · Easy", "Two sum · Easy"]));
    expect(within(dialog).getByRole("option", { selected: true })).toHaveTextContent("Two sum");

    // "sum" is on its way when the learner goes on to "sumx": it is given up, and coming late it shows nothing.
    await userEvent.type(box, "m");
    await waitFor(() => expect(asked).toHaveLength(3));
    expect(asked[2]!.signal?.aborted).toBe(false);
    await userEvent.type(box, "x");
    await waitFor(() => expect(asked).toHaveLength(4));
    expect(asked[2]!.signal?.aborted).toBe(true);
    act(() => asked[2]!.answer());
    await act(async () => new Promise((r) => setTimeout(r, 20)));
    expect(within(dialog).queryByRole("group", { name: "Problems" })).not.toBeInTheDocument();

    // Back to "su", answered in this visit: shown again, not asked again.
    await userEvent.type(box, "{Backspace}{Backspace}");
    await waitFor(() => expect(problems()).toEqual(["Longest subarray · Easy", "Two sum · Easy"]));
    expect(asked).toHaveLength(4);
  });

  it("moves through every result, two of one name too: a roadmap, a sheet and a course may share a slug", async () => {
    const card = (kind: "roadmap" | "sheet" | "course", title: string) => ({ slug: "dsa-cp", title, kind, path: `${kind}/dsa-cp` });
    api.routes["GET /practice/demo/search"] = (url) => ({
      body: { q: url.searchParams.get("q") ?? "", groups: [{ type: "course", items: [card("roadmap", "DSA and CP"), card("sheet", "DSA and CP sheet"), card("course", "DSA in C++")] }, { type: "topic", items: [{ name: "dsa", problems: 3, path: "practice?topic=dsa" }, { name: "dsa", problems: 3, path: "practice?topic=dsa" }] }] },
    });
    renderLearn();
    const { dialog, box } = await open();
    await userEvent.type(box, "dsa");
    await waitFor(() => expect(groups(dialog)).toContain("Topics"));
    const options = within(dialog).getAllByRole("option");
    const selected = () => options.findIndex((o) => o.getAttribute("aria-selected") === "true");
    const seen = [selected()];
    for (let i = 1; i < options.length; i++) {
      await userEvent.keyboard("{ArrowDown}");
      seen.push(selected());
    }
    expect(seen).toEqual(options.map((_, i) => i));
    await userEvent.keyboard("{ArrowDown}");
    expect(selected()).toBe(0);
    const sheet = within(dialog).getByRole("option", { name: /DSA and CP sheet/ });
    await userEvent.hover(sheet);
    expect(sheet).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    expect(window.location.pathname).toBe(`/practice/${SITE}/sheet/dsa-cp`);
  });

  it("asks only for the words the learner stopped at", async () => {
    renderLearn();
    const { dialog, box } = await open();
    await userEvent.type(box, "prefix sum");
    await waitFor(() => expect(groups(dialog)).toContain("Problems"));
    expect(vi.mocked(fetch).mock.calls.map(([u]) => String(u)).filter((u) => u.includes("/search?"))).toEqual(["/api/practice/demo/search?q=prefix+sum&textLang=en"]);
    // Of another answer, only titles with the words.
    expect(stillMatching(optionsOf(SEARCH.groups, DEFAULT_LEARN_CONFIG.levelNames), "RANGE").flatMap((g) => g.options.map((o) => o.title))).toEqual(["Range sum"]);
  });

  it("says when search could not answer, keeps the pages, and asks again", async () => {
    let fail = true;
    api.routes["GET /practice/demo/search"] = (url) => (fail ? { status: 500, body: { error: "internal" } } : { body: { ...SEARCH, q: url.searchParams.get("q") ?? "" } });
    const { container } = renderLearn();
    const { dialog, box } = await open();
    await userEvent.type(box, "sql");
    expect(await within(dialog).findByText(/Search could not reach Learn/)).toBeInTheDocument();
    expect(groups(dialog)).toEqual(["Pages"]);
    expect(await violations(container)).toEqual([]);
    fail = false;
    await userEvent.click(within(dialog).getByRole("button", { name: "Try again" }));
    await waitFor(() => expect(groups(dialog)).toContain("Problems"));
  });

  it("searches only the pages offline, and says so", async () => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    renderLearn();
    const { dialog, box } = await open();
    await userEvent.type(box, "sql");
    expect(within(dialog).getByText(/You are offline: only pages are searched/)).toBeInTheDocument();
    await new Promise((r) => setTimeout(r, 300));
    expect(api.calls.some((c) => c.path === "/practice/demo/search")).toBe(false);
    expect(groups(dialog)).toEqual(["Pages"]);
  });

  it("opens a topic on the practice page filtered, and keeps only Learn's own addresses", () => {
    const [course, , problem, topic] = optionsOf(SEARCH.groups, { easy: "Warm-up", medium: "Steady", hard: "Stretch" });
    expect(course!.options[0]).toMatchObject({ title: "DSA and CP sheet", detail: "Sheet", to: "sheet/dsa-cp" });
    expect(problem!.options.map((o) => o.detail)).toEqual(["Warm-up · Solved", "Warm-up"]);
    expect(topic!.options[0]!.to).toBe("practice?topic=prefix-sums");
    expect(learnPath("practice?company=acme")).toBe(true);
    for (const bad of ["https://evil.example", "//evil.example", "../admin", "problems/../x", "Problems/x", "practice?x=<y>"]) expect(learnPath(bad)).toBe(false);
    const evil = optionsOf([{ type: "lesson", items: [{ slug: "x", title: "X", minutes: 1, path: "https://evil.example" }] }], DEFAULT_LEARN_CONFIG.levelNames);
    expect(evil[0]!.options).toEqual([]);
  });

  it("keeps five recent results, newest first, each once, and drops what it cannot read", () => {
    for (let i = 0; i < 7; i++) rememberRecent({ to: `problems/p-${i}`, title: `P${i}`, type: "problem" });
    rememberRecent({ to: "problems/p-4", title: "P4", type: "problem" });
    expect(readRecent().map((r) => r.to)).toEqual(["problems/p-4", "problems/p-6", "problems/p-5", "problems/p-3", "problems/p-2"]);
    expect(readRecent()).toHaveLength(RECENT_MAX);
    localStorage.setItem("parikshaa.learn.search.recent", JSON.stringify([{ to: "https://evil.example", title: "x", type: "problem" }, { to: "lessons/a", title: "A", type: "nope" }, "junk"]));
    expect(readRecent()).toEqual([]);
    localStorage.setItem("parikshaa.learn.search.recent", "{not json");
    expect(readRecent()).toEqual([]);
  });
});

describe("the top bar's streak", () => {
  const withScreens = (on: readonly string[]) => ({ ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: on.includes(s.id) ? "on" : s.state })) });

  it("shows a signed-in learner's streak, opening the problem of the day, else the plan", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["potd", "plan"]) });
    const { container } = renderLearn();
    const link = await screen.findByRole("link", { name: `Streak: ${HOME.streak} days. Open the problem of the day` });
    expect(link).toHaveAttribute("href", `/practice/${SITE}/potd`);
    expect(link).toHaveTextContent(String(HOME.streak));
    expect(await violations(container)).toEqual([]);
  });

  it("opens the plan when the problem of the day is off", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["plan"]) });
    renderLearn();
    expect(await screen.findByRole("link", { name: /^Streak: .* Open your plan$/ })).toHaveAttribute("href", `/practice/${SITE}/plan`);
  });

  it("is not shown signed out, nor with nowhere to open", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens([]) });
    renderLearn();
    await screen.findAllByRole("button", { name: /^Search/ });
    await new Promise((r) => setTimeout(r, 50));
    expect(screen.queryByRole("link", { name: /^Streak/ })).not.toBeInTheDocument();
    expect(TopStreak).toBeTypeOf("function");
  });

  it("is not shown to a visitor", async () => {
    localStorage.removeItem(SESSION);
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: withScreens(["potd"]) });
    renderLearn();
    await screen.findAllByRole("button", { name: /^Search/ });
    await new Promise((r) => setTimeout(r, 50));
    expect(screen.queryByRole("link", { name: /^Streak/ })).not.toBeInTheDocument();
    expect(api.calls.some((c) => c.path === "/practice/demo/home")).toBe(false);
  });
});
