import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { WebCheck } from "@parikshaa/core/web";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "../fake-api.tsx";
import { CHECKS, SOLVED, WEB_PROBLEM } from "./fixture.ts";
import type { CheckResult } from "./run.ts";

/**
 * Code Studio in Learn's workspace against a fake of the practice site's API: files, tabs, Run's results, Submit and its
 * verdict, the judge away, drafts. A check itself needs a browser that lays a page out, so Run's checks are given their
 * results here; the frame, the shim and the probe run in Chromium (docs/learn/WEB-STUDIO.md).
 */
const told: { results: readonly CheckResult[]; files: Readonly<Record<string, string>> | null } = { results: [], files: null };
vi.mock("./run.ts", () => ({
  runChecks: async (checks: readonly WebCheck[], files: Readonly<Record<string, string>>, _page: unknown, _entry: string, tell: (i: number, r: CheckResult) => void) => {
    told.files = files;
    checks.forEach((_c, i) => tell(i, told.results[i]!));
  },
}));

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
    iframes: false,
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** The compiler's thread, answered by hand: what jsdom has none of. */
class FakeWorker {
  static all: FakeWorker[] = [];
  asked: { n: number; files: Record<string, string> }[] = [];
  onmessage: ((e: { data: unknown }) => void) | null = null;
  onerror: (() => void) | null = null;
  terminate = vi.fn();
  constructor() {
    FakeWorker.all.push(this);
  }
  postMessage(ask: { n: number; files: Record<string, string> }) {
    this.asked.push(ask);
  }
  say(news: object) {
    act(() => this.onmessage?.({ data: { n: this.asked.at(-1)!.n, ...news } }));
  }
}
const REACT_SETUP = {
  entry: "index.html",
  allowNew: true,
  files: [
    { path: "index.html", content: `<!doctype html><html lang="en"><head><title>T</title></head><body><div id="root"></div><script type="module" src="app.tsx"></script></body></html>`, readOnly: true },
    { path: "app.tsx", content: `const a: number = "x";\nconst b = 2;\n` },
  ],
};
const reactProblem = { ...WEB_PROBLEM, question: { ...WEB_PROBLEM.question, starters: { web: JSON.stringify(REACT_SETUP) } } };

const PATH = "/practice/demo/problems/mess-plate-counter";
let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "pl_good");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  window.confirm = () => true;
  window.history.replaceState(null, "", `/practice/${SITE}/problems/mess-plate-counter`);
  told.results = [{ state: "failed", message: { en: "No button on the page.", hg: "Button nahi mila." }, step: 0 }, { state: "passed" }, { state: "judge" }];
  told.files = null;
  FakeWorker.all = [];
  vi.stubGlobal("Worker", FakeWorker);
  api = fakeApi();
  api.routes[`GET ${PATH}`] = () => ({ body: WEB_PROBLEM });
  api.routes[`GET ${PATH}/submissions`] = () => ({ body: { submissions: [{ id: "s1", language: "web", answer: JSON.stringify({ files: SOLVED }), status: "passed", passed: 5, total: 5, timeMs: 200, memoryKb: null, createdAt: "2026-12-27T10:00:00Z", inContest: false }] } });
  api.routes[`GET ${PATH}/draft`] = () => ({ body: { source: null, updatedAt: null } });
  api.routes[`PUT ${PATH}/draft`] = () => ({ body: { updatedAt: new Date().toISOString() } });
});

const files = () => within(screen.getByRole("navigation", { name: "Files" }));
const tab = (name: string | RegExp) => screen.getByRole("tab", { name });
/** A pane's tabs, by name; the one in front with a star. */
const row = (pane: string) => within(screen.getByRole("tablist", { name: `${pane}: open tabs` })).getAllByRole("tab").map((t) => `${t.textContent}${t.getAttribute("aria-selected") === "true" ? "*" : ""}`);
const open = async () => {
  const view = renderLearn();
  await screen.findByRole("textbox", { name: "index.html, your code" }, { timeout: 15_000 });
  return view;
};

describe("Code Studio", () => {
  it("opens a web problem's files beside its statement and a sandboxed preview, with nothing axe objects to", async () => {
    const user = userEvent.setup();
    const { container } = await open();
    expect(row("Problem")).toEqual(["Description*", "Solution", "Submissions1", "Saved code"]);
    expect(row("Code")).toEqual(["Files", "<>index.html*", "#style.css", "JSapp.js", "#base.css"]);
    expect(row("Preview")).toEqual(["Browser*", "Run tests", "Console"]);
    expect(screen.getByRole("button", { name: "Written in HTML, CSS and JavaScript" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    await user.click(tab("Files"));
    expect(screen.getByText(/counts plates by hand/)).toBeInTheDocument();
    // Its checks are the Tests panel's, not worked examples of input and output.
    expect(screen.queryByText("Example 1")).not.toBeInTheDocument();
    expect(files().getAllByRole("button").map((b) => b.getAttribute("title")).filter((t) => /\./.test(t ?? "") && !/^(Rename|Delete)/.test(t!))).toEqual(["index.html", "base.css", "style.css", "app.js"]);
    expect(files().getByRole("button", { name: /base\.css.*Read only/ })).toBeInTheDocument();
    expect(files().queryByRole("button", { name: "Delete base.css" })).not.toBeInTheDocument();
    expect(files().queryByRole("button", { name: "Rename index.html" })).not.toBeInTheDocument();
    await waitFor(() => expect(container.querySelector("iframe")).toHaveAttribute("sandbox", "allow-scripts"));
    expect(await violations(container)).toEqual([]);
  }, 60_000);

  it("adds, renames and deletes a file, and keeps them on the device", async () => {
    const user = userEvent.setup();
    await open();
    await user.click(tab("Files"));
    await user.click(files().getByRole("button", { name: "New file" }));
    await user.type(files().getByRole("textbox", { name: "File name" }), "Not OK{Enter}");
    expect(files().getByRole("alert")).toHaveTextContent("Small letters");
    await user.clear(files().getByRole("textbox"));
    await user.type(files().getByRole("textbox"), "extra.css{Enter}");
    expect(tab("extra.css")).toHaveAttribute("aria-selected", "true");
    expect(tab("extra.css")).toHaveFocus();
    await user.click(tab("Files"));
    await user.click(files().getByRole("button", { name: "Rename extra.css" }));
    await user.clear(files().getByRole("textbox"));
    await user.type(files().getByRole("textbox"), "more.css{Enter}");
    // Its tab goes by the new name, and the list stays.
    expect(row("Code").slice(-1)).toEqual(["#more.css"]);
    await waitFor(() => expect(files().getByRole("button", { name: "more.css" })).toHaveFocus());
    expect(Object.keys(JSON.parse(JSON.parse(localStorage.getItem("parikshaa.practice.demo.web.mess-plate-counter")!).source).files)).toContain("more.css");
    await user.click(files().getByRole("button", { name: "Delete more.css" }));
    expect(screen.queryByRole("tab", { name: "more.css" })).not.toBeInTheDocument();
  }, 60_000);

  it("shows each visible check's result, and which wait for Submit", async () => {
    const user = userEvent.setup();
    await open();
    await user.click(screen.getByRole("button", { name: "Run" }));
    expect(await screen.findByText("1 of 2 checks pass here")).toBeInTheDocument();
    expect(screen.getByText("No button on the page.")).toBeInTheDocument();
    expect(screen.getByText("Checked on Submit: it needs a real pointer", { selector: "p" })).toBeInTheDocument();
    expect(Object.keys(told.files!)).toContain("app.js");
    expect(api.calls.some((c) => c.path.endsWith("/run"))).toBe(false);
  }, 60_000);

  it("submits the files, and shows a hidden check by its number alone", async () => {
    const user = userEvent.setup();
    const shown = (i: number, status: string, stdout: string | null = null) => ({ number: i + 1, visible: true, status, timeMs: 90, memoryKb: null, input: JSON.stringify(CHECKS[i]), expectedOutput: "", stdout, result: null, stderr: "" });
    api.routes[`POST ${PATH}/submit`] = () => ({
      body: {
        status: "wrong_answer", passed: 1, total: 3, compileOutput: null, timeMs: 90, memoryKb: null, submissionId: "s2", firstSolve: false, stopped: null,
        cases: [shown(0, "passed"), shown(1, "wrong_answer", JSON.stringify({ message: { en: "`.dishes li`: they are in 3 rows.", hg: "3 rows me hain." }, step: 0 })), { number: 3, visible: false, status: "wrong_answer", timeMs: 90, memoryKb: null, input: null, expectedOutput: null, stdout: null, result: null, stderr: null }],
      },
    });
    await open();
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("Not accepted yet")).toBeInTheDocument();
    expect(screen.getByText("1 of 3 checks pass")).toBeInTheDocument();
    expect(screen.getByText(/they are in 3 rows/)).toBeInTheDocument();
    expect(screen.getByText("Hidden check 1")).toBeInTheDocument();
    const sent = api.calls.find((c) => c.path.endsWith("/submit"))!.body as { answer: string; language: string };
    expect(sent.language).toBe("web");
    expect(Object.keys(JSON.parse(sent.answer).files)).toEqual(["index.html", "base.css", "style.css", "app.js"]);
  }, 60_000);

  it("says the work is saved when the judge is away, and reads a submission's files", async () => {
    const user = userEvent.setup();
    api.routes[`POST ${PATH}/submit`] = () => ({ status: 503, body: { error: "runner_unavailable", message: "no judge" } });
    await open();
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText(/The judge is not available just now. Your work is saved/)).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: /Submissions/ }));
    await user.click(await screen.findByRole("button", { name: /Accepted/ }));
    expect(screen.getByText(/---- app\.js ----/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Put this code in the editor" }));
    await waitFor(() => expect(localStorage.getItem("parikshaa.practice.demo.web.mess-plate-counter")).toContain("Add a plate</button>"));
  }, 60_000);

  it("never starts the compiler for a project without TypeScript or JSX", async () => {
    await open();
    expect(FakeWorker.all).toEqual([]);
    expect(screen.queryByRole("tab", { name: /Problems/ })).not.toBeInTheDocument();
  }, 60_000);

  it("lists what does not build, leads to its line, and has nothing to run until it does", async () => {
    const user = userEvent.setup();
    api.routes[`GET ${PATH}`] = () => ({ body: reactProblem });
    const { container } = renderLearn();
    const editor = await screen.findByRole("textbox", { name: "app.tsx, your code" }, { timeout: 15_000 });
    await waitFor(() => expect(FakeWorker.all).toHaveLength(1));
    const worker = FakeWorker.all[0]!;
    expect(screen.getByText("Getting the compiler (about 1 MB, once)…")).toBeInTheDocument();
    expect(Object.keys(worker.asked[0]!.files)).toEqual(["index.html", "app.tsx"]);
    worker.say({ kind: "working" });
    worker.say({ kind: "built", modules: [], built: { files: {}, lines: {}, errors: [{ file: "app.tsx", line: 2, column: 7, text: "Expression expected.", kind: "build" }] } });
    expect(screen.getByRole("alert")).toHaveTextContent("Does not build.");
    await user.click(screen.getByRole("button", { name: "Run" }));
    expect(await screen.findByText(/there is no page to check/)).toBeInTheDocument();
    expect(told.files).toBeNull();
    await user.click(screen.getByRole("button", { name: /Expression expected\..*app\.tsx:2:7/ }));
    await waitFor(() => expect(editor).toHaveFocus());
    expect(editor.closest(".cm-editor")!.querySelector(".cm-activeLineGutter")).toHaveTextContent("2");
    expect(await violations(container)).toEqual([]);
  }, 60_000);

  it("runs a page with type errors, and warns that Submit will not take it", async () => {
    const user = userEvent.setup();
    api.routes[`GET ${PATH}`] = () => ({ body: reactProblem });
    api.routes[`POST ${PATH}/submit`] = () => ({ body: { status: "compile_error", passed: 0, total: 3, compileOutput: "app.tsx:1:7  Type 'string' is not assignable.\n  A second line.", timeMs: null, memoryKb: null, submissionId: "s3", firstSolve: false, stopped: null, cases: [] } });
    renderLearn();
    await waitFor(() => expect(FakeWorker.all).toHaveLength(1), { timeout: 15_000 });
    const worker = FakeWorker.all[0]!;
    worker.say({ kind: "built", modules: [], built: { files: worker.asked[0]!.files, lines: {}, errors: [] } });
    worker.say({ kind: "checked", errors: [{ file: "app.tsx", line: 1, column: 7, text: "Type 'string' is not assignable to type 'number'.", kind: "type" }] });
    expect(await screen.findByText("Type errors to fix")).toBeInTheDocument();
    await user.click(screen.getByRole("tab", { name: /^Problems ?1$/ }));
    expect(screen.getByText(/The page still runs/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Run" }));
    expect(await screen.findByText("1 of 2 checks pass here")).toBeInTheDocument();
    // What is checked is the learner's own file, never the compiler's.
    expect(told.files!["app.tsx"]).toContain("const a: number");
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText(/The judge could not build this/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /A second line\..*app\.tsx:1:7/s })).toBeInTheDocument();
  }, 60_000);

  it("opens, closes and moves tabs, and finds the layout again", async () => {
    const user = userEvent.setup();
    const { container, unmount } = await open();
    await user.click(screen.getByRole("button", { name: "Open a new tab: Problem" }));
    const picks = within(screen.getByRole("region", { name: "Tabs" }));
    expect(picks.getAllByRole("button").map((b) => b.textContent)).toEqual(["Description", "Solution", "Submissions", "My note", "Saved code", "Checklist", "Files", "Browser", "Run tests", "Verdict", "Console", "Editor shortcuts"]);
    expect(within(screen.getByRole("region", { name: "Files" })).getAllByRole("button")).toHaveLength(4);
    expect(await violations(container)).toEqual([]);
    // One that is open elsewhere comes here.
    await user.click(picks.getByRole("button", { name: "Run tests" }));
    expect(row("Problem").slice(-2)).toEqual(["Saved code", "Run tests*"]);
    expect(row("Preview")).toEqual(["Browser*", "Console"]);
    expect(tab("Run tests")).toHaveFocus();
    // Run shows its results where the learner has put them.
    await user.click(tab("Description"));
    await user.click(screen.getByRole("button", { name: "Run" }));
    expect(await screen.findByText("1 of 2 checks pass here")).toBeVisible();
    expect(row("Problem").slice(-1)).toEqual(["Run tests*"]);

    // By the keyboard: along the row, and closed.
    tab("Run tests").focus();
    await user.keyboard("{ArrowLeft}");
    expect(tab("Saved code")).toHaveFocus();
    await user.keyboard("{Delete}");
    expect(screen.queryByRole("tab", { name: "Saved code" })).not.toBeInTheDocument();
    expect(tab("Run tests")).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Preview: tab options" }));
    await user.click(screen.getByRole("menuitem", { name: "Move this tab to Code" }));
    expect(row("Code").slice(-1)).toEqual(["Browser*"]);
    expect(row("Preview")).toEqual(["Console*"]);
    // A pane with nothing open offers everything.
    await user.click(screen.getByRole("button", { name: "Preview: tab options" }));
    await user.click(screen.getByRole("menuitem", { name: "Close this tab" }));
    expect(screen.getByRole("button", { name: "Verdict" })).toBeInTheDocument();

    unmount();
    renderLearn();
    await screen.findByRole("tab", { name: "Browser" }, { timeout: 15_000 });
    expect(row("Code").slice(-1)).toEqual(["Browser*"]);
    await user.click(screen.getByRole("button", { name: "Code: tab options" }));
    await user.click(screen.getByRole("menuitem", { name: "Back to the usual layout" }));
    expect(row("Preview")).toEqual(["Browser*", "Run tests", "Console"]);
  }, 60_000);

  it("keeps versions by name, and what a reset or another version replaces", async () => {
    const user = userEvent.setup();
    localStorage.setItem("parikshaa.practice.demo.web.mess-plate-counter", JSON.stringify({ source: JSON.stringify({ files: SOLVED }), at: Date.now(), ahead: false }));
    await open();
    await user.click(tab("Saved code"));
    await user.type(await screen.findByRole("textbox", { name: "Name of this version" }), "Works{Enter}");
    expect(await screen.findByRole("button", { name: "Open Works in the editor" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Back to the starter files" }));
    const now = () => JSON.parse(JSON.parse(localStorage.getItem("parikshaa.practice.demo.web.mess-plate-counter")!).source).files as Record<string, string>;
    expect(now()["index.html"]).toContain("Add the button here");
    await user.click(screen.getByRole("button", { name: "Open Works in the editor" }));
    expect(now()).toEqual(SOLVED);
    // The starter was nothing to keep, and what the reset replaced was kept already.
    expect(screen.getAllByRole("button", { name: /in the editor$/ })).toHaveLength(1);
  }, 60_000);

  it("ticks a requirement Run passes, and remembers what is ticked by hand", async () => {
    const user = userEvent.setup();
    await open();
    await user.click(screen.getByRole("button", { name: "Open a new tab: Problem" }));
    await user.click(screen.getByRole("button", { name: "Checklist" }));
    expect(await screen.findByText("0 of 8 done")).toBeInTheDocument();
    await user.click(screen.getByRole("checkbox", { name: "The console shows no errors." }));
    await user.click(screen.getByRole("button", { name: "Run" }));
    expect(await screen.findByText("2 of 8 done")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: "The dishes stand in one row on a laptop" })).toBeChecked();
    expect(JSON.parse(localStorage.getItem("parikshaa.practice.demo.web.mess-plate-counter.checklist")!)).toEqual(["console"]);
  }, 60_000);

  it("shows the solution as files once the editorial is open, and puts them in the editor", async () => {
    const user = userEvent.setup();
    const block = (lang: string, path: string) => `\`\`\`${lang}\n${SOLVED[path]!.trimEnd()}\n\`\`\``;
    const editorial = `## The idea\n\nCount every press.\n\n## The whole solution\n\n${block("html", "index.html")}\n\n${block("css", "style.css")}\n\n${block("javascript", "app.js")}\n`;
    api.routes[`GET ${PATH}`] = () => ({ body: { ...WEB_PROBLEM, editorialLocked: false, editorial } });
    const { container } = await open();
    await user.click(tab("Solution"));
    const box = within(await screen.findByRole("region", { name: "Solution files" }, { timeout: 15_000 }));
    expect(box.getAllByRole("listitem").map((li) => li.textContent)).toEqual(["<>index.html, changed from the starter", "#base.css", "#style.css, changed from the starter", "JSapp.js, changed from the starter"]);
    await user.click(box.getByRole("button", { name: /app\.js/ }));
    expect(await box.findByRole("textbox", { name: "app.js, the solution's code" })).toHaveTextContent("addEventListener");
    await user.click(box.getByRole("button", { name: "Code and page" }));
    await waitFor(() => expect(container.querySelector(`iframe[title="Preview of the solution"]`)).toHaveAttribute("sandbox", "allow-scripts"));
    expect(await violations(container)).toEqual([]);
    await user.click(box.getByRole("button", { name: "Open in the editor" }));
    await waitFor(() => expect(localStorage.getItem("parikshaa.practice.demo.web.mess-plate-counter")).toContain("Add a plate</button>"));
  }, 60_000);

  it("lists the other stages of Web Problems where the stack is named", async () => {
    const user = userEvent.setup();
    const chapter = { title: "First components", stage: "React", lang: "en", id: "W5", track: "web-w5" };
    api.routes["GET /practice/demo/problems"] = () => ({ body: { problems: [{ slug: "web-a", title: "A", difficulty: "easy", tags: [], patterns: [], languages: ["web"], status: "solved", solvedBy: 1, acceptance: null, module: 0 }], course: { modules: [chapter, { ...chapter, stage: "Next.js", id: "W9" }] } } });
    await open();
    await user.click(screen.getByRole("button", { name: /^Written in/ }));
    expect(await screen.findByRole("link", { name: "React 1 of 1 solved" })).toHaveAttribute("href", expect.stringContaining("/web?stage=w5"));
    // A stage with no problem yet is no way out.
    expect(screen.queryByRole("link", { name: /Next\.js/ })).not.toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: /^Written in/ })).toHaveFocus();
  }, 60_000);
});
