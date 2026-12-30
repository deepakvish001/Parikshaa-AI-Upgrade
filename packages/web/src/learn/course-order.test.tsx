import { configure, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ProblemSummary } from "../practice/client.ts";
import { continueAt, coursePath, courseProblems, orderFamily } from "./course-order.ts";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { courseSequenceIn, problemReturnPath } from "./sequence.ts";

// The first page of a file loads its chunk, slowly on a busy machine.
configure({ asyncUtilTimeout: 5_000 });

/** Practice from 1 to the last: the course's list under its headings, the second list, where to go on, and a problem's neighbours. */

const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}${path}`);
type Wire = Omit<ProblemSummary, "part"> & { readonly module?: number };
const wire = (slug: string, title: string, extra: Partial<Wire> = {}): Wire => ({ slug, title, difficulty: "easy", tags: [], patterns: [], companies: [], kind: "code", languages: ["cpp"], acceptance: null, solvedBy: 0, status: null, ...extra });
const MODULES = [
  { title: "First program", stage: "Getting started", lang: "en" },
  { title: "Loops", stage: "Foundations 1", lang: "en" },
  { title: "Decisions", stage: "Foundations 1", lang: "en" },
];
// The site's own order is another one: the numbers decide.
const LIST: readonly Wire[] = [
  wire("grid", "Print a grid", { no: 3, module: 1, difficulty: "hard" }),
  wire("pandas", "Clean a table", { tags: ["pandas"] }),
  wire("hello", "Say hello", { no: 1, module: 0, status: "solved" }),
  wire("leap", "Leap year", { no: 4, module: 2 }),
  wire("count", "Count to ten", { no: 2, module: 1, status: "attempted" }),
];

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
  api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: LIST, course: { track: "dsa-cp", total: 4, modules: MODULES } } });
  api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [] } });
});

const links = () => within(screen.getByRole("table")).getAllByRole("link").map((l) => l.textContent);

describe("the pure parts", () => {
  const p = (no: number, status: ProblemSummary["status"], index = 0, stage: string | null = "S"): ProblemSummary => ({ ...wire(`p${no}`, `P${no}`, { no, status }), part: { index, title: `M${index}`, stage, lang: "en" } });
  it("go on after the last solved, then back to what was skipped, and nowhere when all is solved", () => {
    expect(continueAt(courseProblems([p(3, null), p(1, null), p(2, "solved")]))!.no).toBe(3);
    expect(continueAt(courseProblems([p(1, "attempted"), p(2, "solved")]))!.no).toBe(1);
    expect(continueAt(courseProblems([p(1, null), p(2, null)]))!.no).toBe(1);
    expect(continueAt(courseProblems([p(1, "solved")]))).toBeNull();
    expect(continueAt([])).toBeNull();
  });
  it("go on where the learner was, not after the one problem solved far ahead", () => {
    const all = (...solved: number[]) => courseProblems(Array.from({ length: 1000 }, (_, i) => p(i + 1, solved.includes(i + 1) ? "solved" : null)));
    // The problem of the day, before anything else and after the first three.
    expect(continueAt(all(900))!.no).toBe(1);
    expect(continueAt(all(1, 2, 3, 900))!.no).toBe(4);
    // One who began in the middle goes on there.
    expect(continueAt(all(500, 501, 502))!.no).toBe(503);
    expect(continueAt(all(1, 2, 7))!.no).toBe(8);
  });
  it("step through the numbers, and keep the order when signing in", () => {
    const s = courseSequenceIn([p(3, null), p(1, null), p(2, null)], "p2");
    expect([s.prev?.path, s.next?.path, s.index, s.total]).toEqual(["problems/p1?order=course", "problems/p3?order=course", 1, 3]);
    expect(courseSequenceIn([p(1, null)], "gone").index).toBeNull();
    expect(problemReturnPath("p2", "?order=course")).toBe("problems/p2?order=course");
  });
});

describe("whose order a problem was opened from", () => {
  it("is its page's: the course's, or its family's, kept through signing in", () => {
    expect([coursePath("two-sum"), coursePath("ml-dot-product"), coursePath("web-login-form"), coursePath("lld-parking-lot"), coursePath("hld-short-links")]).toEqual(["problems/two-sum?order=course", "problems/ml-dot-product?order=ml", "problems/web-login-form?order=web", "problems/lld-parking-lot?order=lld", "problems/hld-short-links?order=hld"]);
    expect(["?order=course", "?order=ml", "?order=web", "?order=fde", "?order=lld", "?order=hld", "?order=other", ""].map(orderFamily)).toEqual(["dsa", "ml", "web", "fde", "lld", "hld", null, null]);
    expect(problemReturnPath("ml-dot-product", "?order=ml")).toBe("problems/ml-dot-product?order=ml");
  });
});

describe("the Practice page in the course's order", () => {
  it("lists the course from 1, and goes on where the learner was", async () => {
    at("/practice");
    renderLearn();
    const table = await screen.findByRole("table");
    expect(links()).toEqual(["Number 1. Say hello", "Number 2. Count to ten", "Number 3. Print a grid", "Number 4. Leap year"]);
    // Each stage's first problem is where the strip brings the list to.
    expect(within(table).getAllByRole("row").flatMap((r) => r.dataset["stage"] ?? [])).toHaveLength(2);
    expect(screen.getByRole("link", { name: /Leap year/ })).toHaveAttribute("href", `/practice/${SITE}/problems/leap?order=course`);
    expect(screen.getByRole("link", { name: "Continue: #2 Count to ten" })).toHaveAttribute("href", `/practice/${SITE}/problems/count?order=course`);
    expect(screen.getByRole("status")).toHaveTextContent("4 of 4 problems");
  });

  it("keeps the numbers under a filter, and says what the other list has", async () => {
    at("/practice");
    renderLearn();
    await screen.findByRole("table");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Difficulty" }), "Hard");
    expect(links()).toEqual(["Number 3. Print a grid"]);
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Difficulty" }), "all");
    await userEvent.type(screen.getByRole("searchbox", { name: "Search problems" }), "clean");
    expect(screen.getByText("No problem matches these filters.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "1 more in Other practice" }));
    expect(links()).toEqual(["Clean a table"]);
    expect(window.location.search).toBe("?list=other");
  });

  it("has the rest in a second list with its own address; the other views sort every problem", async () => {
    at("/practice?list=other");
    renderLearn();
    await screen.findByRole("table");
    expect(links()).toEqual(["Clean a table"]);
    expect(screen.getByRole("link", { name: "Clean a table" })).toHaveAttribute("href", `/practice/${SITE}/problems/pandas`);
    // Its address uses what is behind "More filters", so that is open.
    await userEvent.click(screen.getByRole("button", { name: /^Stage 0: Getting started/ }));
    expect(links()).toHaveLength(4);
    expect(window.location.search).toBe("");
    await userEvent.click(screen.getByRole("radio", { name: "Most asked" }));
    expect(screen.getByRole("status")).toHaveTextContent("5 of 5 problems");
  });

  it("starts a learner who has solved nothing at 1; a site without the course keeps its list", async () => {
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: LIST.map((p) => ({ ...p, status: null })), course: { track: "dsa-cp", total: 4, modules: MODULES } } });
    at("/practice");
    const first = renderLearn();
    expect(await screen.findByRole("link", { name: "Start: #1 Say hello" })).toBeInTheDocument();
    first.unmount();
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: LIST.map(({ no: _no, module: _module, ...p }) => p) } });
    renderLearn();
    await screen.findByRole("table");
    expect(links()).toEqual(["Print a grid", "Clean a table", "Say hello", "Leap year", "Count to ten"]);
    expect(screen.queryByRole("region", { name: "Jump to a stage" })).toBeNull();
    expect(screen.queryByRole("link", { name: /^(Start|Continue): / })).toBeNull();
  });
});
