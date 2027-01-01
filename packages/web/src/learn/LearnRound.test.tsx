import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Contest } from "../practice/client.ts";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";

/** A practice contest in Learn (LearnRound.tsx), which the older site had until 1 Jan 2027; and a mail's stop link. */

let api: FakeApi;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo${path}`);
const C = "GET /practice/demo/contests/weekly-12";
const wait = { timeout: 5000 };
const MIN = 60_000;
const from = (ms: number) => new Date(Date.now() + ms).toISOString();
const RUNNING: Contest = {
  slug: "weekly-12", title: "Weekly Round 12", description: "Three problems, **one hour**.", startsAt: from(-30 * MIN), endsAt: from(30 * MIN), state: "running",
  problems: [
    { label: "A", slug: "pair-sum", title: "Pair with target sum", difficulty: "easy", status: "solved" },
    { label: "B", slug: "lift", title: "Lift queue", difficulty: "hard", status: null },
  ],
  scoreboard: [
    { rank: 1, name: "Asha", title: null, username: null, solved: 2, penalty: 54, problems: [{ minutes: 10, wrong: 0 }, { minutes: 24, wrong: 1 }], you: false },
    { rank: 2, name: "Ravi", title: null, username: null, solved: 1, penalty: 12, problems: [{ minutes: 12, wrong: 0 }, { minutes: null, wrong: 2 }], you: true },
  ],
} as Contest;
const PAIR = { slug: "pair-sum", title: "Pair with target sum", difficulty: "easy", tags: [], editorial: null, editorialLocked: true, acceptance: null, solvedBy: 0, status: null, contest: { slug: "weekly-12", title: "Weekly Round 12", endsAt: RUNNING.endsAt }, question: { kind: "code", id: "q", maxScore: 1, stem: "Find the pair.", passage: null, images: [], translations: {}, inputFormat: "", outputFormat: "", constraints: "", samples: [], languages: ["cpp"], language: "cpp", starter: "int main() {}", limits: { seconds: 1, mb: 256 } } };

async function clean(container: Element) {
  const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes[0]?.html ?? ""}`)).toEqual([]);
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  api = fakeApi();
  api.routes[C] = () => ({ body: RUNNING });
  api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: PAIR });
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe("a practice contest's page", () => {
  it("has its clock, its problems at their addresses in it, and the scoreboard in words", async () => {
    at("/contests/weekly-12");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Weekly Round 12" }, wait)).toBeInTheDocument();
    expect(screen.getByRole("timer", { name: "Time left" })).toHaveTextContent(/^Ends in (30:00|29:\d\d)$/);
    expect(screen.getByRole("link", { name: /Pair with target sum/ })).toHaveAttribute("href", "/practice/demo/contests/weekly-12/pair-sum");
    const board = within(screen.getByRole("table"));
    expect(board.getByRole("row", { name: /Asha/ })).toHaveTextContent("First to solve it, at 24 minutes, after 1 wrong try");
    expect(board.getByRole("row", { name: /Ravi\s*\(you\)/ })).toHaveTextContent("Not solved, 2 wrong tries");
    await clean(container);
  });

  it("keeps the problems shut before it starts, and opens them at their own addresses once it is over", async () => {
    api.routes[C] = () => ({ body: { ...RUNNING, state: "upcoming", startsAt: from(90 * MIN), endsAt: from(150 * MIN), problems: [], scoreboard: [] } });
    at("/contests/weekly-12");
    const first = renderLearn();
    expect(await screen.findByText("The problems open when the contest starts.", undefined, wait)).toBeInTheDocument();
    expect(screen.queryByRole("table")).toBeNull();
    first.unmount();
    api.routes[C] = () => ({ body: { ...RUNNING, state: "ended", startsAt: from(-90 * MIN), endsAt: from(-30 * MIN) } });
    renderLearn();
    expect(await screen.findByRole("link", { name: /Lift queue/ }, wait)).toHaveAttribute("href", "/practice/demo/problems/lift");
  });

  it("says when there is no such contest", async () => {
    api.routes[C] = () => ({ status: 404, body: { error: "not_found" } });
    at("/contests/weekly-12");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "This contest is not here" }, wait)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See all contests" })).toHaveAttribute("href", "/practice/demo/contests");
  });
});

describe("a problem of it", () => {
  it("is read and sent in the contest, with its clock and the way back; an older address leads to it", async () => {
    api.routes["POST /practice/demo/problems/pair-sum/submit"] = () => ({ body: { status: "wrong_answer", passed: 0, total: 3, cases: [], submissionId: "s1", firstSolve: false, compileOutput: null, timeMs: 1, memoryKb: 1 } });
    at("/problems/pair-sum?contest=weekly-12");
    renderLearn();
    const bar = await screen.findByRole("region", { name: "Your contest" }, wait);
    expect(window.location.pathname).toBe("/practice/demo/contests/weekly-12/pair-sum");
    expect(bar).toHaveTextContent("Weekly Round 12");
    expect(within(bar).getByRole("link", { name: "All problems" })).toHaveAttribute("href", "/practice/demo/contests/weekly-12");
    const asked = api.calls.find((c) => c.method === "GET" && c.path === "/practice/demo/problems/pair-sum");
    expect(asked).toBeDefined();
    await userEvent.click(await screen.findByRole("button", { name: /^Submit/ }, wait));
    await waitFor(() => expect(api.calls.some((c) => c.method === "POST" && c.path === "/practice/demo/problems/pair-sum/submit")).toBe(true), wait);
    expect(api.calls.find((c) => c.method === "POST" && c.path.endsWith("/submit"))!.body).toMatchObject({ contest: "weekly-12" });
  });

  it("goes to the contest's page once it is over, and asks a visitor to sign in while it runs", async () => {
    localStorage.removeItem(SESSION);
    at("/contests/weekly-12/pair-sum");
    const first = renderLearn();
    expect(await screen.findByText("Sign in to take part", undefined, wait)).toBeInTheDocument();
    first.unmount();
    api.routes[C] = () => ({ body: { ...RUNNING, state: "ended", endsAt: from(-MIN) } });
    renderLearn();
    await waitFor(() => expect(window.location.pathname).toBe("/practice/demo/contests/weekly-12"), wait);
  });
});

describe("a mail's stop link", () => {
  it("stops the mails at once, signed out, and says which; a bad link says so", async () => {
    localStorage.removeItem(SESSION);
    api.routes["POST /practice/demo/reminders/off"] = () => ({ body: { off: true, what: "notices" } });
    at("/reminders?off=tok.1");
    const first = renderLearn(undefined, { launch: true });
    expect(await screen.findByRole("heading", { level: 1, name: "You will not get these mails any more" }, wait)).toBeInTheDocument();
    expect(api.calls.find((c) => c.path === "/practice/demo/reminders/off")!.body).toEqual({ token: "tok.1" });
    first.unmount();
    api.routes["POST /practice/demo/reminders/off"] = () => ({ status: 400, body: { error: "invalid" } });
    renderLearn(undefined, { launch: true });
    await act(async () => undefined);
    expect(await screen.findByRole("heading", { level: 1, name: "This link does not work" }, wait)).toBeInTheDocument();
  });
});
