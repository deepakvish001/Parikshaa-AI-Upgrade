import { screen, waitFor, within } from "@testing-library/react";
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
  runChecks: async (checks: readonly WebCheck[], files: Readonly<Record<string, string>>, _entry: string, tell: (i: number, r: CheckResult) => void) => {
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
  api = fakeApi();
  api.routes[`GET ${PATH}`] = () => ({ body: WEB_PROBLEM });
  api.routes[`GET ${PATH}/submissions`] = () => ({ body: { submissions: [{ id: "s1", language: "web", answer: JSON.stringify({ files: SOLVED }), status: "passed", passed: 5, total: 5, timeMs: 200, memoryKb: null, createdAt: "2026-12-27T10:00:00Z", inContest: false }] } });
  api.routes[`GET ${PATH}/draft`] = () => ({ body: { source: null, updatedAt: null } });
  api.routes[`PUT ${PATH}/draft`] = () => ({ body: { updatedAt: new Date().toISOString() } });
});

const files = () => within(screen.getByRole("navigation", { name: "Files" }));
const open = async () => {
  const view = renderLearn();
  await screen.findByRole("navigation", { name: "Files" }, { timeout: 15_000 });
  await screen.findByRole("textbox", { name: "index.html, your code" }, { timeout: 15_000 });
  return view;
};

describe("Code Studio", () => {
  it("opens a web problem's files beside its statement and a sandboxed preview, with nothing axe objects to", async () => {
    const { container } = await open();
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
    await user.click(files().getByRole("button", { name: "New file" }));
    await user.type(files().getByRole("textbox", { name: "File name" }), "Not OK{Enter}");
    expect(files().getByRole("alert")).toHaveTextContent("Small letters");
    await user.clear(files().getByRole("textbox"));
    await user.type(files().getByRole("textbox"), "extra.css{Enter}");
    expect(screen.getByRole("tab", { name: "extra.css" })).toHaveAttribute("aria-selected", "true");
    await user.click(files().getByRole("button", { name: "Rename extra.css" }));
    await user.clear(files().getByRole("textbox"));
    await user.type(files().getByRole("textbox"), "more.css{Enter}");
    expect(screen.getByRole("tab", { name: "more.css" })).toHaveAttribute("aria-selected", "true");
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
});
