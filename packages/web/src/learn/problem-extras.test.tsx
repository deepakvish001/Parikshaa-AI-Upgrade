import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core/browser";
import type { Problem } from "../practice/client.ts";
import { DSA, fakeApi, renderLearn, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { PREDICT_ANSWER, PROBLEM_EXTRAS } from "./fixtures-tp1.ts";
import { LW } from "./LearnWorkspace.tsx";
import { PREDICT } from "./predict.tsx";
import { sharedKey } from "./solutions.tsx";
import { clock, PX } from "./problem-extras.tsx";
import { RX } from "./reactions.tsx";
import { VE } from "./video-embed.tsx";

/**
 * A problem's extras in the workspace (TP1 L4b: #44, #45, #47, #48) against the fake API's problem with every extra
 * (fixtures-tp1.ts): the chip row, predict the output checked by the API, every authored hint free, the closing
 * sections (each only when it has something), likes, "Report a mistake" only with the site's address, previous and
 * next in the course it was opened in, and the stopwatch on this device; a contest hides them, signed out reads them.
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
const media = (matching: readonly string[] = []) =>
  vi.fn((query: string) => ({ matches: matching.includes(query), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = media();
  localStorage.setItem(SESSION, "pl_good");
  at("/problems/two-sum");
  api = fakeApi();
  api.routes["GET /practice/demo/problems/two-sum/submissions"] = () => ({ body: { submissions: [] } });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

const workspace = async () => {
  renderLearn();
  await screen.findByRole("heading", { level: 1, name: PROBLEM_EXTRAS.title });
  return screen.getByRole("tabpanel", { name: LW.tabStatement[0] });
};
const withProblem = (extra: Partial<Problem>) => {
  api.routes["GET /practice/demo/problems/two-sum"] = () => ({ body: { ...PROBLEM_EXTRAS, ...extra } });
};

describe("the chip row", () => {
  it("shows the level, the problem of the day, Hints (n) that opens the first hint, and the companies on demand; passes axe", async () => {
    const statement = await workspace();
    const chips = await within(statement).findByRole("list", { name: PX.chips });
    expect(within(chips).getByText("Content level 1 of 4")).toBeInTheDocument();
    expect(within(chips).getByText(PX.potd)).toBeInTheDocument();
    const hints = within(chips).getByRole("button", { name: "Hints (2)" });
    const first = within(statement).getByText("Hint 1").closest("details")!;
    expect(first.open).toBe(false);
    await userEvent.click(hints);
    expect(first.open).toBe(true);
    expect(within(statement).getByRole("heading", { name: PX.hints })).toHaveFocus();

    const companies = within(chips).getByRole("button", { name: /Companies/ });
    expect(companies).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Acme")).not.toBeVisible();
    await userEvent.click(companies);
    expect(companies).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Acme")).toBeVisible();
    expect(await violations(document.body)).toEqual([]);
  });

  it("calls the difficulty what Learn settings call it", async () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: { ...DEFAULT_LEARN_CONFIG, levelNames: { easy: "Warm-up", medium: "Steady", hard: "Stretch" } } });
    const statement = await workspace();
    expect(await within(statement).findByText("Warm-up")).toBeInTheDocument();
    expect(within(statement).queryByText(LW.easy[0])).toBeNull();
  });

  it("shows nothing for a problem from a server before TP1 (no extras at all)", async () => {
    const { level: _l, companies: _c, hints: _h, hintCount: _n, predict: _p, doubts: _d, facts: _f, followUps: _u, approaches: _a, video: _v, similar: _s, reactions: _r, isPotd: _i, ...old } = PROBLEM_EXTRAS;
    api.routes["GET /practice/demo/problems/two-sum"] = () => ({ body: old });
    api.routes["GET /practice/demo/problems/two-sum/tutor"] = () => ({ body: { entries: [], nextHint: null, failures: 0, costs: { hint1: 0, hint: 5, review: 10, doubt: 5 } } });
    const statement = await workspace();
    // The tutor's ladder, as before.
    expect(await within(statement).findByText(LW.hintsDone[0])).toBeInTheDocument();
    expect(within(statement).queryByRole("list", { name: PX.chips })).toBeNull();
    expect(within(statement).queryByRole("region", { name: PREDICT.title })).toBeNull();
    expect(within(statement).queryByText(PX.doubts)).toBeNull();
    expect(within(statement).queryByRole("button", { name: /^Like/ })).toBeNull();
  });
});

describe("predict the output", () => {
  it("checks a choice with the API, then says the answer and why; the choices lock", async () => {
    const statement = await workspace();
    const block = await within(statement).findByRole("region", { name: PREDICT.title });
    expect(within(block).getByText(PROBLEM_EXTRAS.predict!.input)).toBeInTheDocument();
    const check = within(block).getByRole("button", { name: PREDICT.check });
    expect(check).toBeDisabled();
    await userEvent.click(within(block).getByRole("radio", { name: "[1, 0]" }));
    await userEvent.click(check);
    expect(await within(block).findByText("Not quite. The answer is A.")).toBeInTheDocument();
    expect(within(block).getByText(PREDICT_ANSWER.why)).toBeInTheDocument();
    expect(api.calls.find((c) => c.method === "POST" && c.path.endsWith("/predict"))?.body).toEqual({ choice: 1 });
    expect(within(block).getByRole("radio", { name: "[0, 1]" })).toBeDisabled();
    expect(await violations(block)).toEqual([]);
  });

  it("works signed out too (it records nothing), and is not there during a contest", async () => {
    localStorage.removeItem(SESSION);
    const statement = await workspace();
    expect(await within(statement).findByRole("region", { name: PREDICT.title })).toBeInTheDocument();
  });

  it("is not there during a contest, nor are hints, the closing sections or the chips", async () => {
    withProblem({ contest: { slug: "weekly", title: "Weekly", endsAt: "2030-01-01T00:00:00Z" } });
    api.routes["GET /practice/demo/problems/two-sum/tutor"] = () => ({ status: 403, body: { error: "tutor_closed" } });
    const statement = await workspace();
    await waitFor(() => expect(statement.querySelector(".lw-foot")).not.toBeNull());
    expect(within(statement).queryByRole("region", { name: PREDICT.title })).toBeNull();
    expect(within(statement).queryByRole("button", { name: /Hints \(/ })).toBeNull();
    expect(within(statement).queryByText(PX.doubts)).toBeNull();
    expect(within(statement).queryByText("Hint 1")).toBeNull();
  });

  it("says when the check failed, and nothing is lost", async () => {
    api.routes["POST /practice/demo/problems/two-sum/predict"] = () => ({ status: 500, body: { error: "internal" } });
    const statement = await workspace();
    const block = await within(statement).findByRole("region", { name: PREDICT.title });
    await userEvent.click(within(block).getByRole("radio", { name: "[0, 1]" }));
    await userEvent.click(within(block).getByRole("button", { name: PREDICT.check }));
    expect(await within(block).findByText("internal · 500", { exact: false })).toBeInTheDocument();
    expect(within(block).getByRole("radio", { name: "[0, 1]" })).toBeChecked();
  });
});

describe("hints and the statement's closing sections", () => {
  it("every authored hint is free, each folded; no tutor call", async () => {
    const statement = await workspace();
    const hints = await within(statement).findByRole("region", { name: PX.hints });
    await userEvent.click(within(hints).getByText("Hint 2"));
    expect(within(hints).getByText("One pass is enough.")).toBeVisible();
    expect(api.calls.some((c) => c.path.includes("/tutor"))).toBe(false);
  });

  it("folds doubts, follow-ups, good to know and similar problems; an answer the editorial keeps says so", async () => {
    withProblem({ followUps: [{ q: "What if the array is sorted?", a: null }, { q: "And with duplicates?", a: "Keep the first index." }] });
    const statement = await workspace();
    const doubts = (await within(statement).findByText(PX.doubts)).closest("details")!;
    await userEvent.click(within(doubts).getByText(PX.doubts));
    expect(within(doubts).getByText("Can the same element be used twice?")).toBeVisible();
    const follow = within(statement).getByText(PX.followUps).closest("details")!;
    await userEvent.click(within(follow).getByText(PX.followUps));
    expect(within(follow).getByText(PX.followLater)).toBeVisible();
    expect(within(follow).getByText("Keep the first index.")).toBeVisible();
    const similar = within(statement).getByText(PX.similar).closest("details")!;
    await userEvent.click(within(similar).getByText(PX.similar));
    expect(within(similar).getByRole("link", { name: "Three sum" })).toHaveAttribute("href", `/practice/${SITE}/problems/three-sum`);
    expect(within(similar).getByText("Medium")).toBeInTheDocument();
    expect(await violations(statement)).toEqual([]);
  });

  it("leaves out a section with nothing in it", async () => {
    withProblem({ doubts: [], facts: [], similar: [] });
    const statement = await workspace();
    expect(await within(statement).findByText(PX.followUps)).toBeInTheDocument();
    expect(within(statement).queryByText(PX.doubts)).toBeNull();
    expect(within(statement).queryByText(PX.facts)).toBeNull();
    expect(within(statement).queryByText(PX.similar)).toBeNull();
  });

  it("reads them in Hinglish with the statement, marked as content", async () => {
    const statement = await workspace();
    await userEvent.click(screen.getByRole("radio", { name: "Hinglish (HG)" }));
    const hint = await within(statement).findByText("Value se index ka map socho.");
    expect(hint.closest("[data-content]")).toHaveAttribute("lang", "en-IN");
  });
});

describe("the statement's foot and the focus bar's middle", () => {
  it("likes and takes the like back; the count shows from the API", async () => {
    const statement = await workspace();
    const like = await within(statement).findByRole("button", { name: /^Like/ });
    expect(like).toHaveAttribute("aria-pressed", "true");
    expect(like).toHaveTextContent("120");
    api.routes["PUT /practice/demo/problems/two-sum/reaction"] = () => ({ body: { up: 119, mine: 0 } });
    await userEvent.click(like);
    await waitFor(() => expect(within(statement).getByRole("button", { name: /^Like/ })).toHaveAttribute("aria-pressed", "false"));
    expect(api.calls.find((c) => c.method === "PUT" && c.path.endsWith("/reaction"))?.body).toEqual({ value: 0 });
    api.routes["PUT /practice/demo/problems/two-sum/reaction"] = () => ({ body: { up: 119, mine: -1 } });
    await userEvent.click(within(statement).getByRole("button", { name: RX.dislike[0] }));
    await waitFor(() => expect(within(statement).getByRole("button", { name: RX.dislike[0] })).toHaveAttribute("aria-pressed", "true"));
  });

  it("below the site's floor no count shows", async () => {
    withProblem({ reactions: { up: null, mine: 0 } });
    const statement = await workspace();
    expect(await within(statement).findByRole("button", { name: RX.like[0] })).not.toHaveTextContent(/\d/);
  });

  it("signed out: the count on the like, and a press asks to sign in (nothing is sent)", async () => {
    localStorage.removeItem(SESSION);
    const statement = await workspace();
    const like = await within(statement).findByRole("button", { name: /^Like, 120 likes$/ });
    await userEvent.click(like);
    expect(api.calls.find((c) => c.method === "PUT" && c.path.endsWith("/reaction"))).toBeUndefined();
  });

  it("says when a like could not be saved", async () => {
    api.routes["PUT /practice/demo/problems/two-sum/reaction"] = () => ({ status: 500, body: { error: "internal" } });
    const statement = await workspace();
    await userEvent.click(await within(statement).findByRole("button", { name: /^Like/ }));
    expect(await screen.findByText(RX.failed[0])).toBeInTheDocument();
  });

  it("\"Report a mistake\" only when the site gives an address, as an email about this problem", async () => {
    const first = await workspace();
    await within(first).findByRole("button", { name: /^Like/ });
    expect(within(first).queryByRole("link", { name: PX.report })).toBeNull();
    document.body.innerHTML = "";
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: { ...DEFAULT_LEARN_CONFIG, supportEmail: "help@example.com" } });
    const statement = await workspace();
    const report = await within(statement).findByRole("link", { name: PX.report });
    expect(report.getAttribute("href")).toBe(`mailto:help@example.com?subject=${encodeURIComponent("A mistake in the problem two-sum")}`);
  });

  it("opened in a track: previous and next in its order, and where it sits; opened on its own, none", async () => {
    api.routes["GET /practice/demo/problems/pair-sum"] = () => ({ body: { ...PROBLEM_EXTRAS, slug: "pair-sum", title: "Pair with target sum" } });
    api.routes["GET /practice/demo/tracks/dsa"] = () => ({ body: DSA });
    at("/problems/pair-sum?track=dsa");
    renderLearn();
    await screen.findByRole("heading", { level: 1, name: "Pair with target sum" });
    const place = await screen.findByRole("group", { name: PX.order });
    expect(within(place).getByText("4 of 5")).toBeInTheDocument();
    expect(within(place).getByRole("link", { name: PX.next })).toHaveAttribute("href", `/practice/${SITE}/problems/bellman`);
    const foot = await screen.findByRole("navigation", { name: PX.prevNext });
    expect(within(foot).getByRole("link", { name: PX.prevLesson })).toHaveAttribute("href", `/practice/${SITE}/lessons/binary-search?track=dsa`);
    expect(within(foot).getByRole("link", { name: PX.next })).toBeInTheDocument();
    expect(await violations(document.body)).toEqual([]);
    document.body.innerHTML = "";

    at("/problems/two-sum");
    const statement = await workspace();
    await within(statement).findByRole("button", { name: /^Like/ });
    expect(screen.queryByRole("navigation", { name: PX.prevNext })).toBeNull();
    expect(screen.queryByRole("group", { name: PX.order })).toBeNull();
    expect(api.calls.filter((c) => c.path.startsWith("/practice/demo/tracks/"))).toHaveLength(1);
  });
});

describe("the stopwatch", () => {
  const KEY = `parikshaa.learn.${SITE}.timer.two-sum`;

  it("counts on this device, pauses, starts again and resets", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true, toFake: ["Date", "setInterval", "clearInterval"] });
    localStorage.setItem(KEY, JSON.stringify({ elapsed: 65_000, running: true }));
    await workspace();
    const timer = await screen.findByRole("timer", { name: PX.timer });
    expect(timer.textContent).toMatch(/^1:0[5-6]$/);
    act(() => {
      vi.advanceTimersByTime(10_000);
    });
    expect(timer.textContent).toMatch(/^1:1[5-6]$/);
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    await user.click(screen.getByRole("button", { name: PX.pause }));
    expect((JSON.parse(localStorage.getItem(KEY)!) as { running: boolean }).running).toBe(false);
    const paused = timer.textContent;
    act(() => {
      vi.advanceTimersByTime(30_000);
    });
    expect(timer.textContent).toBe(paused);
    await user.click(screen.getByRole("button", { name: PX.resume }));
    await user.click(screen.getByRole("button", { name: PX.reset }));
    expect(timer.textContent).toBe("0:00");
    expect(JSON.parse(localStorage.getItem(KEY)!)).toEqual({ elapsed: 0, running: true });
  });

  it("with reduced motion shows whole minutes", async () => {
    window.matchMedia = media(["(prefers-reduced-motion: reduce)"]);
    localStorage.setItem(KEY, JSON.stringify({ elapsed: 125_000, running: false }));
    await workspace();
    expect((await screen.findByRole("timer", { name: PX.timer })).textContent).toBe("2 min");
  });

  it("on a phone: no stopwatch in the bar; the Problem tab has the chips, predict, the closing sections and the foot; passes axe", async () => {
    window.matchMedia = media(["(max-width: 860px)"]);
    renderLearn();
    await screen.findByRole("heading", { level: 1, name: PROBLEM_EXTRAS.title });
    await userEvent.click(screen.getByRole("tab", { name: "Problem" }));
    const statement = document.querySelector<HTMLElement>(".lw-stmt")!;
    expect(await within(statement).findByRole("list", { name: PX.chips })).toBeInTheDocument();
    expect(within(statement).getByRole("region", { name: PREDICT.title })).toBeInTheDocument();
    expect(within(statement).getByText(PX.doubts)).toBeInTheDocument();
    expect(await within(statement).findByRole("button", { name: /^Like/ })).toBeInTheDocument();
    expect(screen.queryByRole("timer")).toBeNull();
    expect(await violations(document.body)).toEqual([]);
  });

  it("writes the time as m:ss, and h:mm:ss past an hour", () => {
    expect(clock(0)).toBe("0:00");
    expect(clock(65_000)).toBe("1:05");
    expect(clock(3_725_000)).toBe("1:02:05");
  });
});

describe("the Solutions tab (other learners' accepted code)", () => {
  const on = () => {
    api.routes["GET /practice/demo/learn-config"] = () => ({ body: { ...DEFAULT_LEARN_CONFIG, peerSolutions: "on" } });
  };
  const solutionCalls = () => api.calls.filter((c) => c.path.endsWith("/solutions"));

  it("is not there while the site has it off (the default), and asks for nothing", async () => {
    await workspace();
    await screen.findByRole("tab", { name: LW.tabEditorial[0] });
    expect(screen.queryByRole("tab", { name: LW.tabSolutions[0] })).toBeNull();
    expect(solutionCalls()).toHaveLength(0);
  });

  it("on: lists them newest first, opens one's code, and keeps arrow keys across the tabs; passes axe", async () => {
    on();
    await workspace();
    const tab = await screen.findByRole("tab", { name: LW.tabSolutions[0] });
    screen.getByRole("tab", { name: LW.tabEditorial[0] }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(tab).toHaveFocus();
    expect(tab).toHaveAttribute("aria-selected", "true");
    const panel = screen.getByRole("tabpanel", { name: LW.tabSolutions[0] });
    const first = await within(panel).findByRole("button", { name: /^neha_codes/ });
    expect(first).toHaveAttribute("aria-expanded", "false");
    expect(within(panel).getByText("Ravi")).toBeInTheDocument();
    expect(within(panel).getByText(/64 likes/)).toBeInTheDocument();
    await userEvent.click(first);
    expect(within(panel).getByText("int main() { /* map */ }")).toHaveAttribute("data-content");
    expect(await violations(panel)).toEqual([]);
  });

  it("is not there on a choice problem (only code is shared), even with the site's switch on", async () => {
    on();
    withProblem({ question: { id: "q", stem: "Pick one", maxScore: 1, translations: {}, images: [], passage: null, kind: "mcq", options: ["a", "b"], multiple: false, negativeMarks: 0 } as unknown as Problem["question"] });
    await workspace();
    await screen.findByRole("tab", { name: LW.tabEditorial[0] });
    expect(screen.queryByRole("tab", { name: LW.tabSolutions[0] })).toBeNull();
    expect(solutionCalls()).toHaveLength(0);
  });

  it("stays locked until the editorial opens, and asks the API for nothing then", async () => {
    on();
    withProblem({ editorial: null, editorialLocked: true });
    await workspace();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    expect(screen.getByText(/open with the editorial/)).toBeInTheDocument();
    expect(solutionCalls()).toHaveLength(0);
  });

  it("says so when the API has them off, and when there are none yet", async () => {
    on();
    api.routes["GET /practice/demo/problems/two-sum/solutions"] = () => ({ status: 403, body: { error: "off" } });
    const first = await workspace();
    expect(first).toBeInTheDocument();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    expect(await screen.findByText("Learners' solutions are not open on this site.")).toBeInTheDocument();
    document.body.innerHTML = "";
    api.routes["GET /practice/demo/problems/two-sum/solutions"] = () => ({ body: { solutions: [], next: null } });
    await workspace();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    expect(await screen.findByText(/No one has shared a solution yet/)).toBeInTheDocument();
  });

  it("pages back with \"Show older solutions\"", async () => {
    on();
    api.routes["GET /practice/demo/problems/two-sum/solutions"] = (url) =>
      url.searchParams.get("before") === null
        ? { body: { solutions: [{ id: "s3", author: "Mira", language: "python", source: "print(1)\n", createdAt: "2026-10-27T10:00:00Z", up: null }], next: "2026-10-27T10:00:00Z" } }
        : { body: { solutions: [{ id: "s1", author: "Old Timer", language: "cpp", source: "int main(){}\n", createdAt: "2026-10-01T10:00:00Z", up: null }], next: null } };
    await workspace();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    await userEvent.click(await screen.findByRole("button", { name: "Show older solutions" }));
    expect(await screen.findByText("Old Timer")).toBeInTheDocument();
    expect(screen.getByText("Mira")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Show older solutions" })).toBeNull();
  });

  it("shares the learner's latest accepted submission on purpose, and takes it back", async () => {
    on();
    api.routes["GET /practice/demo/problems/two-sum/submissions"] = () => ({
      body: {
        submissions: [
          { id: "s9", language: "cpp", answer: "x", status: "wrong_answer", passed: 1, total: 4, timeMs: 3, memoryKb: 100, createdAt: "2026-10-27T11:00:00Z", inContest: false },
          { id: "s8", language: "cpp", answer: "y", status: "passed", passed: 4, total: 4, timeMs: 3, memoryKb: 100, createdAt: "2026-10-27T10:00:00Z", inContest: false },
        ],
      },
    });
    await workspace();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    await userEvent.click(await screen.findByRole("button", { name: "Share my accepted solution" }));
    expect(api.calls.find((c) => c.method === "POST" && c.path.endsWith("/solutions"))?.body).toEqual({ submissionId: "s8" });
    await screen.findByRole("button", { name: "Take it back" });
    // A reload still knows the share (kept on this device): "Take it back", not a second share.
    document.body.innerHTML = "";
    await workspace();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    const back = await screen.findByRole("button", { name: "Take it back" });
    expect(screen.queryByRole("button", { name: "Share my accepted solution" })).toBeNull();
    await userEvent.click(back);
    await waitFor(() => expect(api.calls.some((c) => c.method === "DELETE" && c.path.endsWith("/solutions/share-000002"))).toBe(true));
    expect(await screen.findByRole("button", { name: "Share my accepted solution" })).toBeInTheDocument();
    expect(localStorage.getItem(sharedKey(SITE, "two-sum"))).toBeNull();
  });

  it("forgets a share the API no longer has (taken back elsewhere or hidden): offers to share again", async () => {
    on();
    localStorage.setItem(sharedKey(SITE, "two-sum"), "gone-1");
    api.routes["GET /practice/demo/problems/two-sum/submissions"] = () => ({
      body: { submissions: [{ id: "s8", language: "cpp", answer: "y", status: "passed", passed: 4, total: 4, timeMs: 3, memoryKb: 100, createdAt: "2026-10-27T10:00:00Z", inContest: false }] },
    });
    api.routes["DELETE /practice/demo/problems/two-sum/solutions/gone-1"] = () => ({ status: 404, body: { error: "not_found" } });
    await workspace();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    await userEvent.click(await screen.findByRole("button", { name: "Take it back" }));
    expect(await screen.findByRole("button", { name: "Share my accepted solution" })).toBeInTheDocument();
    expect(localStorage.getItem(sharedKey(SITE, "two-sum"))).toBeNull();
  });

  it("says why a share was refused; with no accepted submission there is nothing to share; signed out asks to sign in", async () => {
    on();
    api.routes["GET /practice/demo/problems/two-sum/submissions"] = () => ({
      body: { submissions: [{ id: "s8", language: "cpp", answer: "y", status: "passed", passed: 4, total: 4, timeMs: 3, memoryKb: 100, createdAt: "2026-10-27T10:00:00Z", inContest: false }] },
    });
    api.routes["POST /practice/demo/problems/two-sum/solutions"] = () => ({ status: 429, body: { error: "too_many" } });
    await workspace();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    await userEvent.click(await screen.findByRole("button", { name: "Share my accepted solution" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("You have shared enough for today");
    document.body.innerHTML = "";

    api.routes["GET /practice/demo/problems/two-sum/submissions"] = () => ({ body: { submissions: [] } });
    await workspace();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    await screen.findByText("Ravi");
    expect(screen.queryByRole("button", { name: "Share my accepted solution" })).toBeNull();
    document.body.innerHTML = "";

    localStorage.removeItem(SESSION);
    await workspace();
    await userEvent.click(await screen.findByRole("tab", { name: LW.tabSolutions[0] }));
    expect(await screen.findByRole("link", { name: "Sign in to share your solution" })).toBeInTheDocument();
  });
});

describe("the editorial's extras", () => {
  it("shows each approach's time and space and the solution video once the editorial is open", async () => {
    await workspace();
    await userEvent.click(screen.getByRole("tab", { name: LW.tabEditorial[0] }));
    const table = await screen.findByRole("table");
    expect(within(table).getByRole("rowheader", { name: "Optimal" })).toBeInTheDocument();
    expect(within(table).getAllByText("O(n)")).toHaveLength(2);
    // The lesson player's video (video-embed.tsx): a host the site allows plays inside Learn once pressed.
    expect(screen.getByRole("button", { name: new RegExp(VE.play[0]) })).toBeInTheDocument();
    expect(await violations(screen.getByRole("tabpanel", { name: LW.tabEditorial[0] }))).toEqual([]);
  });
});
