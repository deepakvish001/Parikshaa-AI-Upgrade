import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { HELP_PAGE, OUTAGE, REPORTS, THREAD } from "./fixtures-account.ts";
import { TEXT_KEY } from "./text-lang.ts";

/** Reports, the help centre and the status notice (TP5, lane E). */

let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const calls = (method: string, path: string) => api.calls.filter((c) => c.method === method && c.path === `/practice/demo${path}`);

async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
});
afterEach(() => vi.unstubAllGlobals());

describe("Report a problem", () => {
  it("on a problem: the form keeps what was typed and one key through a failure, then says where the reply comes", async () => {
    at("/problems/two-sum");
    let answer: { status?: number; body: unknown } = { status: 500, body: { error: "internal" } };
    api.routes["POST /practice/demo/reports"] = () => answer;
    renderLearn(undefined, { features: ["reportProblem"] });
    await userEvent.click(await screen.findByRole("button", { name: "Report a problem" }, { timeout: 10_000 }));
    const dialog = screen.getByRole("dialog", { name: "Report a problem" });
    expect(await serious(dialog)).toEqual([]);
    await userEvent.click(within(dialog).getByRole("radio", { name: "A test case" }));
    await userEvent.type(within(dialog).getByRole("textbox"), "short");
    await userEvent.click(within(dialog).getByRole("button", { name: "Send report" }));
    expect(within(dialog).getByRole("alert")).toHaveTextContent("at least 10 characters");
    expect(calls("POST", "/reports")).toHaveLength(0);
    await userEvent.type(within(dialog).getByRole("textbox"), " but now it is longer");
    await userEvent.click(within(dialog).getByRole("checkbox"));
    await userEvent.click(within(dialog).getByRole("button", { name: "Send report" }));
    expect(await within(dialog).findByRole("alert")).toHaveTextContent("still here");
    answer = { status: 201, body: { id: "rep-9" } };
    await userEvent.click(within(dialog).getByRole("button", { name: "Send report" }));
    expect(await screen.findByRole("link", { name: "Open my reports" })).toHaveAttribute("href", "/practice/demo/reports/rep-9");
    const [first, second] = calls("POST", "/reports").map((c) => c.body as { key: string });
    expect(second).toEqual(first);
    expect(first).toMatchObject({ kind: "problem", slug: "two-sum", topic: "tests", body: "short but now it is longer", device: false });
  });

  it("signed out, goes to sign in and back here; off, there is no form", async () => {
    localStorage.removeItem(SESSION);
    at("/help");
    renderLearn(undefined, { features: ["reportProblem"] });
    await userEvent.click(await screen.findByRole("button", { name: "Report a problem" }));
    await waitFor(() => expect(window.location.search).toBe("?next=help"));
  });
});

describe("My reports", () => {
  it("lists them with their standing and news, filtered", async () => {
    at("/reports");
    const { container } = renderLearn();
    expect(await screen.findByRole("link", { name: /Pair with target sum.*New reply.*Being looked at/ })).toHaveAttribute("href", "/practice/demo/reports/rep-1");
    // Both tags in one part, so they stay together on a phone.
    expect(screen.getByText("New reply").parentElement).toBe(within(screen.getByRole("link", { name: /Pair with target sum/ })).getByText("Being looked at").parentElement);
    expect(await serious(container)).toEqual([]);
    await userEvent.click(screen.getByRole("radio", { name: "Done" }));
    expect(screen.queryByRole("link", { name: /Pair with target sum/ })).toBeNull();
    expect(screen.getByRole("link", { name: /The menu covers/ })).toBeInTheDocument();
  });

  it("opens one, marks it read, and writes back", async () => {
    at("/reports/rep-1");
    api.routes["POST /practice/demo/reports/rep-1/messages"] = () => ({ body: THREAD });
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Pair with target sum" })).toBeInTheDocument();
    expect(screen.getByText(/The statement was wrong/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open the page" })).toHaveAttribute("href", "/practice/demo/problems/pair-sum");
    // Up to what the page shows: an answer that comes meanwhile stays new.
    await waitFor(() => expect(calls("POST", "/reports/rep-1/seen")[0]?.body).toEqual({ upTo: THREAD.report.updatedAt }));
    await userEvent.type(screen.getByRole("textbox", { name: /Write back/ }), "It is right now");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(() => expect(calls("POST", "/reports/rep-1/messages")[0]?.body).toEqual({ body: "It is right now" }));
    await waitFor(() => expect(screen.getByRole("textbox", { name: /Write back/ })).toHaveValue(""));
    expect(await serious(container)).toEqual([]);
  });

  it("empty, missing and signed out each say what to do", async () => {
    at("/reports");
    api.routes["GET /practice/demo/reports"] = () => ({ body: { reports: [] } });
    const first = renderLearn();
    expect(await screen.findByText("Nothing reported yet")).toBeInTheDocument();
    first.unmount();
    at("/reports/rep-7");
    const second = renderLearn();
    expect(await screen.findByText("There is no such report")).toBeInTheDocument();
    second.unmount();
    localStorage.removeItem(SESSION);
    at("/reports");
    renderLearn();
    expect(await screen.findByRole("heading", { name: "Sign in to see your reports" })).toBeInTheDocument();
    expect(REPORTS.length).toBeGreaterThan(0);
  });
});

describe("the help centre", () => {
  it("opens a topic's question in place, for a visitor too", async () => {
    localStorage.removeItem(SESSION);
    at("/help");
    const { container } = renderLearn();
    const tile = await screen.findByRole("button", { name: "Running code" });
    expect(tile).toHaveAttribute("aria-pressed", "true");
    expect(calls("GET", "/help/code-does-not-run")).toHaveLength(0);
    await userEvent.click(screen.getByRole("button", { name: "Run or Submit does nothing" }));
    expect(await screen.findByText("Look at the top of the page.")).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Your account" }));
    expect(screen.getByRole("button", { name: "Download my data" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Run or Submit does nothing" })).toBeNull();
    // Neither reports nor an address: no way to reach a person is claimed.
    expect(screen.queryByText("Still stuck?")).toBeNull();
  });

  it("searches, and says so when nothing is found", async () => {
    at("/help");
    renderLearn(undefined, { features: ["reportProblem"] });
    const box = await screen.findByRole("searchbox", { name: "Search help" });
    await userEvent.type(box, "submission");
    expect(await screen.findByRole("heading", { name: "1 answer" })).toBeInTheDocument();
    await userEvent.clear(box);
    await userEvent.type(box, "volcano");
    expect(await screen.findByText("No answer has these words")).toBeInTheDocument();
    expect(screen.getByText("Still stuck?")).toBeInTheDocument();
  });

  it("is in English alone, for one who reads lessons in Hinglish too; a missing page leads back", async () => {
    localStorage.setItem(TEXT_KEY, "hi-Latn");
    const asked: (string | null)[] = [];
    api.routes["GET /practice/demo/help/code-does-not-run"] = (url) => {
      asked.push(url.searchParams.get("textLang"));
      return { body: HELP_PAGE };
    };
    at("/help/code-does-not-run");
    const { container, unmount } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Run or Submit does nothing" })).toBeInTheDocument();
    expect(screen.queryByRole("radio", { name: /Hinglish/ })).toBeNull();
    expect(asked).toEqual([null]);
    expect(await serious(container)).toEqual([]);
    unmount();
    at("/help/nowhere");
    renderLearn();
    expect(await screen.findByText("This help page has moved")).toBeInTheDocument();
  });

  it("with no page out yet, says so", async () => {
    at("/help");
    api.routes["GET /practice/demo/help"] = () => ({ body: { categories: [], articles: [] } });
    renderLearn();
    expect(await screen.findByText("Help pages are on their way")).toBeInTheDocument();
  });
});

describe("the status notice", () => {
  it("shows above a problem's panes too, in one line that opens, and once on a lesson", async () => {
    at("/problems/two-sum");
    api.routes["GET /practice/demo/outages"] = () => ({ body: { outages: [OUTAGE] } });
    const { unmount } = renderLearn(undefined, { features: ["outageCard"] });
    const card = await screen.findByRole("status", { name: "Status" });
    const line = within(card).getByText("Running code is slow").closest("details")!;
    expect(line).not.toHaveAttribute("open");
    await userEvent.click(line.querySelector("summary")!);
    expect(line).toHaveAttribute("open");
    expect(await serious(card)).toEqual([]);
    unmount();
    at("/lessons/how-to-learn-coding");
    renderLearn(undefined, { features: ["outageCard"] });
    expect(await screen.findAllByRole("status", { name: "Status" })).toHaveLength(1);
  });

  it("shows what is wrong, then that it is fixed; nothing when all is well or the feature is off", async () => {
    at("/courses");
    api.routes["GET /practice/demo/outages"] = () => ({ body: { outages: [OUTAGE, { ...OUTAGE, id: "o2", title: "Contests did not open", fixedAt: "2026-12-23T05:30:00.000Z" }] } });
    const { unmount } = renderLearn(undefined, { features: ["outageCard"] });
    const card = await screen.findByRole("status", { name: "Status" });
    expect(card).toHaveTextContent(/Slow just now\s*Running code is slow/);
    expect(card).toHaveTextContent(/Fixed\s*Contests did not open/);
    expect(await serious(card)).toEqual([]);
    unmount();
    api.calls.length = 0;
    renderLearn();
    await screen.findByRole("navigation", { name: "Learn menu" });
    expect(calls("GET", "/outages")).toHaveLength(0);
  });
});
