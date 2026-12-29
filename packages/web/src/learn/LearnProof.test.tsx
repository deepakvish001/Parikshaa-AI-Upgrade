import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { ShownCodeQuestion } from "@parikshaa/core/code-questions";
import type { ProofCheckView } from "@parikshaa/core/proof";
import { fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { openCheck, PROOF_CODE, PROOF_PAGE, proofCheck, QUESTIONS } from "./fixtures-proof.ts";

/** The Pramaan Score and the questions on accepted code, on a fake API; the whole walk on the real one and the judge is e2e learn-proof.spec.ts. */

const P = "/practice/demo/proof";
let api: FakeApi;
let now: ProofCheckView<ShownCodeQuestion>;
const at = (path: string) => window.history.replaceState(null, "", `/practice/demo/${path}`);
const sent = (path: string, method = "POST") => api.calls.filter((c) => c.method === method && c.path === path).map((c) => c.body);
const draw = () => renderLearn(SITE, { features: ["verified"] });
async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.html).join(" ")}`);
}
// The page is a chunk of its own: read once here, so that no test waits for it on a busy machine.
beforeAll(() => import("./LearnProof.tsx"));
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  api = fakeApi();
  now = proofCheck();
  api.routes[`GET ${P}/checks/c-1`] = () => ({ body: now });
});
afterEach(() => vi.unstubAllGlobals());

describe("the score's page", () => {
  it("shows the score, how it is made, what is due, and every change with where it came from", async () => {
    at("pramaan");
    const { container } = draw();
    expect(await screen.findByRole("heading", { level: 1, name: "Pramaan Score" })).toBeInTheDocument();
    const score = await screen.findByRole("region", { name: "Your score" });
    expect(within(score).getByText("304")).toBeInTheDocument();
    expect(within(score).getByText("4 of 300")).toBeInTheDocument();
    expect(within(score).getByRole("img", { name: /^From 300 to 304/ })).toBeInTheDocument();
    expect(screen.getByText(/Practice takes it to 600 at most/)).toBeInTheDocument();
    const history = within(screen.getByRole("region", { name: "History" }));
    const [last, first] = history.getAllByRole("listitem");
    expect(last).toHaveTextContent("down 1Three SumRe-check not passed: the solve is Solved again");
    expect(last).toHaveTextContent("305 → 304");
    expect(first).toHaveTextContent("up 5Two SumVerified");
    expect(within(first!).queryByRole("button", { name: "Appeal" })).toBeNull();
    expect(screen.getByRole("button", { name: "Answer the re-check of Two Sum" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Answer the re-check of Best Week" })).toBeNull();
    expect(await serious(container)).toEqual([]);
  });

  it("begins at 300 with one thing to do, and sends a visitor to sign in", async () => {
    api.routes[`GET ${P}`] = () => ({ body: { ...PROOF_PAGE, proof: null, topics: [], history: [], rechecks: [], next: [] } });
    at("pramaan");
    const { unmount } = draw();
    expect(await screen.findByText(/Everyone starts at 300\. Make a solve Verified/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open Problems" })).toHaveAttribute("href", "/practice/demo/practice");
    unmount();
    localStorage.clear();
    draw();
    expect(await screen.findByRole("heading", { level: 1, name: "Pramaan Score" })).toBeInTheDocument();
    expect(screen.queryByText("Your score")).toBeNull();
  });

  it("takes an appeal with enough words, and says a person answers it", async () => {
    let page = PROOF_PAGE;
    api.routes[`GET ${P}`] = () => ({ body: page });
    api.routes[`POST ${P}/history/2/appeal`] = () => {
      page = { ...page, history: page.history.map((r) => (r.seq === 2 ? { ...r, appealable: false, appeal: { body: "x", filedAt: "2026-12-19T10:00:00Z", outcome: null, reason: null } } : r)) };
      return { status: 204, body: null };
    };
    at("pramaan");
    draw();
    await userEvent.click(await screen.findByRole("button", { name: "Appeal" }));
    const box = screen.getByLabelText(/What happened/);
    await userEvent.type(box, "Too short");
    await userEvent.click(screen.getByRole("button", { name: "Send the appeal" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Write at least 20 characters");
    await userEvent.type(box, ", and now it is long enough.");
    await userEvent.click(screen.getByRole("button", { name: "Send the appeal" }));
    expect(await screen.findByText(/You appealed this\. A person will read it/)).toBeInTheDocument();
    expect(sent(`${P}/history/2/appeal`)).toEqual([{ body: "Too short, and now it is long enough." }]);
  });

  it("shows companies nothing until the learner says yes", async () => {
    api.routes[`PUT ${P}/companies`] = () => ({ status: 204, body: null });
    at("pramaan");
    draw();
    const yes = await screen.findByRole("switch", { name: "Companies may see my score" });
    expect(yes).not.toBeChecked();
    await userEvent.click(yes);
    await waitFor(() => expect(sent(`${P}/companies`, "PUT")).toEqual([{ show: true }]));
  });
});

describe("a set of questions", () => {
  it("waits while the judge makes them, then starts only when the learner says so", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      api.routes[`POST ${P}/checks/c-1/open`] = () => ({ body: (now = openCheck()) });
      at("pramaan/check/c-1");
      const { container } = draw();
      expect(await screen.findByText("Your questions are being made.")).toBeInTheDocument();
      expect(await serious(container)).toEqual([]);
      now = proofCheck({ state: "ready", count: 3, minutes: 9 });
      await act(() => vi.advanceTimersByTimeAsync(3_000));
      expect(await screen.findByText("3 questions on the code you had accepted, 9 minutes in all.")).toBeInTheDocument();
      expect(sent(`${P}/checks/c-1/open`)).toEqual([]);
      await userEvent.setup({ advanceTimers: vi.advanceTimersByTime }).click(screen.getByRole("button", { name: "Show the questions" }));
      expect(await screen.findByRole("timer", { name: "Time left" })).toHaveTextContent(/^(9:00|8:5\d)$/);
      expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
    } finally {
      vi.useRealTimers();
    }
  });

  it("asks each kind beside the code, keeps what was written over a reload, and sends it once", async () => {
    now = openCheck();
    const done = proofCheck({
      state: "passed", count: 3, minutes: 9, questions: QUESTIONS, code: { language: "python", source: PROOF_CODE },
      result: { right: 2, need: 2, late: false, change: { change: 5, after: 309 }, retryAt: null, answers: [{ right: true, given: ["28"], answer: ["28"] }, { right: true, given: ["0"], answer: ["0"] }, { right: false, given: ["7"], answer: ["6"] }] },
    });
    api.routes[`POST ${P}/checks/c-1/answers`] = () => ({ body: (now = done) });
    at("pramaan/check/c-1");
    const first = draw();
    const user = userEvent.setup();
    await user.type(await screen.findByLabelText("The output"), "28");
    first.unmount();
    const { container } = draw();
    expect(await screen.findByLabelText("The output")).toHaveValue("28");
    expect(screen.getByText("2 questions not answered yet.")).toBeInTheDocument();
    const change = within(screen.getByRole("group", { name: /One line of your code is changed/ }));
    expect(change.getByText("total = 1")).toBeInTheDocument();
    await user.click(change.getByRole("radio", { name: "3" }));
    await user.type(screen.getByLabelText("Its value"), "7");
    expect(await serious(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Send my answers" }));
    expect(await screen.findByRole("heading", { level: 1, name: "This solve is Verified" })).toBeInTheDocument();
    expect(sent(`${P}/checks/c-1/answers`)).toEqual([{ answers: [["28"], ["0"], ["7"]] }]);
    expect(screen.getByText("Your score is 309 (+5)")).toBeInTheDocument();
    expect(screen.getByText("2 of 3 right")).toBeInTheDocument();
    // The one that was wrong: what was said, and what the code gives.
    const third = within(screen.getByRole("group", { name: /The loop that starts on line 3/ }));
    expect(third.getByText("Not right")).toBeInTheDocument();
    expect(third.getAllByText(/^[67]$/).map((x) => x.textContent)).toEqual(["6", "7", "6"]);
    expect(await serious(container)).toEqual([]);
  });

  it("sends what is written when the time is up, by itself and once", async () => {
    now = openCheck(1);
    api.routes[`POST ${P}/checks/c-1/answers`] = () => ({ body: (now = proofCheck({ state: "failed", count: 3, minutes: 9, questions: QUESTIONS, code: { language: "python", source: PROOF_CODE }, result: { right: 0, need: 2, late: false, change: null, retryAt: "2026-12-29T10:00:00Z", answers: QUESTIONS.map(() => ({ right: false, given: [""], answer: ["1"] })) } })) });
    at("pramaan/check/c-1");
    draw();
    expect(await screen.findByRole("heading", { level: 1, name: "Not this time" }, { timeout: 4_000 })).toBeInTheDocument();
    expect(sent(`${P}/checks/c-1/answers`)).toEqual([{ answers: [[""], [""], [""]] }]);
    expect(screen.getByText(/The solve stays Solved, as it was\./)).toBeInTheDocument();
  });

  it("holds nothing against code no question was found for", async () => {
    now = proofCheck({ state: "none" });
    at("pramaan/check/c-1");
    draw();
    expect(await screen.findByText(/Nothing is held against you, and the solve stays Solved/)).toBeInTheDocument();
  });
});
