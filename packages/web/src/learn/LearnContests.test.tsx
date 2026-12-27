import { configure, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { CONTEST_LIST, CONTEST_RATING } from "./fixtures-contests.ts";
import { ATTEMPT, CONTEST_ROW } from "./fixtures-stage-tests.ts";

/** The contests screen (TP6, lane F): one list of both kinds, the learner's rating, a run under way, the practice contests by stage; off, signed out, empty, failed; axe. */

// A busy machine loads the lazy pages slowly.
configure({ asyncUtilTimeout: 5_000 });
vi.setConfig({ testTimeout: 30_000 });

const S = "/practice/demo";
let api: FakeApi;
const violations = async (el: Element) =>
  (await axe.run(el, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } } })).violations.map((v) => v.id);
/** A round's row in "Rounds"; the one at the top of the page is a card of its own. */
const rounds = () => screen.getByRole("region", { name: "Rounds" });
const row = (title: string) => within(rounds()).getByRole("link", { name: title }).closest("li")!;

beforeAll(() => Promise.all([import("./ContestHub.tsx"), import("./PracticeContests.tsx"), import("../contest/ContestApp.tsx")]), 60_000);
beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.history.replaceState(null, "", `${S}/contests`);
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  api = fakeApi();
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Contests", () => {
  it("is the proctored contests' list while its switches are off, and asks nothing of what is new", async () => {
    api.routes[`GET ${S}/proctored-contests`] = () => ({ body: { contests: [] } });
    renderLearn();
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
    expect(api.calls.some((c) => /contest-(list|rating)/.test(c.path))).toBe(false);
  });

  it("lists both kinds together, each with its next step, and the past ones with my place", async () => {
    renderLearn(undefined, { features: ["contestOneList", "contestRating"] });
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
    // The next one stands at the top with the time until it, and in the list with the rest.
    const next = await screen.findByRole("region", { name: "Next round" });
    expect(within(next).getByRole("link", { name: "New Year Cup" })).toHaveAttribute("href", `${S}/contest/new-year-cup`);
    expect(within(next).getByText("214 registered")).toBeInTheDocument();
    expect(within(next).getByText("Registered")).toBeInTheDocument();
    expect(within(next).getByRole("timer", { name: "Time until it starts" })).toHaveTextContent(/^\d\d days ?\d\d hours ?\d\d min ?\d\d sec$/);
    expect(rounds()).toHaveTextContent("Timed coding rounds with a real rank.");
    expect(row("New Year Cup")).toHaveTextContent("2 h, 4 problems, 214 registered. Proctored: camera and screen.");
    expect(within(row("New Year Cup")).getByRole("link", { name: "Rules" })).toHaveAttribute("href", `${S}/contest/new-year-cup`);
    expect(within(row("Weekly 14")).getByRole("link", { name: "Details" })).toHaveAttribute("href", `${S}/contests/weekly-14`);
    await userEvent.click(screen.getByRole("radio", { name: "Past" }));
    const cup = row("December Cup");
    expect(cup).toHaveTextContent("Rank 12 of 160+41 rating");
    expect(within(cup).getByRole("link", { name: "Leaderboard" })).toHaveAttribute("href", `${S}/contest/december-cup/board`);
    expect(within(cup).getByRole("link", { name: "Practise" })).toHaveAttribute("href", `${S}/contest/december-cup/practice`);
    expect(within(cup).getByRole("link", { name: "Result" })).toHaveAttribute("href", `${S}/contest/december-cup/result`);
    expect(within(row("Weekly 13")).getByRole("link", { name: "Practise" })).toHaveAttribute("href", `${S}/contest/practice/weekly-13`);
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Kind of contest" }), "Practice");
    expect(screen.queryByRole("link", { name: "December Cup" })).toBeNull();
    expect(await violations(screen.getByRole("main"))).toEqual([]);
  });

  it("shows my rating with every contest that moved it, and asks for none signed out", async () => {
    const { unmount } = renderLearn(undefined, { features: ["contestOneList", "contestRating"] });
    expect(await screen.findByRole("heading", { name: "Your rating" })).toBeInTheDocument();
    const card = screen.getByRole("region", { name: "Your rating" });
    expect(card).toHaveTextContent("1533");
    expect(within(card).getByText("Coder. 67 more to Expert.")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Rating from 1500 to 1533 over 2 contests" })).toBeInTheDocument();
    await userEvent.click(within(card).getByRole("button", { name: "See every round" }));
    expect(within(within(card).getByRole("list", { name: "Every rated round" })).getAllByRole("listitem").map((r) => r.textContent)).toEqual([
      "December Cup 22 Dec 2026. Rank 12 of 1601533 +41",
      "Weekly 13 13 Dec 2026. Rank 30 of 901492 −8",
    ]);
    // The leaderboard's own switch is off: its first five are not here, nor asked for.
    expect(screen.queryByRole("region", { name: "Global top 5" })).toBeNull();
    expect(api.calls.some((c) => c.path.endsWith("/board/rating"))).toBe(false);
    expect(await violations(screen.getByRole("main"))).toEqual([]);
    unmount();
    localStorage.removeItem(SESSION);
    api.calls.length = 0;
    renderLearn(undefined, { features: ["contestOneList", "contestRating"] });
    expect(await screen.findByRole("region", { name: "Next round" })).toBeInTheDocument();
    expect(api.calls.some((c) => c.path.endsWith("/contest-rating"))).toBe(false);
  });

  it("says a learner has no rating yet, and draws the rating above the older list too", async () => {
    api.routes[`GET ${S}/contest-rating`] = () => ({ body: { ...CONTEST_RATING, rating: null, title: "Unrated", best: null, contests: 0, next: null, history: [] } });
    api.routes[`GET ${S}/proctored-contests`] = () => ({ body: { contests: [] } });
    renderLearn(undefined, { features: ["contestRating"] });
    expect(await screen.findByText(/You have none yet/)).toBeInTheDocument();
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
  });

  it("shows a live one at the top with its clock, the way in and the standings, the next ones in the list, and the invited ones in a tab", async () => {
    const at = (minutes: number) => new Date(Date.now() + minutes * 60_000).toISOString();
    const [cup, weekly, past] = CONTEST_LIST.contests;
    const live = { ...cup!, slug: "weekend-9", title: "Weekend 9", when: "live", startsAt: at(-30), endsAt: at(90), people: 12 };
    api.routes[`GET ${S}/contest-list`] = () => ({ body: { ...CONTEST_LIST, contests: [live, { ...live, slug: "open-now", title: "Open now", mine: null }, { ...live, slug: "team", title: "Team set", kind: "practice", preset: null }, { ...cup!, invited: true }, weekly, past] } });
    renderLearn(undefined, { features: ["contestOneList"] });
    const lives = await screen.findByRole("list", { name: "Live contests" });
    const on = (title: string) => within(within(lives).getByRole("link", { name: title }).closest("li")!);
    const card = on("Weekend 9");
    expect(card.getByRole("timer", { name: "Time left" }).textContent).toMatch(/^01:(30:00|29:5\d)$/);
    expect(card.getByRole("link", { name: "Join the round" })).toHaveAttribute("href", `${S}/contest/weekend-9/live`);
    expect(card.getByRole("link", { name: "See the standings" })).toHaveAttribute("href", `${S}/contest/weekend-9/board`);
    expect(card.getByText("Registered")).toBeInTheDocument();
    expect(on("Open now").getByRole("link", { name: "See the round" })).toHaveAttribute("href", `${S}/contest/open-now`);
    expect(on("Team set").getByRole("link", { name: "Join the round" })).toHaveAttribute("href", `${S}/contests/team`);
    expect(on("Team set").queryByRole("link", { name: "See the standings" })).toBeNull();
    // With one on now, no count to the next; the next ones are the list's first.
    expect(screen.queryByRole("region", { name: "Next round" })).toBeNull();
    expect(within(rounds()).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["New Year Cup", "Weekly 14"]);
    expect(await violations(screen.getByRole("main"))).toEqual([]);
    await userEvent.click(screen.getByRole("radio", { name: "Invited" }));
    expect(row("New Year Cup")).toHaveTextContent("Invited learners only.");
    expect(within(rounds()).queryByRole("link", { name: "Weekly 14" })).toBeNull();
  });

  it("has the proctored contests by themselves until then: when, the way in, past ones with their result and practice, and each a load of its address", async () => {
    const card = { slug: "round-13", title: "Round 13", state: "scheduled", startsAt: "2026-12-27T14:30:00.000Z", endsAt: "2026-12-27T16:00:00.000Z", problems: 4, registered: 4210, preset: "strict", rated: true, eligibilityKind: "open", mine: null };
    api.routes[`GET ${S}/proctored-contests`] = () => ({ body: { contests: [card, { ...card, slug: "round-12", title: "Round 12", state: "published", mine: { state: "registered" } }, { ...card, slug: "round-11", title: "Round 11", state: "ended", eligibilityKind: "list" }] } });
    renderLearn(undefined, { features: ["contestVirtual"] });
    await screen.findByRole("region", { name: "Next round" });
    expect(row("Round 13")).toHaveTextContent("Sunday, 8:00 pm IST. 1 h 30 min, 4 problems, 4,210 registered. Proctored: camera and screen.");
    expect(within(row("Round 13")).getByRole("link", { name: "Register" })).toHaveAttribute("href", `${S}/contest/round-13`);
    // Learn's shell, not the contest app's frame; and only a load of its address brings the contest app.
    expect(screen.queryByRole("navigation", { name: "Contest pages" })).toBeNull();
    const link = within(rounds()).getByRole("link", { name: "Round 13" });
    const before = window.location.pathname;
    link.addEventListener("click", (e) => e.preventDefault(), { once: true });
    link.click();
    expect(window.location.pathname).toBe(before);
    await userEvent.click(screen.getByRole("radio", { name: "Past" }));
    expect(within(row("Round 12")).getByRole("link", { name: "Result" })).toHaveAttribute("href", `${S}/contest/round-12/result`);
    expect(within(row("Round 12")).getByRole("link", { name: "Practise" })).toHaveAttribute("href", `${S}/contest/round-12/practice`);
    expect(within(row("Round 11")).queryByRole("link", { name: "Practise" })).toBeNull();
    expect(row("Round 11")).toHaveTextContent("Invited learners only. Results in review.Not taken");
  });

  it("warms up on the last round's problems, and has the leaderboard's first five beside my rating", async () => {
    const problem = { letter: "A", points: 500, title: "Two sum", slug: "two-sum", difficulty: "easy", editorial: true, status: null, inContest: true };
    api.routes[`GET ${S}/contest-after/proctored/december-cup`] = () => ({ body: { kind: "proctored", slug: "december-cup", title: "December Cup", problems: [problem, { ...problem, letter: "B", title: "Not open yet", slug: null }] } });
    renderLearn(undefined, { features: ["contestOneList", "contestRating", "contestVirtual", "leaderboard"] });
    const five = await screen.findByRole("region", { name: "Global top 5" });
    expect(within(five).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["1Quiet Cat2240", "2Blue Fox1990", "3Red Kite1810", "4Lime Tree1702", "5Night Owl1533"]);
    expect(within(five).getByRole("link", { name: "Full board" })).toHaveAttribute("href", `${S}/leaderboard`);
    const warm = await screen.findByRole("region", { name: "Warm up first" });
    expect(within(warm).getAllByRole("listitem")).toHaveLength(1);
    expect(within(warm).getByRole("link", { name: /Two sum/ })).toHaveAttribute("href", `${S}/problems/two-sum`);
    expect(within(warm).getByRole("link", { name: "Editorials" })).toHaveAttribute("href", `${S}/contest/december-cup/practice`);
    expect(await violations(screen.getByRole("main"))).toEqual([]);
  });

  it("sends who registered and never went in to the leaderboard, not to a result there is none of", async () => {
    api.routes[`GET ${S}/contest-list`] = () => ({ body: { ...CONTEST_LIST, contests: CONTEST_LIST.contests.filter((c) => c.slug === "december-cup").map((c) => ({ ...c, entered: false, result: null })) } });
    renderLearn(undefined, { features: ["contestOneList"] });
    const cup = within((await screen.findByRole("link", { name: "December Cup" })).closest("li")!);
    expect(cup.getByRole("link", { name: "Leaderboard" })).toHaveAttribute("href", `${S}/contest/december-cup/board`);
    expect(cup.queryByRole("link", { name: "Result" })).toBeNull();
  });

  it("shows a run under way above the older list too, to who is signed in", async () => {
    api.routes[`GET ${S}/proctored-contests`] = () => ({ body: { contests: [] } });
    api.routes[`GET ${S}/contest-runs`] = () => ({ body: { runs: [{ id: "r1", kind: "proctored", slug: "december-cup", title: "December Cup", startedAt: "2026-12-24T10:00:00.000Z", endsAt: "2026-12-24T11:30:00.000Z" }] } });
    const { unmount } = renderLearn(undefined, { features: ["contestVirtual"] });
    expect(await screen.findByRole("link", { name: "Go on" })).toHaveAttribute("href", `${S}/contest/december-cup/practice`);
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
    expect(await violations(screen.getByRole("main"))).toEqual([]);
    unmount();
    localStorage.removeItem(SESSION);
    api.calls.length = 0;
    renderLearn(undefined, { features: ["contestVirtual"] });
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
    expect(api.calls.some((c) => c.path.endsWith("/contest-runs"))).toBe(false);
  });

  it("keeps a run under way at the top, says when there is nothing, and offers another try when it fails", async () => {
    api.routes[`GET ${S}/contest-list`] = () => ({ body: { ...CONTEST_LIST, contests: [], runs: [{ id: "r1", kind: "practice", slug: "weekly-13", title: "Weekly 13", startedAt: "2026-12-24T10:00:00.000Z", endsAt: "2026-12-24T11:30:00.000Z" }] } });
    const { unmount } = renderLearn(undefined, { features: ["contestOneList"] });
    expect(await screen.findByRole("link", { name: "Go on" })).toHaveAttribute("href", `${S}/contest/practice/weekly-13`);
    expect(screen.getByText(/^No contest is coming up yet\./)).toBeInTheDocument();
    unmount();
    api.routes[`GET ${S}/contest-list`] = () => ({ status: 500, body: { error: "internal", message: "no" } });
    renderLearn(undefined, { features: ["contestOneList"] });
    const again = await screen.findByRole("button", { name: /try again/i });
    api.routes[`GET ${S}/contest-list`] = () => ({ body: CONTEST_LIST });
    await userEvent.click(again);
    expect(await screen.findByRole("region", { name: "Next round" })).toBeInTheDocument();
  });
});

describe("Practice contests", () => {
  const stage = (id: string, title: string, stageTests: readonly object[]) => ({ stage: id, title, track: "dsa-cp", stageTests });
  const outcome = (attemptId: string, solved: number) => ({ attemptId, solved, total: 6, passed: solved >= 3, finishedAt: "2026-12-20T10:20:00.000Z" });
  const three = [
    stage("S3", "Arrays and strings", [CONTEST_ROW, { ...CONTEST_ROW, id: "contest-s3-2", title: "Practice contest S3, round 2" }]),
    stage("S9", "Contest speed", [{ ...CONTEST_ROW, id: "contest-s9-1", title: "Practice contest S9, round 1", minutes: 120, problems: 6, attempts: 2, best: outcome("a-best", 4), last: outcome("a-last", 2) }]),
  ];
  const serve = (contests: readonly object[], running: object | null = null) => {
    api.routes[`GET ${S}/stage-tests`] = () => ({ body: { stages: [], contests, running } });
    api.routes[`GET ${S}/proctored-contests`] = () => ({ body: { contests: [] } });
  };

  it.each([[["contestOneList", "stageTests"]], [["stageTests"]]] as const)("are under the scheduled ones, by stage, each with its length, my best and what is next (%s); axe", async (features) => {
    const now = new Date().toISOString();
    serve(three, { attemptId: ATTEMPT, testId: "contest-s3-2", kind: "contest", title: "Practice contest S3, round 2", startedAt: now, endsAt: new Date(Date.now() + 34 * 60_000).toISOString(), now });
    renderLearn(undefined, { features: [...features] });
    const part = await screen.findByRole("region", { name: "Practice contests" });
    expect(part).toHaveTextContent("Open at any time, each on its own clock, with no rating.");
    expect(within(part).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(["S3 Arrays and strings", "S9 Contest speed"]);
    const [first, second, third] = within(part).getAllByRole("listitem");
    expect(first).toHaveTextContent("1 h 30 min · 3 problems");
    expect(within(first!).getByRole("link", { name: "Start: Practice contest S3, round 1" })).toHaveAttribute("href", `${S}/stage-tests/contest-s3-1`);
    expect(second).toHaveTextContent("Running, 34 min left");
    expect(within(second!).getByRole("link", { name: "Go on: Practice contest S3, round 2" })).toHaveAttribute("href", `${S}/stage-tests/attempts/${ATTEMPT}`);
    expect(third).toHaveTextContent("2 h · 6 problems");
    expect(third).toHaveTextContent("Best 4 of 6");
    expect(within(third!).getByRole("link", { name: "See result: Practice contest S9, round 1" })).toHaveAttribute("href", `${S}/stage-tests/attempts/a-last`);
    // Taken again from its own page.
    expect(within(third!).getByRole("link", { name: "Practice contest S9, round 1" })).toHaveAttribute("href", `${S}/stage-tests/contest-s9-1`);
    expect(await violations(screen.getByRole("main"))).toEqual([]);
  });

  it("leave the company-style mocks out, and say where they are; with the mocks alone, only that; nothing while Study plans is off", async () => {
    const mocks = { stage: null, title: null, track: "company-mocks", stageTests: [{ ...CONTEST_ROW, id: "mock-acme-1", title: "Acme-style mock 1", afterModule: "Acme" }] };
    serve([...three, mocks]);
    const first = renderLearn(undefined, { features: ["stageTests"] });
    const part = await screen.findByRole("region", { name: "Practice contests" });
    expect(within(part).getAllByRole("listitem")).toHaveLength(3);
    expect(within(part).queryByText(/Acme/)).toBeNull();
    expect(within(part).getByRole("link", { name: "Study plans" })).toHaveAttribute("href", `${S}/study-plans`);
    first.unmount();
    serve([mocks]);
    const alone = renderLearn(undefined, { features: ["stageTests"] });
    const only = await screen.findByRole("region", { name: "Practice contests" });
    expect(within(only).queryByRole("listitem")).toBeNull();
    expect(within(only).getByRole("link", { name: "Study plans" })).toBeInTheDocument();
    alone.unmount();
    api.calls.length = 0;
    renderLearn(undefined, { launch: true, features: ["stageTests"] });
    await waitFor(() => expect(api.calls.some((c) => c.path.endsWith("/stage-tests"))).toBe(true));
    await waitFor(() => expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument());
    expect(screen.queryByText("Practice contests")).toBeNull();
  });

  it("are not there on a site that has none, nor asked for while the switch is off", async () => {
    serve([]);
    const { unmount } = renderLearn(undefined, { features: ["stageTests"] });
    expect(await screen.findByRole("heading", { level: 1, name: "Contests" })).toBeInTheDocument();
    await waitFor(() => expect(api.calls.some((c) => c.path.endsWith("/stage-tests"))).toBe(true));
    expect(screen.queryByText("Practice contests")).toBeNull();
    unmount();
    serve(three);
    api.calls.length = 0;
    renderLearn(undefined, { features: ["contestOneList"] });
    expect(await screen.findByRole("region", { name: "Next round" })).toBeInTheDocument();
    expect(screen.queryByText("Practice contests")).toBeNull();
    expect(api.calls.some((c) => c.path.endsWith("/stage-tests"))).toBe(false);
  });
});
