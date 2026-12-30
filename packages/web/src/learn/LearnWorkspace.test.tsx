import { onlineManager } from "@tanstack/react-query";
import { act, cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Problem, Verdict } from "../practice/client.ts";
import { DRY_RUN_FIXTURES } from "@parikshaa/brand/dryrun-fixtures";
import { bilingual, fakeApi, PLUS_SOON, renderLearn, SESSION, SITE, visualDoc, visualOf, type FakeApi } from "./fake-api.tsx";
import { CATALOG, COURSE_CPP } from "./fixtures-tp1.ts";
import { CHOICE } from "./choice.tsx";
import { ED } from "./editor-tools.tsx";
import { LW, statementBody, verdictWord } from "./LearnWorkspace.tsx";
import { T } from "./text.ts";

/**
 * Learn's problem workspace (tracker row 140, K2-5) against a fake of the
 * practice site's API: the statement as elements (never HTML), Run on an
 * example and on the learner's own input, Submit and every verdict with the
 * first failing test where it may be shown, the learner's submissions and
 * putting one back in the editor, the draft kept under the old site's key,
 * hints (opened, the next with its cost, refused), the editorial locked,
 * closed for a contest and open with its approaches, a choice problem, the
 * panes and Sahayak's; loading, failed, missing, offline and signed out;
 * axe finding nothing. And the launch (tracker row 142t): while AI is
 * "Coming soon in paid plan", only the author's own first hint opens (free),
 * the rest say so without asking the API, and every way into Sahayak says "Soon".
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
const DRAFT = `parikshaa.practice.${SITE}.draft.pair-sum`;

const PAIR: Problem = {
  slug: "pair-sum",
  title: "Pair with target sum",
  difficulty: "medium",
  tags: ["two pointers", "arrays"],
  question: {
    id: "q1",
    kind: "code",
    stem: "Pair with target sum\n\nFind two positions whose values add up to **target**.\n\n<img src=x onerror=alert(1)>",
    maxScore: 1,
    translations: {},
    images: [],
    passage: null,
    language: "python",
    languages: ["python", "cpp"],
    starter: "# read n, then a, then target\n",
    starters: { python: "# read n, then a, then target\n", cpp: "int main() {}\n" },
    function: null,
    inputFormat: "The first line holds `n`.",
    outputFormat: null,
    constraints: "2 ≤ n ≤ 2 · 10⁵",
    aiAssist: false,
    samples: [
      { input: "6\n1 3 4 6 8 11\n10\n", output: "2 3\n", explanation: "4 + 6 = 10" },
      { input: "3\n2 5 9\n4\n", output: "-1\n", explanation: null },
    ],
  } as unknown as Problem["question"],
  editorial: null,
  editorialLocked: true,
  acceptance: 0.61,
  solvedBy: 42,
  status: "attempted",
  contest: null,
};

const testCase = (number: number, status: string, visible: boolean, extra: Record<string, unknown> = {}) => ({
  number,
  visible,
  status,
  timeMs: 12,
  memoryKb: 900,
  input: visible ? "2\n1073741824 1073741824\n2147483648\n" : null,
  expectedOutput: visible ? "0 1\n" : null,
  stdout: visible ? "-1\n" : null,
  result: null,
  stderr: visible ? "" : null,
  ...extra,
});
const verdict = (status: string, cases: ReturnType<typeof testCase>[], extra: Partial<Verdict> = {}): Verdict => ({
  status,
  passed: cases.filter((c) => c.status === "passed").length,
  total: cases.length,
  compileOutput: null,
  timeMs: 12,
  memoryKb: 900,
  cases: cases as unknown as Verdict["cases"],
  submissionId: "s9",
  firstSolve: false,
  ...extra,
});

let api: FakeApi;
let submitted: Verdict;
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  localStorage.setItem(DRAFT, JSON.stringify({ language: "python", source: "print(-1)\n" }));
  at("/problems/pair-sum");
  api = fakeApi();
  submitted = verdict("wrong_answer", [testCase(1, "passed", true), testCase(2, "wrong_answer", true), testCase(3, "passed", false)]);
  api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: PAIR });
  api.routes["GET /practice/demo/problems/pair-sum/submissions"] = () => ({
    body: {
      submissions: [
        { id: "s2", language: "python", answer: "print(2, 3)", status: "wrong_answer", passed: 23, total: 24, timeMs: 46, memoryKb: 4100, createdAt: "2026-10-27T10:00:00Z", inContest: false },
        { id: "s1", language: "cpp", answer: "int main() { return 1; }", status: "compile_error", passed: 0, total: 0, timeMs: null, memoryKb: null, createdAt: "2026-10-27T09:00:00Z", inContest: false },
      ],
    },
  });
  api.routes["GET /practice/demo/problems/pair-sum/tutor"] = () => ({
    body: {
      entries: [{ id: "h1", mode: "hint", hintLevel: 1, answer: "The array is **sorted**.", credits: 0, createdAt: "2026-10-27T10:00:00Z", question: "" }],
      nextHint: { level: 2, credits: 5, available: true },
      failures: 1,
      costs: { hint1: 0, hint: 5, review: 10, doubt: 5 },
    },
  });
  api.routes["POST /practice/demo/problems/pair-sum/run"] = () => ({
    body: {
      compiled: true,
      results: [
        { input: "6\n1 3 4 6 8 11\n10\n", expectedOutput: "2 3\n", status: "passed", stdout: "2 3\n", stderr: "", timeMs: 9, memoryKb: 800 },
        { input: "3\n2 5 9\n4\n", expectedOutput: "-1\n", status: "wrong_answer", stdout: "0 1\n", stderr: "", timeMs: 8, memoryKb: 800 },
      ],
    },
  });
  api.routes["POST /practice/demo/problems/pair-sum/submit"] = () => ({ body: submitted });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  onlineManager.setOnline(true);
  document.documentElement.removeAttribute("data-theme");
});

const workspace = async () => {
  renderLearn();
  return screen.findByRole("heading", { level: 1, name: PAIR.title });
};
const result = () => screen.getByRole("tabpanel", { name: en(LW.result) });

describe("helpers", () => {
  it("drops the statement's first paragraph only when it is the title, and names every verdict", () => {
    expect(statementBody("Pair with target sum\n\nFind two.", "Pair with target sum")).toBe("Find two.");
    expect(statementBody("Find two.\n\nThen print them.", "Pair with target sum")).toBe("Find two.\n\nThen print them.");
    expect(verdictWord("time_limit")).toBe(LW.time_limit);
    expect(verdictWord("toString")).toBe(LW.verdictOther);
    expect(verdictWord("something_new")).toBe(LW.verdictOther);
  });
});

describe("the problem workspace", () => {
  it("opens a problem from its address: the focus bar, the statement as elements, and passes axe", async () => {
    const { container } = renderLearn();
    expect(screen.getByText(/Loading/)).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 1, name: PAIR.title })).toBeInTheDocument();
    // A focus screen: no side bar, a way back.
    expect(screen.queryByRole("navigation", { name: en(T.nav) })).toBeNull();
    expect(screen.getByRole("link", { name: en(LW.back) })).toHaveAttribute("href", `/practice/${SITE}/practice`);
    const statement = screen.getByRole("tabpanel", { name: en(LW.tabStatement) });
    expect(within(statement).getByText("target").tagName).toBe("STRONG");
    expect(container.querySelector("img")).toBeNull();
    expect(within(statement).getByRole("heading", { name: en(LW.constraints) })).toBeInTheDocument();
    expect(within(statement).getByRole("heading", { name: "Example 1" })).toBeInTheDocument();
    expect(within(statement).getByText("4 + 6 = 10")).toBeInTheDocument();
    expect(within(statement).getByText("Solved by 42 · 61% of submissions accepted")).toBeInTheDocument();
    // The hint already opened, and the next with its cost.
    expect((await within(statement).findByText("sorted")).tagName).toBe("STRONG");
    expect(within(statement).getByRole("button", { name: /Open hint 2 · 5 credits/ })).toBeEnabled();
    // The draft from the old site's key is in the editor.
    await waitFor(() => expect(screen.getByRole("textbox", { name: en(LW.editor) })).toHaveTextContent("print(-1)"));
    expect(screen.getByRole("separator", { name: "Resize Problem and Code" })).toBeInTheDocument();
    // The line between the code and its tests moves with the arrow keys, and stops at its ends.
    const line = screen.getByRole("separator", { name: ED.taller });
    fireEvent.keyDown(line, { key: "ArrowUp" });
    expect(line).toHaveAttribute("aria-valuenow", "38");
    fireEvent.keyDown(line, { key: "End" });
    expect(line).toHaveAttribute("aria-valuenow", "70");
    expect(await violations(container)).toEqual([]);
  });

  it("runs the code on an example and on the learner's own input, through the API only", async () => {
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: en(LW.run) }));
    expect(await within(result()).findByText(en(LW.wrong_answer))).toBeInTheDocument();
    expect(within(result()).getByText("1 of 2 examples pass", { exact: false })).toBeInTheDocument();
    const run = api.calls.find((c) => c.method === "POST" && c.path.endsWith("/run"));
    expect(run?.body).toEqual({ language: "python", source: "print(-1)\n" });
    await userEvent.click(within(result()).getByRole("button", { name: /Case 2/ }));
    expect(within(result()).getByRole("generic", { name: en(LW.yours) })).toHaveTextContent("0 1");

    await userEvent.click(screen.getByRole("tab", { name: en(LW.testcase) }));
    await userEvent.click(screen.getByRole("button", { name: en(LW.custom) }));
    const box = screen.getByRole("textbox", { name: en(LW.customStdin) });
    await userEvent.clear(box);
    await userEvent.type(box, "2{enter}1 1{enter}2");
    await userEvent.click(screen.getByRole("button", { name: en(LW.run) }));
    await waitFor(() => expect(api.calls.filter((c) => c.path.endsWith("/run"))).toHaveLength(2));
    expect(api.calls.filter((c) => c.path.endsWith("/run"))[1]?.body).toEqual({ language: "python", source: "print(-1)\n", input: "2\n1 1\n2" });
  });

  it("offers questions on accepted code where the site has them, and nowhere else", async () => {
    api.routes["POST /practice/demo/problems/pair-sum/submit"] = () => ({ body: { ...submitted, status: "passed", passed: 3, cases: submitted.cases.map((c) => ({ ...c, status: "passed" })) } });
    api.routes["GET /practice/demo/proof/problems/pair-sum"] = () => ({ body: { status: "solved", ask: "verify", wait: null, retryAt: null, check: null } });
    const waiting = { id: "c-9", kind: "verify", state: "waiting", problem: { slug: "pair-sum", title: PAIR.title }, count: 0, minutes: 3, questions: [], code: null, endsAt: null, now: new Date().toISOString(), result: null };
    api.routes["POST /practice/demo/proof/problems/pair-sum"] = () => ({ body: waiting });
    api.routes["GET /practice/demo/proof/checks/c-9"] = () => ({ body: waiting });
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await within(result()).findByText(en(LW.passed))).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Verified" })).toBeNull();
    expect(api.calls.some((c) => c.path.includes("/proof"))).toBe(false);
    cleanup();
    renderLearn(undefined, { features: ["verified"] });
    await screen.findByRole("heading", { level: 1, name: PAIR.title });
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    const card = await screen.findByRole("region", { name: "Verified" });
    expect(card).toHaveTextContent("Make this solve Verified");
    await userEvent.click(within(card).getByRole("button", { name: "Start" }));
    expect(await screen.findByText("Your questions are being made.")).toBeInTheDocument();
    expect(window.location.pathname).toBe("/practice/demo/pramaan/check/c-9");
  });

  it("says a compile error on Run, with the compiler's words", async () => {
    api.routes["POST /practice/demo/problems/pair-sum/run"] = () => ({ body: { compiled: false, compileOutput: "line 1: expected ';'" } });
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: en(LW.run) }));
    expect(await within(result()).findByText(en(LW.compile_error))).toBeInTheDocument();
    expect(within(result()).getByText("line 1: expected ';'")).toBeInTheDocument();
  });

  it("submits to the judge: wrong answer with the first failing visible test, the bar of tests, and Fail kyun opens Sahayak", async () => {
    const { container } = await workspace().then(() => ({ container: document.body }));
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await within(result()).findByText(en(LW.wrong_answer))).toBeInTheDocument();
    expect(api.calls.find((c) => c.path.endsWith("/submit"))?.body).toEqual({ answer: "print(-1)\n", language: "python" });
    expect(within(result()).getByText("2 of 3 tests pass")).toBeInTheDocument();
    expect(within(result()).getByRole("list", { name: "2 of 3 tests pass" }).querySelectorAll("li")).toHaveLength(3);
    const failing = within(result()).getByRole("region", { name: "The first failing test: test 2" });
    expect(within(failing).getByRole("generic", { name: en(LW.expected) })).toHaveTextContent("0 1");
    expect(within(failing).getByRole("generic", { name: en(LW.yours) })).toHaveTextContent("-1");
    expect(await violations(container)).toEqual([]);
    // The submission changes the learner's standing: the problem and the list are read again.
    await waitFor(() => expect(api.calls.filter((c) => c.path === "/practice/demo/problems/pair-sum").length).toBeGreaterThan(1));
    await userEvent.click(within(result()).getByRole("button", { name: en(LW.askWhy) }));
    expect(await screen.findByRole("heading", { name: en(T.sahayak) })).toBeInTheDocument();
    // Sahayak opens on the last verdict (its panel: LearnSahayak.test.tsx).
    expect(await screen.findByRole("heading", { name: "Why did it fail?" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Sahayak/, pressed: true })).toBeInTheDocument();
  });

  it.each([
    ["time_limit", LW.time_limit],
    ["memory_limit", LW.memory_limit],
    ["runtime_error", LW.runtime_error],
  ] as const)("names %s, and keeps a hidden test's input to itself", async (status, word) => {
    submitted = verdict(status, [testCase(1, "passed", true), testCase(2, status, false)]);
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await within(result()).findByText(en(word))).toBeInTheDocument();
    expect(within(result()).getByText(en(LW.hiddenNote))).toBeInTheDocument();
    expect(within(result()).queryByRole("generic", { name: en(LW.expected) })).toBeNull();
  });

  it("says why the judge stopped early: at the first failing test, or a hidden test not run when the time budget ran out", async () => {
    // Stopped at the failing 2nd of 39: the rest did not run.
    submitted = { ...verdict("wrong_answer", [testCase(1, "passed", true), testCase(2, "wrong_answer", false)]), total: 39, stopped: "failures" };
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await within(result()).findByRole("list", { name: "1 of 39 tests pass" })).toBeInTheDocument();
    expect(within(result()).getByText(en(LW.stoppedFailures))).toBeInTheDocument();
    expect(within(result()).queryByText(en(LW.stoppedWall))).toBeNull();

    // The budget ran out before the 6th, a hidden test: the time limit there says why, though the test is hidden.
    const ran = [1, 2, 3, 4, 5].map((n) => testCase(n, "passed", n <= 2));
    submitted = { ...verdict("time_limit", [...ran, testCase(6, "time_limit", false, { timeMs: 0 })]), total: 39, stopped: "wall" };
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await within(result()).findByText(en(LW.stoppedWall))).toBeInTheDocument();
    expect(within(result()).getByText(en(LW.time_limit))).toBeInTheDocument();
    expect(within(result()).queryByText(en(LW.hiddenNote))).toBeNull();
    expect(within(result()).queryByText(en(LW.stoppedFailures))).toBeNull();
  });

  it("says a compile error on Submit, and an accepted one with its coins and the editorial", async () => {
    submitted = { ...verdict("compile_error", []), compileOutput: "SyntaxError: invalid syntax" };
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await within(result()).findByText("SyntaxError: invalid syntax")).toBeInTheDocument();

    submitted = verdict("passed", [testCase(1, "passed", true), testCase(2, "passed", false)], { firstSolve: true, reward: { coins: 10, reasons: ["solve"] } });
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({
      body: { ...PAIR, status: "solved", editorialLocked: false, editorial: "Sort first.\n\n## Brute force\n\nTry every pair.\n\n## Optimal\n\nTwo **pointers**." },
    });
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await within(result()).findByText(en(LW.passed))).toBeInTheDocument();
    expect(within(result()).getByText("+10 coins")).toBeInTheDocument();
    expect(within(result()).getByText(en(LW.firstSolve))).toBeInTheDocument();
    expect(within(result()).queryByRole("button", { name: en(LW.askWhy) })).toBeNull();
    await userEvent.click(within(result()).getByRole("button", { name: en(LW.readEditorial) }));
    // The tab holds the editorial's short form (its lead and steps); the whole of it is a page of its own (decision 22).
    const editorial = await screen.findByRole("tabpanel", { name: en(LW.tabEditorial) });
    expect(await within(editorial).findByText("Sort first.")).toBeInTheDocument();
    expect(within(editorial).getByRole("link", { name: /Read the editorial/ })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum/editorial`);
    const steps = within(within(editorial).getByRole("navigation", { name: "Its steps" })).getAllByRole("link");
    expect(steps.map((a) => [a.textContent, a.getAttribute("href")])).toEqual([
      ["1 Brute force", `/practice/${SITE}/problems/pair-sum/editorial#e-1`],
      ["2 Optimal", `/practice/${SITE}/problems/pair-sum/editorial#e-2`],
    ]);
    expect(within(editorial).queryByText("Try every pair.")).toBeNull();
    expect(await violations(editorial)).toEqual([]);
  });

  it("says the judge is busy when it is, and that the code is safe", async () => {
    api.routes["POST /practice/demo/problems/pair-sum/submit"] = () => ({ status: 503, body: { error: "judge_busy", message: "Busy" } });
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await within(result()).findByText(en(LW.busy))).toBeInTheDocument();
  });

  it("keeps the editorial locked until solved or three wrong tries, and shut during a contest", async () => {
    await workspace();
    await userEvent.click(screen.getByRole("tab", { name: en(LW.tabEditorial) }));
    expect(screen.getByText(/The editorial opens once you solve this problem, or after 3 wrong submissions/)).toBeInTheDocument();
    expect(await screen.findByText("Wrong submissions so far: 2 of 3.")).toBeInTheDocument();
  });

  it("during a contest: the editorial and the hints stay shut", async () => {
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: { ...PAIR, contest: { slug: "weekly-13", title: "Weekly Round 13", endsAt: "2026-11-01T16:00:00Z" } } });
    await workspace();
    expect(screen.queryByRole("heading", { name: en(LW.hints) })).toBeNull();
    await userEvent.click(screen.getByRole("tab", { name: en(LW.tabEditorial) }));
    expect(screen.getByText(en(LW.editorialContest))).toBeInTheDocument();
    expect(api.calls.some((c) => c.path.endsWith("/tutor"))).toBe(false);
  });

  it("lists the learner's submissions and puts one back in the editor, under the old site's draft key", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    await workspace();
    const tab = screen.getByRole("tab", { name: /Submissions/ });
    expect(await within(tab).findByText("2")).toBeInTheDocument();
    await userEvent.click(tab);
    const list = screen.getByRole("tabpanel", { name: /Submissions/ });
    expect(within(list).getByText(/Submission 2 · 23\/24 tests · Python 3 · 46 ms · 4.0 MB/)).toBeInTheDocument();
    expect(within(list).getByText(en(LW.compile_error))).toBeInTheDocument();
    await userEvent.click(within(list).getByRole("button", { name: /Wrong answer/ }));
    await userEvent.click(within(list).getByRole("button", { name: en(LW.loadCode) }));
    expect(JSON.parse(localStorage.getItem(DRAFT)!)).toEqual({ language: "python", source: "print(2, 3)" });
    expect(screen.getByText(en(LW.loaded))).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole("textbox", { name: en(LW.editor) })).toHaveTextContent("print(2, 3)"));
  });

  it("keeps the learner's own note on the problem, in Markdown, drawn as elements", async () => {
    let saved = "";
    api.routes["GET /practice/demo/notes/problem/pair-sum"] = () => ({ body: { kind: "problem", ref: "pair-sum", title: PAIR.title, body: saved, updatedAt: null } });
    api.routes["PUT /practice/demo/notes/problem/pair-sum"] = () => {
      saved = "Cast **before** adding.";
      return { body: { kind: "problem", ref: "pair-sum", title: PAIR.title, body: saved, updatedAt: "2026-10-27T10:00:00Z" } };
    };
    const { container } = await workspace().then(() => ({ container: document.body }));
    await userEvent.click(screen.getByRole("tab", { name: en(LW.tabNote) }));
    expect(await screen.findByText(en(LW.noteNone))).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: en(LW.noteWrite) }));
    await userEvent.type(screen.getByRole("textbox", { name: en(LW.noteText) }), "Cast **before** adding.");
    await userEvent.click(screen.getByRole("button", { name: en(LW.noteSave) }));
    expect(await screen.findByText("before")).toHaveProperty("tagName", "STRONG");
    expect(api.calls.find((c) => c.method === "PUT")?.body).toEqual({ body: "Cast **before** adding." });
    expect(screen.getByText(en(LW.noteSaved))).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("switches the language: untouched starter code follows it, the learner's own stays", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    await workspace();
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(LW.language) }), "cpp");
    expect(JSON.parse(localStorage.getItem(DRAFT)!)).toEqual({ language: "cpp", source: "print(-1)\n" });
    await userEvent.click(screen.getByRole("button", { name: en(LW.reset) }));
    expect(JSON.parse(localStorage.getItem(DRAFT)!)).toEqual({ language: "cpp", source: "int main() {}\n" });
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(LW.language) }), "python");
    expect(JSON.parse(localStorage.getItem(DRAFT)!)).toEqual({ language: "python", source: "# read n, then a, then target\n" });
  });

  it("shows the time limit of the language in the Code pane (P35u): its own, else the problem's", async () => {
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({
      body: { ...PAIR, question: { ...PAIR.question, languages: ["python", "cpp", "java"], limits: { timeMs: 2000, memoryMb: 256, timeMsByLanguage: { cpp: 1000, python: 3000 } } } },
    });
    const { container } = renderLearn();
    const tl = async (ms: number) => expect(await screen.findByText(`Time limit per test in this language: ${ms} ms`)).toBeInTheDocument();
    await tl(3000);
    expect(screen.getByText("TL 3000 ms")).toHaveAttribute("aria-hidden", "true");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(LW.language) }), "cpp");
    await tl(1000);
    // A language without its own time: the problem's.
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(LW.language) }), "java");
    await tl(2000);
    expect(await violations(container)).toEqual([]);
  });

  it("shows no time limit for a problem that sets none", async () => {
    await workspace();
    expect(screen.queryByText(/^TL /)).toBeNull();
  });

  it("the Editorial tab plays its dry runs, the line following the Code pane's language (P25a); a locked editorial reads none", async () => {
    const doc = DRY_RUN_FIXTURES.pair;
    const run = visualOf("pair-dry-run", doc);
    let open = false;
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({
      body: open
        ? { ...PAIR, status: "solved", editorialLocked: false, editorial: "Sort first.\n\n## Watch\n\n[[visual:pair-dry-run]]\n\n## Code\n\nTwo **pointers**.", visuals: [run] }
        : { ...PAIR, visuals: [] },
    });
    api.routes["GET /practice/demo/problems/pair-sum/visuals/pair-dry-run"] = visualDoc(run, doc);
    await workspace();
    await userEvent.click(screen.getByRole("tab", { name: en(LW.tabEditorial) }));
    expect(await screen.findByText(/opens once you solve this problem/)).toBeInTheDocument();
    expect(api.calls.filter((c) => c.path.includes("/visuals/"))).toEqual([]);
    cleanup();

    open = true;
    await workspace();
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(LW.language) }), "cpp");
    await userEvent.click(screen.getByRole("tab", { name: en(LW.tabEditorial) }));
    const panel = await screen.findByRole("tabpanel", { name: en(LW.tabEditorial) });
    const watch = await within(panel).findByRole("region", { name: "Watch it run" });
    const dry = await within(watch).findByRole("group", { name: /Two pointers on a = / }, { timeout: 4000 });
    await userEvent.click(within(dry).getByRole("button", { name: /Code/ }));
    expect(within(dry).getByLabelText("C++ code")).toHaveTextContent("long long sum = (long long)a[L] + a[R];");
    // The learner turns to Python: the player's line follows.
    await userEvent.selectOptions(screen.getByRole("combobox", { name: en(LW.language) }), "python");
    await waitFor(() => expect(within(dry).getByLabelText("Python code")).toBeInTheDocument());
    expect(api.calls.filter((c) => c.path.includes("/visuals/")).map((c) => c.path)).toEqual(["/practice/demo/problems/pair-sum/visuals/pair-dry-run"]);
    expect(await violations(panel)).toEqual([]);
  });

  it("opens the next hint and says when credits run short", async () => {
    let asked = 0;
    api.routes["POST /practice/demo/problems/pair-sum/tutor/hint"] = () => {
      asked++;
      return { status: 402, body: { error: "no_credits", message: "Not enough credits" } };
    };
    await workspace();
    await userEvent.click(await screen.findByRole("button", { name: /Open hint 2/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent(en(LW.noCredits));
    expect(screen.getByRole("link", { name: en(LW.getCredits) })).toHaveAttribute("href", `/practice/${SITE}/plus?learn_v2=0`);
    expect(asked).toBe(1);
    expect(api.calls.find((c) => c.path.endsWith("/tutor/hint"))?.body).toEqual({ replyIn: "en", code: "print(-1)\n", language: "python" });
  });

  it("closes and reopens panes, and opens Sahayak with Ctrl+J", async () => {
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: "Problem", pressed: true }));
    expect(screen.getByRole("button", { name: "Code", pressed: true })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Problem", pressed: false }));
    expect(screen.getByRole("button", { name: "Problem", pressed: true })).toBeInTheDocument();
    await userEvent.keyboard("{Control>}j{/Control}");
    expect(await screen.findByRole("button", { name: en(T.close) })).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: en(T.close) }));
    expect(screen.getByRole("button", { name: /^Sahayak/, pressed: false })).toBeInTheDocument();
  });

  it("on a phone, the panes are tabs and the code is shown first", async () => {
    window.matchMedia = vi.fn((query: string) => ({ matches: query.includes("860") || query.includes("1180"), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
    const { container } = renderLearn();
    await screen.findByRole("heading", { level: 1, name: PAIR.title });
    const tabs = screen.getByRole("tablist", { name: en(LW.panesTabs) });
    expect(within(tabs).getByRole("tab", { name: "Code" })).toHaveAttribute("aria-selected", "true");
    await userEvent.click(within(tabs).getByRole("tab", { name: "Problem" }));
    expect(within(tabs).getByRole("tab", { name: "Problem" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("heading", { level: 2, name: PAIR.title })).toBeVisible();
    expect(await violations(container)).toEqual([]);
  });

  it("goes back to the screen the learner came from", async () => {
    at("/practice");
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [{ ...PAIR, patterns: [], companies: [], kind: "code" }] } });
    api.routes["GET /practice/demo/tracks"] = () => ({ body: { tracks: [] } });
    renderLearn();
    await userEvent.click(await screen.findByRole("link", { name: PAIR.title }));
    expect(await screen.findByRole("heading", { level: 1, name: PAIR.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(LW.back) })).toHaveAttribute("href", `/practice/${SITE}/practice`);
    await userEvent.click(screen.getByRole("link", { name: en(LW.back) }));
    expect(await screen.findByRole("navigation", { name: en(T.nav) })).toBeInTheDocument();
  });

  it("answers a choice problem in the same panes", async () => {
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({
      body: { ...PAIR, editorialLocked: false, question: { id: "q2", kind: "mcq", stem: "Pair with target sum\n\nWhich pointer moves when the sum is too **small**?", maxScore: 1, translations: {}, images: [], passage: null, options: ["Left", "Right"], multiple: false, negativeMarks: 0 } },
    });
    localStorage.removeItem(DRAFT);
    submitted = verdict("passed", [], { reward: { coins: 5, reasons: ["solve"] } });
    const { container } = renderLearn();
    await screen.findByRole("heading", { level: 1, name: PAIR.title });
    expect(screen.getByRole("button", { name: en(LW.submit) })).toBeDisabled();
    await userEvent.click(screen.getByRole("radio", { name: "Left" }));
    expect(localStorage.getItem(DRAFT)).toBe("0");
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await screen.findByText(en(LW.correct))).toBeInTheDocument();
    expect(api.calls.find((c) => c.path.endsWith("/submit"))?.body).toEqual({ answer: "0" });
    await userEvent.click(screen.getByRole("tab", { name: en(LW.tabEditorial) }));
    expect(screen.getByText(en(LW.noEditorial))).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("takes a number in the unit asked for, says how it reads it, and shows what was right once the API gives it", async () => {
    let solved = false;
    const question = { id: "q4", kind: "numeric", stem: "How many reads reach the server each second?\n\nGive the answer in reads per second.", maxScore: 1, translations: {}, images: [], passage: { id: "canteen", title: "The canteen's menu", text: "14,400 students open it in 12 seconds.", images: [] }, negativeMarks: 0 };
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({
      body: { ...PAIR, question, ...(solved ? { status: "solved", editorial: "### Solve\n\nPeople over seconds.", editorialLocked: false, rightAnswer: { value: 1200, from: 1080, to: 1320 } } : {}) },
    });
    localStorage.removeItem(DRAFT);
    api.routes["GET /practice/demo/problems/pair-sum/submissions"] = () => ({ body: { submissions: [{ id: "s1", language: null, answer: "1,400", status: "wrong_answer", passed: 0, total: 1, timeMs: null, memoryKb: null, createdAt: "2026-12-29T06:00:00.000Z", inContest: false }] } });
    const { container } = renderLearn();
    // The case stands above the question, and the unit beside the field.
    expect(await screen.findByRole("heading", { level: 3, name: "The canteen's menu" })).toBeInTheDocument();
    const field = screen.getByRole("textbox", { name: en(LW.yourAnswer) });
    expect(field).toHaveAttribute("inputmode", "decimal");
    await userEvent.type(field, "1.2 thousand");
    expect(field).toHaveAccessibleDescription("reads per second We read this as 1.2.");
    await userEvent.clear(field);
    await userEvent.type(field, "many");
    expect(field).toHaveAccessibleDescription(`reads per second ${en(CHOICE.noNumber)}`);
    await userEvent.clear(field);
    await userEvent.type(field, "1,250");
    expect(field).toHaveAccessibleDescription("reads per second");
    expect(container).not.toHaveTextContent(/Right answer|is accepted/);
    submitted = verdict("wrong_answer", []);
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await screen.findByText(en(LW.incorrect))).toBeInTheDocument();
    expect(container).not.toHaveTextContent(/Right answer|is accepted/);
    solved = true;
    submitted = verdict("passed", []);
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await screen.findByText(en(LW.correct))).toBeInTheDocument();
    expect(api.calls.filter((c) => c.path.endsWith("/submit")).at(-1)?.body).toEqual({ answer: "1,250" });
    expect(await screen.findByText("Right answer: 1,200 reads per second.")).toBeInTheDocument();
    expect(screen.getByText("Anything from 1,080 to 1,320 is accepted.", { exact: false })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("tab", { name: en(LW.tabEditorial) }));
    expect(screen.getAllByText("Right answer: 1,200 reads per second.")).toHaveLength(2);
    // An earlier answer is told as an answer: no tests, no code.
    await userEvent.click(screen.getByRole("tab", { name: /^Submissions/ }));
    const earlier = await screen.findByRole("button", { name: /Submission 1/ });
    expect(earlier).not.toHaveTextContent(/tests/);
    await userEvent.click(earlier);
    await userEvent.click(screen.getByRole("button", { name: en(LW.loadAnswer) }));
    expect(field).toHaveValue("1,400");
    expect(await violations(container)).toEqual([]);
  });

  it("shows the customer's brief a case is about above its question", async () => {
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({
      body: { ...PAIR, question: { id: "q3", kind: "mcq", stem: "What do you ask first?", maxScore: 1, translations: {}, images: [], passage: { id: "mill", title: "The mill's night report", text: "The report takes **40 minutes**.", images: [] }, options: ["Who reads it?", "Which server?"], multiple: false, negativeMarks: 0 } },
    });
    const { container } = renderLearn();
    const brief = await screen.findByRole("heading", { level: 3, name: "The mill's night report" });
    expect(brief.compareDocumentPosition(screen.getByText("What do you ask first?")) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText("40 minutes")).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("signed out: reads the problem; Run, Submit, hints and submissions ask to sign in", async () => {
    localStorage.removeItem(SESSION);
    const { container } = await workspace().then(() => ({ container: document.body }));
    const next = `/practice/${SITE}/signin?next=${encodeURIComponent("problems/pair-sum")}`;
    expect(screen.getByRole("link", { name: en(LW.signInToRun) })).toHaveAttribute("href", next);
    expect(screen.getByRole("link", { name: en(LW.hintSignIn) })).toHaveAttribute("href", next);
    expect(screen.queryByRole("button", { name: en(LW.submit) })).toBeNull();
    await userEvent.click(screen.getByRole("tab", { name: en(LW.tabSubmissions) }));
    expect(screen.getByRole("link", { name: en(LW.subsSignIn) })).toHaveAttribute("href", next);
    expect(api.calls.some((c) => c.path.includes("/tutor") || c.path.endsWith("/submissions"))).toBe(false);
    expect(await violations(container)).toEqual([]);
  });

  it("says when there is no problem at the address, and when it failed to load", async () => {
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ status: 404, body: { error: "not_found" } });
    const first = renderLearn();
    expect(await screen.findByText(en(LW.notFoundTitle))).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "DSA Problems" })).toHaveAttribute("href", `/practice/${SITE}/practice`);
    first.unmount();
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ status: 500, body: { error: "internal" } });
    renderLearn();
    expect(await screen.findByText("internal · 500", { exact: false })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: en(LW.back) })).toBeInTheDocument();
  });

  it("offline: waits for the problem, and keeps Run and Submit for when the network is back", async () => {
    const first = await workspace().then(() => ({ ok: true }));
    expect(first.ok).toBe(true);
    act(() => {
      onlineManager.setOnline(false);
      window.dispatchEvent(new Event("offline"));
    });
    Object.defineProperty(navigator, "onLine", { configurable: true, get: () => false });
    act(() => {
      window.dispatchEvent(new Event("offline"));
    });
    expect(await screen.findByText(en(LW.offline))).toBeInTheDocument();
    expect(screen.getByRole("button", { name: en(LW.submit) })).toBeDisabled();
    expect(screen.getByRole("button", { name: en(LW.run) })).toBeDisabled();
    Object.defineProperty(navigator, "onLine", { configurable: true, get: () => true });
  });

  it("opened in a course (?course=) with no draft, starts in the course's language where the problem offers it; a draft keeps its own", async () => {
    const FIVE: Problem = {
      ...PAIR,
      question: { ...PAIR.question, languages: ["c", "cpp", "java", "javascript", "python"], starters: { python: "# read n\n", cpp: "int main() {}\n", java: "class Main {}\n", c: "", javascript: "" } } as unknown as Problem["question"],
    };
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: FIVE });
    const language = () => screen.getByRole("combobox", { name: en(LW.language) });
    const editor = () => screen.getByRole("textbox", { name: en(LW.editor) });
    const open = async () => {
      const view = renderLearn();
      await screen.findByRole("heading", { level: 1, name: PAIR.title });
      return view;
    };
    localStorage.removeItem(DRAFT);
    at("/problems/pair-sum?course=java");
    const first = await open();
    expect(language()).toHaveValue("java");
    await waitFor(() => expect(editor()).toHaveTextContent("class Main {}"));
    // The picker still offers every language the problem has.
    expect(within(language()).getAllByRole("option")).toHaveLength(5);
    first.unmount();

    // A course's language the problem does not offer: its own default, as before.
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: PAIR });
    at("/problems/pair-sum?course=java");
    const second = await open();
    expect(language()).toHaveValue("python");
    second.unmount();

    // A saved draft keeps its language, whatever the course.
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: FIVE });
    localStorage.setItem(DRAFT, JSON.stringify({ language: "python", source: "print(-1)\n" }));
    at("/problems/pair-sum?course=track-cpp");
    await open();
    expect(language()).toHaveValue("python");
    await waitFor(() => expect(editor()).toHaveTextContent("print(-1)"));
  });

  it("opened in a course in one language, the editorial shows that language's code only; with no course, all of it", async () => {
    // Shaped like the launch editorials: each language's own block in a section, and the references back to back ([[code-tabs]]).
    const editorial = [
      "## Problem",
      "Find the missing badges.",
      "## Coming Up With The Solution",
      "Mark each seen value by its sign.",
      "**C++: sign marking with `abs`.**",
      "```cpp\nint v = abs(a[i]);\n```",
      "**Java: the same, with `Math.abs`.**",
      "```java\nint v = Math.abs(a[i]);\n```",
      "A sketch of the brute force first:",
      "```python\nseen = set(a)\n```",
      "## Writing The Solution",
      // Eight launch editorials put the author's Java just before the references, and a few a table or a sketch after them.
      "The same in Java:",
      "```java\nfor (int k = 0; k < q; k++) { probe(k); }\n```",
      ["c", "cpp", "java", "python", "javascript"].map((l) => `\`\`\`${l}\n// the ${l} reference\n\`\`\``).join("\n\n"),
      "```text\nC++ / C   about 8 MB of stack\n```",
      "All programs mark and then read.",
    ].join("\n\n");
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: { ...PAIR, status: "solved", editorialLocked: false, editorial } });
    // The tab's short form: the solution's code in the course's language only.
    const brief = async () => {
      await workspace();
      await userEvent.click(screen.getByRole("tab", { name: en(LW.tabEditorial) }));
      const panel = await screen.findByRole("tabpanel", { name: en(LW.tabEditorial) });
      return (await within(panel).findByRole("region", { name: "The solution's code" })).textContent ?? "";
    };
    // The editorial's page: all of it.
    const page = async () => {
      renderLearn();
      return (await screen.findByRole("article")).textContent ?? "";
    };
    at("/problems/pair-sum?course=cpp");
    let code = await brief();
    expect(code).toContain("// the cpp reference");
    // The references, found before the course keeps its language: not the Java snippet, nor the table after them.
    for (const gone of ["// the java reference", "// the c reference", "// the python reference", "probe(k)", "8 MB of stack"]) expect(code).not.toContain(gone);
    cleanup();

    at("/problems/pair-sum?course=dsa-java");
    code = await brief();
    expect(code).toContain("// the java reference");
    for (const gone of ["// the cpp reference", "// the c reference", "probe(k)", "8 MB of stack"]) expect(code).not.toContain(gone);
    cleanup();

    at("/problems/pair-sum");
    code = await brief();
    for (const l of ["c", "cpp", "java", "python", "javascript"]) expect(code).toContain(`// the ${l} reference`);
    for (const gone of ["probe(k)", "8 MB of stack"]) expect(code).not.toContain(gone);
    cleanup();

    at("/problems/pair-sum/editorial?course=cpp");
    let shown = await page();
    expect(shown).toContain("int v = abs(a[i]);");
    expect(shown).toContain("// the cpp reference");
    expect(shown).toContain("C++: sign marking");
    for (const gone of ["Math.abs", "Java: the same", "// the java reference", "// the c reference", "// the python reference", "// the javascript reference"]) expect(shown).not.toContain(gone);
    // A lone sketch in another language is the only code of its step: it stays.
    expect(shown).toContain("seen = set(a)");
    expect(shown).toContain("All programs mark and then read.");
    cleanup();

    at("/problems/pair-sum/editorial?course=dsa-java");
    shown = await page();
    expect(shown).toContain("int v = Math.abs(a[i]);");
    expect(shown).toContain("// the java reference");
    for (const gone of ["int v = abs(", "C++: sign marking", "// the cpp reference", "// the c reference", "// the python reference"]) expect(shown).not.toContain(gone);
    cleanup();

    at("/problems/pair-sum/editorial");
    shown = await page();
    for (const l of ["c", "cpp", "java", "python", "javascript"]) expect(shown).toContain(`// the ${l} reference`);
    expect(shown).toContain("Java: the same");
  });

  it("opened in a course from a link: back goes to the course, and signing in comes back to the problem in it", async () => {
    localStorage.removeItem(SESSION);
    // The site's catalog has the course (the shell checks `?course=` against it: catalog-id.ts useCourseIdValid).
    api.routes["GET /practice/demo/catalog"] = () => ({ body: { ...CATALOG, courses: [...CATALOG.courses, { ...COURSE_CPP, slug: "java", title: "Java from zero", label: "Java" }] } });
    at("/problems/pair-sum?course=java");
    await workspace();
    expect(screen.getByRole("link", { name: en(LW.back) })).toHaveAttribute("href", `/practice/${SITE}/course/java`);
    expect(screen.getByRole("link", { name: en(LW.signInToRun) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("problems/pair-sum?course=java")}`);
    cleanup();

    // No course, or one Learn does not have: back as before.
    at("/problems/pair-sum?course=nope-java");
    await workspace();
    expect(screen.getByRole("link", { name: en(LW.back) })).toHaveAttribute("href", `/practice/${SITE}/practice`);
  });

  it("opened from a sheet's Focus mode (`?seq=`): \"Back to list\" goes to the sheet, and signing in keeps it", async () => {
    localStorage.removeItem(SESSION);
    at("/problems/pair-sum?seq=dsa-sheet");
    await workspace();
    expect(screen.getByRole("link", { name: en(LW.backToList) })).toHaveAttribute("href", `/practice/${SITE}/sheet/dsa-sheet`);
    expect(screen.getByRole("link", { name: en(LW.signInToRun) })).toHaveAttribute("href", `/practice/${SITE}/signin?next=${encodeURIComponent("problems/pair-sum?seq=dsa-sheet")}`);
  });

  it("offers the statement's reading language in the problem pane's head (EN | HG), and the statement follows it", async () => {
    api.routes["GET /practice/demo/problems/pair-sum"] = bilingual(PAIR, { title: "Target sum wala pair", question: { ...PAIR.question, stem: "Target sum wala pair\n\nDo positions dhoondo jinka jod **target** ho." } as Problem["question"] });
    await workspace();
    const head = screen.getByRole("tablist", { name: en(LW.problem) }).parentElement!;
    const choice = within(head).getByRole("radiogroup", { name: "Reading language" });
    expect(within(choice).getByRole("radio", { name: "English (EN)" })).toBeChecked();
    await userEvent.click(within(choice).getByRole("radio", { name: "Hinglish (HG)" }));
    const title = await screen.findByRole("heading", { level: 2, name: "Target sum wala pair" });
    expect(title).toHaveAttribute("lang", "en-IN");
    expect(screen.getByText("Do positions dhoondo jinka jod", { exact: false }).closest("[data-content]")).toHaveAttribute("lang", "en-IN");
    // Only on the statement: the other tabs' heads have no switch.
    await userEvent.click(screen.getByRole("tab", { name: /^Submissions/ }));
    expect(within(head).queryByRole("radiogroup", { name: "Reading language" })).toBeNull();
    expect(await violations(document.body)).toEqual([]);
  });

  it("speaks English even when the app's language is Hindi (tracker row 142u)", async () => {
    localStorage.setItem("parikshaa.language", "hi");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: PAIR.title })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: en(LW.submit) })).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: en(LW.tabEditorial) })).toBeInTheDocument();
  });
});

describe("while AI is coming in the paid plan (tracker row 142t)", () => {
  const tutor = (nextHint: Record<string, unknown> | null, entries: unknown[] = []) => () => ({ body: { entries, nextHint, failures: 1, costs: { hint1: 0, hint: 5, review: 10, doubt: 5 } } });
  const hints = () => screen.getByRole("region", { name: en(LW.hints) });
  const aiPosts = () => api.calls.filter((c) => c.method === "POST" && c.path.includes("/tutor"));
  beforeEach(() => {
    api.routes["GET /practice/demo/plus"] = () => ({ body: PLUS_SOON });
  });

  it("opens the author's hint 1 for free, as the API gives it", async () => {
    api.routes["GET /practice/demo/problems/pair-sum/tutor"] = tutor({ level: 1, credits: 0, available: true, soon: false });
    api.routes["POST /practice/demo/problems/pair-sum/tutor/hint"] = () => ({ body: { id: "h1", mode: "hint", hintLevel: 1, answer: "Sort first.", credits: 0, createdAt: "2026-10-27T10:00:00Z", data: null } });
    await workspace();
    await userEvent.click(await within(hints()).findByRole("button", { name: "Open hint 1 · free" }));
    await waitFor(() => expect(aiPosts().map((c) => c.path)).toEqual(["/practice/demo/problems/pair-sum/tutor/hint"]));
  });

  it("hint 2 says \"Coming soon in paid plan\": no button, no request, no credits", async () => {
    api.routes["GET /practice/demo/problems/pair-sum/tutor"] = tutor({ level: 2, credits: 5, available: true, soon: true }, [
      { id: "h1", mode: "hint", hintLevel: 1, answer: "The array is **sorted**.", credits: 0, createdAt: "2026-10-27T10:00:00Z", question: "" },
    ]);
    const { container } = await workspace().then(() => ({ container: document.body }));
    expect(await within(hints()).findByText(/Hint 2 · Coming soon in paid plan/)).toBeInTheDocument();
    expect(within(hints()).getByText("sorted").tagName).toBe("STRONG");
    expect(within(hints()).queryByRole("button")).toBeNull();
    expect(within(hints()).queryByText(/credits/)).toBeNull();
    expect(aiPosts()).toEqual([]);
    expect(await violations(container)).toEqual([]);
  });

  it("the site's overview wins: a history that says hint 2 is not soon (an API with its AI open) still shows it coming, and asks nothing", async () => {
    api.routes["GET /practice/demo/problems/pair-sum/tutor"] = tutor({ level: 2, credits: 20, available: true, soon: false }, [
      { id: "h1", mode: "hint", hintLevel: 1, answer: "The array is sorted.", credits: 0, createdAt: "2026-10-27T10:00:00Z", question: "" },
    ]);
    await workspace();
    expect(await within(hints()).findByText(/Hint 2 · Coming soon in paid plan/)).toBeInTheDocument();
    expect(within(hints()).queryByRole("button")).toBeNull();
    expect(within(hints()).queryByText(/credits/)).toBeNull();
    expect(aiPosts()).toEqual([]);
  });

  it("with AI on, a hint the history says is coming soon is not a button either", async () => {
    api.routes["GET /practice/demo/plus"] = () => ({ body: { ...PLUS_SOON, ai: "on" } });
    api.routes["GET /practice/demo/problems/pair-sum/tutor"] = tutor({ level: 2, credits: 5, available: true, soon: true });
    await workspace();
    expect(await within(hints()).findByText(/Hint 2 · Coming soon in paid plan/)).toBeInTheDocument();
    expect(within(hints()).queryByRole("button")).toBeNull();
  });

  it("an API from before `soon`: an AI hint (hint 1 not the author's, hint 2) is still \"Coming soon\"", async () => {
    api.routes["GET /practice/demo/problems/pair-sum/tutor"] = tutor({ level: 1, credits: 10, available: true });
    await workspace();
    expect(await within(hints()).findByText(/Hint 1 · Coming soon in paid plan/)).toBeInTheDocument();
    expect(within(hints()).queryByRole("button")).toBeNull();
  });

  it("the Sahayak pane's toggle and \"Ask why it fails\" say Soon and open the card; nothing asks the tutor", async () => {
    await workspace();
    const toggle = await screen.findByRole("button", { name: "Sahayak Soon", pressed: false });
    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    await userEvent.click(await within(result()).findByRole("button", { name: "Why does it fail? Ask Soon" }));
    expect(await screen.findByRole("heading", { name: "Coming soon in paid plan" })).toBeInTheDocument();
    expect(screen.getByText("Every course, lesson, problem and editorial is free now.")).toBeInTheDocument();
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(document.querySelector('a[href*="/plus"]')).toBeNull();
    expect(aiPosts()).toEqual([]);
    expect(api.calls.some((c) => c.path.endsWith("/credits"))).toBe(false);
  });

  it("on a phone, the Sahayak tab says Soon in its name, with the tag every way in has, and opens the card; closing it goes back to the code", async () => {
    window.matchMedia = vi.fn((query: string) => ({ matches: query.includes("860") || query.includes("1180"), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
    await workspace();
    const tabs = screen.getByRole("tablist", { name: en(LW.panesTabs) });
    const tab = await within(tabs).findByRole("tab", { name: "Sahayak Soon" });
    expect(tab.querySelector(".ln-soon-pair > .ln-soon")).toHaveTextContent("Soon");
    await userEvent.click(tab);
    expect(tab).toHaveAttribute("aria-selected", "true");
    const panel = screen.getByRole("tabpanel", { name: "Sahayak Soon" });
    expect(await within(panel).findByRole("heading", { name: "Coming soon in paid plan" })).toBeVisible();
    await userEvent.click(within(panel).getByRole("button", { name: en(T.close) }));
    expect(within(tabs).getByRole("tab", { name: "Code" })).toHaveAttribute("aria-selected", "true");
    expect(aiPosts()).toEqual([]);
  });
});

describe("Learn's chrome is English: what the learner reads is marked data-content (STAGING-FINISH §9 T2)", () => {
  // The staging check's own words (learn-ai-soon.spec.ts): none may show outside [data-content].
  const HINGLISH = /\b(karo|kholo|baaki|nahi|aapka|aapki|aapke|chuno|dikhao|poochho|jaari|rakho|seekho|abhyas|kaam|mera|meri|taiyari|dekho|likho|padho)\b/i;
  const chrome = () => {
    const copy = document.body.cloneNode(true) as HTMLElement;
    for (const el of copy.querySelectorAll("[data-content], script, style")) el.remove();
    return copy.textContent ?? "";
  };
  const SAY = "Koi sawaal ho to class teacher ko call karo.\n";
  const STARTER = "# the token number is already read\n# yahan likho: print the call for token t\n";

  it("a starter, samples, Run and Submit's tests, a custom input and a submission's code hold Hinglish, and the chrome none", async () => {
    localStorage.removeItem(DRAFT);
    api.routes["GET /practice/demo/plus"] = () => ({ body: PLUS_SOON });
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({
      body: { ...PAIR, question: { ...PAIR.question, starter: STARTER, starters: { python: STARTER, cpp: "// yahan likho\n" }, samples: [{ input: SAY, output: "karo\n", explanation: "Dekho: one line." }] } },
    });
    const ran = { input: SAY, expectedOutput: "karo\n", stdout: "nahi\n", stderr: "", timeMs: 9, memoryKb: 800 };
    api.routes["POST /practice/demo/problems/pair-sum/run"] = () => ({ body: { compiled: true, results: [{ ...ran, status: "wrong_answer" }] } });
    submitted = verdict("wrong_answer", [testCase(1, "wrong_answer", true, { input: SAY, expectedOutput: "karo\n", stdout: "nahi\n" })]);
    api.routes["GET /practice/demo/problems/pair-sum/submissions"] = () => ({
      body: { submissions: [{ id: "s2", language: "python", answer: "print('kaam karo')", status: "wrong_answer", passed: 0, total: 1, timeMs: 46, memoryKb: 4100, createdAt: "2026-10-27T10:00:00Z", inContest: false }] },
    });
    await workspace();
    await waitFor(() => expect(document.querySelector(".lw-editor")?.textContent).toContain("yahan likho"));
    expect(chrome().match(HINGLISH)?.[0] ?? null).toBeNull();

    await userEvent.click(screen.getByRole("button", { name: en(LW.run) }));
    expect(await within(result()).findAllByText(/nahi/)).not.toHaveLength(0);
    expect(chrome().match(HINGLISH)?.[0] ?? null).toBeNull();

    await userEvent.click(screen.getByRole("button", { name: en(LW.submit) }));
    expect(await within(result()).findByRole("region", { name: /failing test/ })).toBeInTheDocument();
    expect(chrome().match(HINGLISH)?.[0] ?? null).toBeNull();

    await userEvent.click(screen.getByRole("tab", { name: en(LW.testcase) }));
    await userEvent.click(screen.getByRole("button", { name: en(LW.custom) }));
    expect(chrome().match(HINGLISH)?.[0] ?? null).toBeNull();

    await userEvent.click(screen.getByRole("tab", { name: /Submissions/ }));
    await userEvent.click(await screen.findByRole("button", { name: /Submission 1/ }));
    expect(await screen.findByText("print('kaam karo')")).toBeInTheDocument();
    expect(chrome().match(HINGLISH)?.[0] ?? null).toBeNull();
    // The check is not empty: the page does hold the Hinglish, inside what the learner reads.
    expect(document.body.textContent).toMatch(/yahan likho/);
    expect(document.body.textContent).toMatch(/karo/);
  });
});
