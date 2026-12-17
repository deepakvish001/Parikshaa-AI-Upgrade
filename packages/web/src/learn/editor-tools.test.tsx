import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Problem } from "../practice/client.ts";
import { ED, indentOf, tabKey, tabsKey } from "./editor-tools.tsx";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { PROBLEM_EXTRAS } from "./fixtures-tp1.ts";
import { LW } from "./LearnWorkspace.tsx";
import { T } from "./text.ts";

/**
 * The code pane's tools (TP1 L4b, #49) against the fake API: code tabs (a draft each on this device, the first under
 * the old site's key; Run and Submit take the tab in front), copy, re-indent, the editor's settings, full screen,
 * "Guide me" (Sahayak, Soon), and the Tests tab (examples from the last Run, hidden tests as counts from the last
 * Submit, never their inputs). An SQL problem keeps its single query.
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
const draft = (source: string, language = "cpp") => JSON.stringify({ language, source });
const editor = () => screen.getByRole("textbox", { name: LW.editor[0] });
const source = (key: string) => (JSON.parse(localStorage.getItem(key) ?? "null") as { source: string } | null)?.source;

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  localStorage.setItem(SESSION, "pl_good");
  at("/problems/two-sum");
  api = fakeApi();
  api.routes["GET /practice/demo/problems/two-sum/submissions"] = () => ({ body: { submissions: [] } });
  api.routes["POST /practice/demo/problems/two-sum/run"] = () => ({
    body: { compiled: true, results: [{ input: "2\n2 7\n9\n", expectedOutput: "0 1\n", status: "passed", stdout: "0 1\n", stderr: "", timeMs: 9, memoryKb: 800 }] },
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const workspace = async () => {
  renderLearn();
  await screen.findByRole("heading", { level: 1, name: PROBLEM_EXTRAS.title });
  await waitFor(() => expect(editor()).toBeInTheDocument());
};

describe("code tabs", () => {
  it("one tab is the draft as it always was; a second is its own draft, and Run takes the tab in front", async () => {
    localStorage.setItem(tabKey(SITE, "two-sum", 0), draft("int a;"));
    await workspace();
    const strip = screen.getByRole("tablist", { name: ED.tabs });
    expect(within(strip).getAllByRole("tab")).toHaveLength(1);
    expect(tabKey(SITE, "two-sum", 0)).toBe(`parikshaa.practice.${SITE}.draft.two-sum`);
    await waitFor(() => expect(editor()).toHaveTextContent("int a;"));

    await userEvent.click(screen.getByRole("button", { name: ED.addTab }));
    const second = within(strip).getByRole("tab", { name: "Code 2" });
    expect(second).toHaveAttribute("aria-selected", "true");
    // A new tab starts from the starter code.
    await waitFor(() => expect(editor()).toHaveTextContent("int main() {}"));
    expect(JSON.parse(localStorage.getItem(tabsKey(SITE, "two-sum"))!)).toEqual({ count: 2, active: 1 });
    await userEvent.click(screen.getByRole("button", { name: LW.run[0] }));
    await waitFor(() => expect(api.calls.find((c) => c.path.endsWith("/run"))?.body).toEqual({ language: "cpp", source: "int main() {}\n" }));

    // Arrow keys move between the tabs; the first still holds its own code.
    second.focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(within(strip).getByRole("tab", { name: "Code 1" })).toHaveFocus();
    await waitFor(() => expect(editor()).toHaveTextContent("int a;"));
    expect(await violations(document.body)).toEqual([]);
  });

  it("opens the tab that was in front, and closing one moves the later ones up", async () => {
    localStorage.setItem(tabKey(SITE, "two-sum", 0), draft("one"));
    localStorage.setItem(tabKey(SITE, "two-sum", 1), draft("two"));
    localStorage.setItem(tabKey(SITE, "two-sum", 2), draft("three"));
    localStorage.setItem(tabsKey(SITE, "two-sum"), JSON.stringify({ count: 3, active: 1 }));
    vi.spyOn(window, "confirm").mockReturnValue(true);
    await workspace();
    await waitFor(() => expect(editor()).toHaveTextContent("two"));
    await userEvent.click(screen.getByRole("button", { name: "Close Code 2" }));
    expect(window.confirm).toHaveBeenCalled();
    expect(screen.getAllByRole("tab", { name: /^Code \d$/ })).toHaveLength(2);
    await waitFor(() => expect(editor()).toHaveTextContent("one"));
    expect(source(tabKey(SITE, "two-sum", 1))).toBe("three");
    expect(localStorage.getItem(tabKey(SITE, "two-sum", 2))).toBeNull();
  });

  it("an SQL problem keeps its one query: no tabs, no re-indent", async () => {
    api.routes["GET /practice/demo/problems/two-sum"] = () => ({
      body: { ...PROBLEM_EXTRAS, question: { ...PROBLEM_EXTRAS.question, language: "sql", languages: ["sql"], starter: "SELECT 1;\n", starters: { sql: "SELECT 1;\n" }, samples: [] } } as Problem,
    });
    renderLearn();
    await screen.findByRole("heading", { level: 1, name: PROBLEM_EXTRAS.title });
    await screen.findByRole("textbox", { name: LW.queryEditor[0] });
    expect(screen.queryByRole("tablist", { name: ED.tabs })).toBeNull();
    expect(screen.queryByRole("button", { name: ED.reindent })).toBeNull();
    expect(screen.getByRole("button", { name: ED.copy })).toBeInTheDocument();
  });
});

describe("copy, re-indent, settings, full screen, Guide me", () => {
  it("copies the code in front", async () => {
    const writeText = vi.fn(async () => undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    localStorage.setItem(tabKey(SITE, "two-sum", 0), draft("int copied;"));
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: ED.copy }));
    expect(writeText).toHaveBeenCalledWith("int copied;");
    expect(await screen.findByText(ED.copied)).toBeInTheDocument();
  });

  it("re-indents the code by the language's rules, and says when it was already right", async () => {
    localStorage.setItem(tabKey(SITE, "two-sum", 0), draft("int main() {\nreturn 0;\n}\n"));
    await workspace();
    await waitFor(() => expect(editor()).toHaveTextContent("return 0;"));
    await userEvent.click(screen.getByRole("button", { name: ED.reindent }));
    await waitFor(() => expect(source(tabKey(SITE, "two-sum", 0))).toMatch(/\{\n\s+return 0;\n\}/));
    expect(await screen.findByText(ED.reindented)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: ED.reindent }));
    expect(await screen.findByText(ED.reindentSame)).toBeInTheDocument();
  });

  it("keeps code already indented by 4 spaces as it is (the editor follows the code's indent, not a fixed 2)", async () => {
    const four = "def f(x):\n    if x:\n        return 1\n    return 2\n";
    localStorage.setItem(tabKey(SITE, "two-sum", 0), draft(four, "python"));
    await workspace();
    await waitFor(() => expect(editor()).toHaveTextContent("return 2"));
    await userEvent.click(screen.getByRole("button", { name: ED.reindent }));
    expect(await screen.findByText(ED.reindentSame)).toBeInTheDocument();
    expect(source(tabKey(SITE, "two-sum", 0))).toBe(four);
  });

  it("finds the code's indent: the smallest of 2, 4 or 8 spaces a line starts with, else 4", () => {
    expect(indentOf("int main() {\nreturn 0;\n}")).toBe(4);
    expect(indentOf("def f():\n    return 1\n")).toBe(4);
    expect(indentOf("if x:\n  y\n    z\n")).toBe(2);
    expect(indentOf("a\n   b\n        c\n      \n")).toBe(8);
  });

  it("keeps the editor's settings on this device; Escape closes them and gives focus back", async () => {
    await workspace();
    const open = screen.getByRole("button", { name: ED.settings });
    await userEvent.click(open);
    expect(open).toHaveAttribute("aria-expanded", "true");
    const panel = screen.getByRole("group", { name: ED.settings });
    await userEvent.selectOptions(within(panel).getByRole("combobox", { name: ED.fontSize }), "18");
    await userEvent.selectOptions(within(panel).getByRole("combobox", { name: ED.tabSize }), "4");
    expect(JSON.parse(localStorage.getItem("parikshaa.learn.editor")!)).toEqual({ fontSize: 18, tabSize: 4 });
    await userEvent.keyboard("{Escape}");
    expect(open).toHaveAttribute("aria-expanded", "false");
    expect(open).toHaveFocus();
    expect(panel).not.toBeVisible();
  });

  it("puts the code pane in full screen where the browser can, and offers nothing where it cannot", async () => {
    await workspace();
    expect(screen.queryByRole("button", { name: ED.fullscreen })).toBeNull();
    document.body.innerHTML = "";
    Object.defineProperty(document, "fullscreenEnabled", { configurable: true, value: true });
    let full: Element | null = null;
    Object.defineProperty(document, "fullscreenElement", { configurable: true, get: () => full });
    const request = vi.fn(async function (this: Element) {
      full = this;
      document.dispatchEvent(new Event("fullscreenchange"));
    });
    Element.prototype.requestFullscreen = request as unknown as Element["requestFullscreen"];
    document.exitFullscreen = vi.fn(async () => {
      full = null;
      document.dispatchEvent(new Event("fullscreenchange"));
    });
    try {
      await workspace();
      await userEvent.click(screen.getByRole("button", { name: ED.fullscreen }));
      expect(request.mock.contexts[0]).toHaveClass("kit-pane");
      const leave = await screen.findByRole("button", { name: ED.leaveFullscreen });
      expect(leave).toHaveAttribute("aria-pressed", "true");
      await userEvent.click(leave);
      expect(await screen.findByRole("button", { name: ED.fullscreen })).toBeInTheDocument();
    } finally {
      Object.defineProperty(document, "fullscreenEnabled", { configurable: true, value: false });
    }
  });

  it("\"Guide me\" says Soon and opens Sahayak's pane on the problem", async () => {
    await workspace();
    await userEvent.click(screen.getByRole("button", { name: /^Guide me/ }));
    expect(await screen.findByRole("heading", { name: T.sahayak[0] })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Why did it fail?" })).toBeNull();
  });
});

describe("the Tests tab", () => {
  it("shows each example's pass or fail from the last Run, and the hidden tests as counts after Submit, never their inputs", async () => {
    api.routes["POST /practice/demo/problems/two-sum/submit"] = () => ({
      body: {
        status: "wrong_answer",
        passed: 2,
        total: 4,
        compileOutput: null,
        timeMs: 12,
        memoryKb: 900,
        stopped: "failures",
        cases: [
          { number: 1, visible: true, status: "passed", timeMs: 1, memoryKb: 1, input: "2\n2 7\n9\n", expectedOutput: "0 1\n", stdout: "0 1\n", result: null, stderr: "" },
          { number: 2, visible: false, status: "passed", timeMs: 1, memoryKb: 1, input: null, expectedOutput: null, stdout: null, result: null, stderr: null },
          { number: 3, visible: false, status: "wrong_answer", timeMs: 1, memoryKb: 1, input: null, expectedOutput: null, stdout: null, result: null, stderr: null },
        ],
        submissionId: "s1",
        firstSolve: false,
      },
    });
    localStorage.setItem(tabKey(SITE, "two-sum", 0), draft("int main() { return 0; }"));
    await workspace();
    const tests = screen.getByRole("tab", { name: ED.tests });
    await userEvent.click(tests);
    const panel = () => screen.getByRole("tabpanel", { name: ED.tests });
    expect(within(panel()).getByText(ED.sampleNone)).toBeInTheDocument();
    expect(within(panel()).getByText(ED.hiddenNone)).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: LW.run[0] }));
    await screen.findByText(/1 of 1 examples pass/);
    await userEvent.click(screen.getByRole("tab", { name: ED.tests }));
    expect(within(panel()).getByText(ED.pass)).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: LW.submit[0] }));
    await screen.findByText("2 of 4 tests pass");
    await userEvent.click(screen.getByRole("tab", { name: ED.tests }));
    expect(within(panel()).getByText("1 of 2 hidden tests pass")).toBeInTheDocument();
    expect(within(panel()).getByText("1 more tests were not run: the judge stopped first.")).toBeInTheDocument();
    expect(panel().textContent).not.toContain("null");
    expect(await violations(panel())).toEqual([]);
    act(() => undefined);
  });
});
