import { onlineManager } from "@tanstack/react-query";
import { act, configure, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, REVISION, SESSION, SITE, type FakeApi } from "./fake-api.tsx";
import { R } from "./LearnRevise.tsx";

// The first page of a file loads its chunk, slowly on a busy machine.
configure({ asyncUtilTimeout: 5_000 });

/**
 * Learn's revision (tracker row 140, K2-3) against a fake of the practice
 * site's API: one card at a time, the learner's note drawn as elements (never
 * HTML), the days each grade brings, the grade sent and the next card; Space
 * and 1 to 4; the five states; axe finding nothing in each.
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
const bodiesOf = (path: string) =>
  vi
    .mocked(fetch)
    .mock.calls.filter(([url, init]) => new URL(url as string, "http://x").pathname === `/api${path}` && init?.method === "POST")
    .map(([, init]) => JSON.parse(String(init?.body ?? "null")) as unknown);

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-27T06:30:00Z"));
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
  let graded: string[] = [];
  const back: Record<string, string> = { "pair-sum": "2026-10-30", "valid-brackets": "2026-10-28" };
  // As the API does: a graded card leaves today's for the days ahead, where the board names it.
  api.routes["GET /practice/demo/revise"] = () => ({
    body: {
      ...REVISION,
      due: REVISION.due.filter((c) => !graded.includes(c.slug)),
      upcoming: REVISION.upcoming + graded.length,
      ahead: REVISION.due.filter((c) => graded.includes(c.slug)).map((c) => ({ slug: c.slug, title: c.title, difficulty: c.difficulty, tags: c.tags, dueOn: back[c.slug]! })),
      nextDays: [REVISION.due.length - graded.length, ...Array.from({ length: 13 }, (_, i) => graded.filter((g) => Number(back[g]!.slice(8)) === 28 + i).length)],
    },
  });
  api.routes["POST /practice/demo/revise/pair-sum"] = () => {
    graded = [...graded, "pair-sum"];
    return { body: { dueOn: "2026-10-30", intervalDays: 3 } };
  };
  api.routes["POST /practice/demo/revise/valid-brackets"] = () => {
    graded = [...graded, "valid-brackets"];
    return { body: { dueOn: "2026-10-28", intervalDays: 1 } };
  };
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
  document.documentElement.removeAttribute("data-theme");
});

describe("revision", () => {
  it("shows one card at a time: the problem, then the learner's note, then each grade's days; a grade is sent and the next card comes", async () => {
    at("/revision");
    const { container } = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "2 cards before you forget." })).toBeInTheDocument();
    const progress = screen.getByRole("progressbar", { name: en(R.progress) });
    expect(progress).toHaveAttribute("aria-valuenow", "0");
    expect(progress).toHaveAttribute("aria-valuetext", "0 of 2 done");
    const card = screen.getByRole("article", { name: "Card 1 of 2" });
    expect(within(card).getByRole("heading", { level: 2, name: "Pair with target sum" })).toBeInTheDocument();
    expect(within(card).getByRole("list", { name: en(R.topics) })).toHaveTextContent("Two pointers");
    expect(within(card).getByText(en(R.think))).toBeInTheDocument();
    expect(within(card).getByText(en(R.first))).toBeInTheDocument();
    // The answer and the grades wait for the flip.
    expect(screen.queryByRole("group", { name: en(R.howWent) })).not.toBeInTheDocument();
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: /^Show the answer/ }));
    const answer = within(card).getByLabelText(en(R.answer));
    expect(answer).toHaveFocus();
    // The note is the learner's own Markdown, drawn as elements: the bold, the code, and a tag kept as text.
    expect(within(answer).getByText("two pointers").tagName).toBe("STRONG");
    expect(answer.querySelector("pre code")).toHaveTextContent("long long sum = (long long)a[L] + a[R];");
    expect(answer.querySelector("img")).toBeNull();
    expect(answer).toHaveTextContent("<img src=x onerror=alert(1)>");
    expect(within(answer).getByRole("link", { name: en(R.openProblem) })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
    const grades = screen.getByRole("group", { name: en(R.howWent) });
    expect(within(grades).getAllByRole("button").map((b) => b.textContent)).toEqual(["Again1 dback tomorrow", "Hard1 dback tomorrow", "Good3 dback in 3 days", "Easy7 dback in 7 days"]);
    expect(await violations(container)).toEqual([]);

    await userEvent.click(within(grades).getByRole("button", { name: /^Good/ }));
    await waitFor(() => expect(bodiesOf("/practice/demo/revise/pair-sum")).toEqual([{ grade: "good" }]));
    expect(await screen.findByRole("status")).toHaveTextContent("Pair with target sum: back in 3 days.");
    // The board follows: the card has left today for the week it returns in.
    const today = screen.getByRole("region", { name: "Due today" });
    expect(within(today).getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([`/practice/${SITE}/problems/valid-brackets`]);
    expect(await within(screen.getByRole("region", { name: "This week" })).findByRole("link", { name: /Pair with target sum.*30 Oct/ })).toHaveAttribute("href", `/practice/${SITE}/problems/pair-sum`);
    expect(screen.getByRole("region", { name: "Later" })).toHaveTextContent(en(R.noneAhead));
    // How many come on each of the next two weeks' days, today first.
    expect(screen.getByRole("img", { name: "Problems to revise on each of the next 14 days: 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0" })).toBeInTheDocument();
    const second = await screen.findByRole("article", { name: "Card 2 of 2" });
    expect(within(second).getByText("Revised 2 times")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: en(R.progress) })).toHaveAttribute("aria-valuenow", "1");
    // The next card's flip button has the focus: Space flips it, and 1 says "again".
    expect(screen.getByRole("button", { name: /^Show the answer/ })).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(within(second).getByText(en(R.noNote))).toBeInTheDocument();
    await userEvent.keyboard("1");
    await waitFor(() => expect(bodiesOf("/practice/demo/revise/valid-brackets")).toEqual([{ grade: "again" }]));

    // Both done: what comes next, and the way back to Aaj.
    expect(await screen.findByRole("heading", { level: 3, name: en(R.doneTitle) })).toBeInTheDocument();
    expect(await screen.findByText("4 more cards come back on the days ahead.")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Valid brackets: back tomorrow.");
    expect(screen.getByRole("link", { name: en(R.toToday) })).toHaveAttribute("href", `/practice/${SITE}/aaj`);
    expect(await violations(container)).toEqual([]);
  });

  it("is where Aaj's revision card leads", async () => {
    at("");
    renderLearn();
    const again = await screen.findByRole("region", { name: "See again before you forget" });
    await userEvent.click(await within(again).findByRole("link", { name: "Revision" }));
    expect(window.location.pathname).toBe(`/practice/${SITE}/revision`);
    expect(await screen.findByRole("article", { name: "Card 1 of 2" })).toBeInTheDocument();
  });

  it("says when a grade did not go through, and keeps the card", async () => {
    api.routes["POST /practice/demo/revise/pair-sum"] = () => ({ status: 500, body: { error: "server_error" } });
    at("/revision");
    renderLearn();
    await userEvent.click(await screen.findByRole("button", { name: /^Show the answer/ }));
    await userEvent.click(screen.getByRole("button", { name: /^Easy/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent("server_error · 500");
    expect(screen.getByRole("article", { name: "Card 1 of 2" })).toBeInTheDocument();
    expect(bodiesOf("/practice/demo/revise/pair-sum")).toEqual([{ grade: "easy" }]);
  });

  it("has the five states: loading, error, offline, signed out, and nothing due", async () => {
    let answer: () => { status?: number; body: unknown } = () => ({ status: 500, body: { error: "server_error" } });
    api.routes["GET /practice/demo/revise"] = () => answer();
    at("/revision");
    const { container, unmount } = renderLearn();
    expect(await screen.findByRole("status")).toHaveTextContent("Loading");
    const failed = await screen.findByRole("alert");
    expect(failed).toHaveTextContent("server_error · 500");
    expect(await violations(container)).toEqual([]);
    answer = () => ({ body: { due: [], later: 0, upcoming: 3 } });
    await userEvent.click(within(failed).getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("heading", { level: 2, name: en(R.noneTitle) })).toBeInTheDocument();
    expect(screen.getByText(/3 more cards come back on the days ahead/)).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
    unmount();

    act(() => onlineManager.setOnline(false));
    renderLearn();
    expect(await screen.findByText("This shows once the network is back.")).toBeInTheDocument();
    act(() => onlineManager.setOnline(true));

    localStorage.removeItem(SESSION);
    renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: en(R.signInFirst) })).toBeInTheDocument();
    expect((await screen.findAllByRole("link", { name: "Sign in" })).at(-1)).toHaveAttribute("href", `/practice/${SITE}/signin?next=revision`);
  });

  it("keeps the cards on the page while offline, and grading waits for the network", async () => {
    at("/revision");
    renderLearn();
    await screen.findByRole("article", { name: "Card 1 of 2" });
    act(() => window.dispatchEvent(new Event("offline")));
    expect(await screen.findByText(/You are offline/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /^Show the answer/ }));
    expect(screen.getByRole("button", { name: /^Good/ })).toBeDisabled();
    act(() => window.dispatchEvent(new Event("online")));
    expect(screen.getByRole("button", { name: /^Good/ })).toBeEnabled();
  });

  it("speaks English even when the app's language is Hindi (tracker row 142u)", async () => {
    localStorage.setItem("parikshaa.language", "hi");
    at("/revision");
    renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "2 cards before you forget." })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Show the answer/ })).toBeInTheDocument();
  });
});
