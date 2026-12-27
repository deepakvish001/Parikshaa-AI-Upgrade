import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { firstMock } from "./LearnInterview.tsx";

/** Projects (`build`) and Mock interviews (`interview`), as the approved mock has them (docs/learn/mock-v7). */

let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" ")}`);
}
beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  api = fakeApi();
});
afterEach(() => vi.unstubAllGlobals());

describe("projects", () => {
  it("lists the six, and asks the API for nothing", async () => {
    at("/build");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
    const main = screen.getByRole("main");
    expect(within(main).getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(["Path finder", "Your own HashMap", "A judge on your laptop", "LRU cache service", "Mini SQL engine", "Contest notebook", "What should come next?"]);
    expect(within(main).getByRole("link", { name: /^Path finder BFS, Dijkstra and A\* drawn on one grid\. Graphs Medium 6 steps$/ })).toHaveAttribute("href", "/practice/demo/build/path");
    expect(api.calls.filter((c) => c.path.includes("project") || c.path.includes("build"))).toEqual([]);
    expect(await serious(container)).toEqual([]);
  });

  it("has the finished one to play with, and keeps the steps ticked on this device", async () => {
    at("/build/path");
    const first = renderLearn();
    await screen.findByRole("heading", { level: 1, name: "Path finder" });
    const main = screen.getByRole("main");
    await userEvent.click(within(main).getByRole("button", { name: "Find the way" }));
    expect(within(main).getByText(/^Shortest way: \d+ steps, \d+ squares opened$/)).toBeInTheDocument();
    // A wall flips, and what was found goes with it.
    const wall = within(main).getByRole("button", { name: "Wall at row 1, column 1" });
    await userEvent.click(wall);
    expect(wall).toHaveAttribute("aria-pressed", "true");
    expect(within(main).queryByText(/^Shortest way/)).not.toBeInTheDocument();
    expect(within(main).getByText("0 of 6 steps")).toBeInTheDocument();
    await userEvent.click(within(main).getByRole("checkbox", { name: /Draw a grid/ }));
    expect(within(main).getByText("1 of 6 steps")).toBeInTheDocument();
    first.unmount();
    renderLearn();
    expect(await screen.findByRole("checkbox", { name: /Draw a grid/ })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: /BFS from the start.*Next/ })).not.toBeChecked();
  });

  it("opens one at its own address: its demo, its steps, what to read first and the next one", async () => {
    at("/build/hash");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Your own HashMap" })).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe("Your own HashMap · Parikshaa Learn"));
    expect(within(screen.getByRole("navigation", { name: "You are here" })).getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/practice/demo/build");
    await userEvent.type(screen.getByRole("textbox", { name: "A word" }), "Jalebi{Enter}");
    expect(screen.getByText(/^7 words, \d+ collisions?\. "jalebi" goes to bucket \d$/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Double the buckets" }));
    expect(within(screen.getByRole("list", { name: "The buckets" })).getAllByRole("listitem")).toHaveLength(16);
    expect(screen.getByRole("link", { name: "Hashing patterns" })).toHaveAttribute("href", "/practice/demo/lessons/hashing-patterns");
    expect(await serious(container)).toEqual([]);
    await userEvent.click(screen.getByRole("link", { name: "A judge on your laptop" }));
    expect(await screen.findByRole("heading", { level: 1, name: "A judge on your laptop" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Two loops" }));
    expect(await screen.findByText("Time limit on test 5.", undefined, { timeout: 4_000 })).toBeInTheDocument();
  });
});

const row = (id: string, company: string, minutes: number, problems: number, over: object = {}) => ({ id, kind: "contest", title: `${company}-style mock`, textLanguage: "en", afterModule: company, minutes, problems, passPercent: 66, need: 2, sets: 1, attempts: 0, passed: false, best: null, last: null, ...over });
const outcome = { attemptId: "at-1", solved: 1, total: 3, passed: false, finishedAt: "2026-12-20T10:00:00Z" };
const mocks = () => {
  api.routes["GET /practice/demo/stage-tests"] = () => ({
    body: { stages: [], running: null, contests: [{ track: "company-mocks", stage: "mocks", title: "Mocks", stageTests: [row("m1", "Amazon", 90, 3, { last: outcome, best: outcome }), row("m2", "Amazon", 60, 2), row("m3", "D. E. Shaw", 45, 1)] }] },
  });
};

describe("mock interviews", () => {
  it.each([["has them off", { status: 404, body: { error: "off" } }], ["has none yet", { body: { stages: [], contests: [], running: null } }]] as const)("says they are on their way while the site %s", async (_, answer) => {
    api.routes["GET /practice/demo/stage-tests"] = () => answer;
    at("/interview");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Mock Interview" })).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 2, name: "Mock interviews open here soon" })).toBeInTheDocument();
  });

  it("has a card for each company, found by name, and one to begin with", async () => {
    mocks();
    at("/interview");
    const { container } = renderLearn(undefined, { features: ["stageTests"] });
    expect(await screen.findByText("3 timed rounds in the style of 2 companies,", { exact: false })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Good first mock D. E. Shaw-style mock: 45 minutes, 1 problem$/ })).toHaveAttribute("href", "/practice/demo/interview/d-e-shaw");
    await userEvent.type(screen.getByRole("searchbox", { name: "Search companies" }), "ama");
    expect(within(screen.getByRole("main")).getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(["Amazon"]);
    expect(await serious(container)).toEqual([]);
  });

  it("opens a company's rounds: start the new one, the result of the one taken", async () => {
    mocks();
    at("/interview/amazon");
    const { container } = renderLearn(undefined, { features: ["stageTests"] });
    expect(await screen.findByRole("heading", { level: 1, name: "Amazon-style rounds" })).toBeInTheDocument();
    const rounds = within(screen.getByRole("list", { name: "Amazon-style rounds" }));
    expect(rounds.getByRole("link", { name: "See result: Amazon-style mock" })).toHaveAttribute("href", "/practice/demo/stage-tests/attempts/at-1");
    expect(rounds.getByRole("link", { name: "Start: Amazon-style mock" })).toHaveAttribute("href", "/practice/demo/stage-tests/m2");
    expect(rounds.getByText("Best 1 of 3", { exact: false })).toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "Your last try" })).getByRole("progressbar", { name: "1 of 3" })).toBeInTheDocument();
    expect(await serious(container)).toEqual([]);
  });

  it("begins with the shortest not taken, and with none once all are", () => {
    const list = [{ company: "A", mocks: [row("a", "A", 60, 2), row("b", "A", 60, 1)] }] as never;
    expect(firstMock(list)?.mock.id).toBe("b");
    expect(firstMock([{ company: "A", mocks: [row("a", "A", 60, 2, { last: outcome })] }] as never)).toBeNull();
  });
});
