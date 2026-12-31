import { onlineManager } from "@tanstack/react-query";
import { act, configure, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { daysBetween, failing, istDay, longDay, taskScreen } from "./Aaj.tsx";
import { PROGRESS } from "./fixtures-tp1.ts";
import { CONTESTS, fakeApi, HOME, renderLearn, SESSION, SITE, TODAY, WRONG, type FakeApi } from "./fake-api.tsx";
import { D } from "./text.ts";
import { nextContest, nextRegistered } from "./today-parts.tsx";

// The first page of a file loads its chunk, slowly on a busy machine.
configure({ asyncUtilTimeout: 5_000 });

/**
 * Aaj on the learner's own day (tracker row 140, K2-1), against a fake of the
 * practice site's API: each state DESIGN-SYSTEM §9 names (loading, empty,
 * error, offline, signed out) and the day itself, in the three languages,
 * with axe finding nothing (colour-contrast and target-size are left to the
 * browser, e2e learn-aaj.spec.ts, as in LearnApp.test.tsx).
 */

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

let api: FakeApi;
const day = () => screen.findByRole("region", { name: "Pair with target sum" });
const beside = () => screen.getByRole("complementary", { name: "Beside your day" });
const todo = () => screen.getByRole("region", { name: "To do today" });

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", `/practice/${SITE}`);
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 9, 27, 19, 0));
  localStorage.setItem(SESSION, "pl_good");
  api = fakeApi();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
  document.documentElement.removeAttribute("data-theme");
  document.documentElement.lang = "";
});

describe("Aaj's arithmetic", () => {
  it("counts days, and finds the day in India", () => {
    expect(daysBetween("2026-09-20", "2026-10-27")).toBe(37);
    expect(daysBetween("2026-12-18", "2026-12-16")).toBe(-2);
    expect(istDay("2026-10-26T19:00:00.000Z")).toBe("2026-10-27");
    expect(istDay("2026-10-26T18:00:00.000Z")).toBe("2026-10-26");
    expect(longDay("2026-10-27")).toBe("Tuesday, 27 October");
  });

  it("sends each task to where it is done", () => {
    expect(taskScreen(TODAY[0]!)).toBe("lessons/stack-lifo");
    expect(taskScreen(TODAY[1]!)).toBe("problems/pair-sum");
    expect(taskScreen(TODAY[3]!)).toBe("revision");
    expect(taskScreen(TODAY[4]!)).toBe("plan");
  });

  it("shows only a failing latest submission, and the contest running or next", () => {
    expect(failing([WRONG, { ...WRONG, status: "passed" }])).toBe(WRONG);
    expect(failing([{ ...WRONG, status: "passed" }, WRONG])).toBeNull();
    expect(failing([])).toBeNull();
    expect(nextContest(CONTESTS)?.slug).toBe("weekly-13");
    expect(nextContest([...CONTESTS, { ...CONTESTS[1]!, slug: "live", state: "running" }])?.slug).toBe("live");
    expect(nextContest([CONTESTS[0]!])).toBeNull();
  });
});

describe("Today, signed in", () => {
  it("has the date for its name, what is left of the day, the pace and the streak", async () => {
    renderLearn();
    await day();
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(/^Tuesday, 27 October$/);
    expect(h1.querySelector(".ln-dated")).not.toBeNull();
    expect(screen.getByText("4 left today, about 105 minutes.")).toBeInTheDocument();
    expect(screen.getByText("2 days ahead")).toBeInTheDocument();
    expect(screen.getByText("12 day streak")).toBeInTheDocument();
    expect(document.title).toBe("Today · Parikshaa Learn");
    expect(api.calls.find((c) => c.path === "/practice/demo/home")?.auth).toBe("Bearer pl_good");
  });

  it("calls a question with one answer a quiz, never a problem", async () => {
    const read = api.routes["GET /practice/demo/home"]!;
    api.routes["GET /practice/demo/home"] = async (url) => {
      const { body } = (await read(url)) as { body: { plan: { today: { link: { slug: string } | null }[] } } };
      return { body: { ...body, plan: { ...body.plan, today: body.plan.today.map((t) => (t.link?.slug === "pair-sum" ? { ...t, quiz: true, difficulty: null } : t)) } } };
    };
    renderLearn();
    const now = await day();
    expect(within(now).getByText("Quiz")).toBeInTheDocument();
    expect(within(now).queryByText(/^Problem/)).toBeNull();
    // One answer, no tests: the wrong try says only that.
    expect(await within(now).findByText("Wrong answer")).toBeInTheDocument();
    expect(within(now).queryByText(/tests/)).toBeNull();
  });

  it("puts what the learner was solving in front, with its wrong answer from the judge and the way to go on or ask why", async () => {
    renderLearn();
    const now = await day();
    expect(await within(now).findByText("You were solving")).toBeInTheDocument();
    expect(within(now).getByText("30 min")).toBeInTheDocument();
    expect(within(now).getByText("Wrong answer, 22 of 30 tests")).toBeInTheDocument();
    expect(within(now).getByText("Medium")).toBeInTheDocument();
    expect(within(now).getByRole("link", { name: "Continue" })).toHaveAttribute("href", "/practice/demo/problems/pair-sum");
    expect(within(now).getByText("Today: 1 of 5 done")).toBeInTheDocument();
    await userEvent.click(within(now).getByRole("button", { name: "Ask why it fails" }));
    expect(screen.getByRole("complementary", { name: "Sahayak" })).toBeInTheDocument();
  });

  it("says start, with no question to ask, before anything is submitted", async () => {
    api.routes["GET /practice/demo/problems/pair-sum/submissions"] = () => ({ body: { submissions: [] } });
    renderLearn();
    const now = await day();
    expect(await within(now).findByRole("link", { name: "Start" })).toBeInTheDocument();
    expect(within(now).queryByText("You were solving")).not.toBeInTheDocument();
    expect(within(now).queryByRole("button", { name: "Ask why it fails" })).not.toBeInTheDocument();
    expect(within(now).queryByText(/Wrong answer/)).not.toBeInTheDocument();
  });

  it("lists the whole day, each task with its tick and the way to where it is done", async () => {
    renderLearn();
    await day();
    expect(within(todo()).getByText("1 of 5")).toBeInTheDocument();
    const items = within(todo()).getAllByRole("listitem");
    expect(items.map((li) => li.querySelector("b")?.textContent)).toEqual(["Stack: the LIFO idea", "Pair with target sum", "Valid brackets", "Revise: two pointers", "Update my resume"]);
    expect(within(todo()).getByRole("checkbox", { name: "Done: Stack: the LIFO idea" })).toBeChecked();
    expect(within(todo()).getByRole("link", { name: "Open: Stack: the LIFO idea" })).toHaveAttribute("href", "/practice/demo/lessons/stack-lifo");
    expect(within(todo()).getByRole("link", { name: "Start: Valid brackets" })).toHaveAttribute("href", "/practice/demo/problems/valid-brackets");
    expect(within(todo()).getByRole("link", { name: "Start: Revise: two pointers" })).toHaveAttribute("href", "/practice/demo/revision");
    expect(within(todo()).getByRole("link", { name: "Start: Update my resume" })).toHaveAttribute("href", "/practice/demo/plan");
    expect(within(items[2]!).getByText("moved from 26 Oct")).toBeInTheDocument();
    expect(within(todo()).getByRole("link", { name: "My Prep" })).toHaveAttribute("href", "/practice/demo/plan");
  });

  it("ticks a task at once, tells the API, and takes the tick back when it refuses", async () => {
    let answer: { status: number; body: unknown } = { status: 204, body: null };
    const tasks = TODAY.map((x) => ({ ...x }));
    api.routes["GET /practice/demo/home"] = () => ({ body: { ...HOME, plan: { ...HOME.plan!, today: tasks } } });
    api.routes["PUT /practice/demo/plan/tasks/t5"] = () => {
      if (answer.status < 300) tasks[4] = { ...tasks[4]!, done: true };
      return answer;
    };
    api.routes["PUT /practice/demo/plan/tasks/t3"] = () => answer;
    renderLearn();
    await day();
    const tick = within(todo()).getByRole("checkbox", { name: "Done: Update my resume" });
    await userEvent.click(tick);
    expect(tick).toBeChecked();
    expect(api.calls.find((c) => c.path === "/practice/demo/plan/tasks/t5")?.body).toEqual({ done: true });
    expect(await within(todo()).findByText("2 of 5")).toBeInTheDocument();
    answer = { status: 500, body: { error: "server_error" } };
    const other = within(todo()).getByRole("checkbox", { name: "Done: Valid brackets" });
    await userEvent.click(other);
    expect(await screen.findByText(/That did not go through/)).toBeInTheDocument();
    await waitFor(() => expect(other).not.toBeChecked());
  });

  it("names the first problems to see again, with the way to revision; nothing when none are due", async () => {
    const first = renderLearn();
    await day();
    const again = await screen.findByRole("region", { name: "See again before you forget" });
    expect(within(again).getByRole("link", { name: /Valid brackets/ })).toHaveAttribute("href", "/practice/demo/problems/valid-brackets");
    expect(within(again).getByRole("link", { name: "Revision" })).toHaveAttribute("href", "/practice/demo/revision");
    first.unmount();
    api.routes["GET /practice/demo/revise"] = () => ({ body: { due: [], later: 0, upcoming: 0 } });
    renderLearn();
    await day();
    await waitFor(() => expect(api.calls.filter((c) => c.path === "/practice/demo/revise")).toHaveLength(2));
    expect(screen.queryByRole("region", { name: "See again before you forget" })).toBeNull();
  });

  it("goes on with the lab I began, while the screen Labs is on", async () => {
    api.routes["GET /practice/demo/lab-at-hand"] = () => ({ body: { lab: { slug: "city-sales", title: "City sales", summary: "", textLanguage: "en", subject: "pandas", level: "L1", minutes: 20, activities: 10, track: null, skill: null, done: 4, lastAt: "2026-10-26T10:00:00.000Z" } } });
    renderLearn();
    await day();
    const lab = await screen.findByRole("region", { name: "A lab you began" });
    expect(within(lab).getByText("4 of 10 activities done")).toBeInTheDocument();
    expect(within(lab).getByRole("link", { name: "Continue: City sales" })).toHaveAttribute("href", "/practice/demo/labs/city-sales");
  });

  it("has the week, the next contest and a small extra beside it", async () => {
    api.routes["GET /practice/demo/progress"] = () => ({ body: { ...PROGRESS, days: [{ day: "2026-10-26", submitted: 3, accepted: 1, labs: 2 }, { day: "2026-10-27", submitted: 0, accepted: 0, labs: 1 }] } });
    renderLearn();
    await day();
    const week = within(beside()).getByRole("region", { name: "This week" });
    await waitFor(() => expect(within(week).getAllByRole("listitem")[0]).toHaveTextContent("Monday 26: 3 submitted, 2 right in labs"));
    expect(within(week).getAllByRole("listitem")[1]).toHaveTextContent("Tuesday 27: 1 right in labs");
    expect(within(week).getAllByRole("listitem")[1]).toHaveAttribute("aria-current", "date");
    // A day to come says neither.
    expect(within(week).getAllByRole("listitem")[2]).toHaveTextContent(/Wednesday 28$/);
    const fact = (name: string) => within(week).getByText(name).closest("div")!.querySelector("dd")!.textContent;
    expect(fact("Days to your date")).toBe("52");
    expect(fact("Prep done")).toBe("33 of 42");
    expect(fact("Days off left this month")).toBe("1");
    expect(await within(week).findByText("Ready for Infosys")).toBeInTheDocument();
    expect(fact("Ready for Infosys")).toBe("31 of 50");

    const contest = await within(beside()).findByRole("region", { name: "Weekly Round 13" });
    // A practice contest's page is the practice site's: the contests screen lists the proctored ones.
    expect(within(contest).getByRole("link", { name: "Details: Weekly Round 13" })).toHaveAttribute("href", "/practice/demo/contests/weekly-13");
    const extra = within(beside()).getByRole("region", { name: "A small extra" });
    expect(within(extra).getByRole("link", { name: /Problem of the day Koko eating bananas, Medium/ })).toHaveAttribute("href", "/practice/demo/problems/koko");
    expect(within(extra).getByRole("link", { name: /^Core CS/ })).toHaveAttribute("href", "/practice/demo/core-cs");
    // The state of the day alone: no planning, and nothing that has no backend yet.
    const page = screen.getByRole("main");
    for (const words of [/Sprint/, /Make lighter/, /Popular topics/, /Catch the AI/, /Semester/]) expect(within(page).queryByText(words)).not.toBeInTheDocument();
  });

  it("puts first the proctored contest the learner registered for, live first, linked to its own page (CONTEST.md §8.4 #4)", async () => {
    const card = (slug: string, state: "scheduled" | "live" | "published", startsAt: string, mine: "registered" | "withdrawn" | null) => ({
      slug,
      title: `Proctored ${slug}`,
      state,
      startsAt,
      endsAt: startsAt,
      mine: mine === null ? null : { state: mine },
    });
    const soon = card("soon", "scheduled", "2026-10-30T14:30:00Z", "registered");
    const later = card("later", "scheduled", "2026-11-06T14:30:00Z", "registered");
    expect(nextRegistered([later, soon, card("open", "scheduled", "2026-10-28T14:30:00Z", null), card("left", "scheduled", "2026-10-28T14:30:00Z", "withdrawn")])?.slug).toBe("soon");
    expect(nextRegistered([soon, card("now", "live", "2026-10-27T13:00:00Z", "registered")])?.slug).toBe("now");
    expect(nextRegistered([card("done", "published", "2026-10-20T14:30:00Z", "registered")])).toBeNull();

    api.routes["GET /practice/demo/proctored-contests"] = () => ({ body: { contests: [later, soon] } });
    const first = renderLearn();
    await day();
    const contest = await within(beside()).findByRole("region", { name: "Proctored soon" });
    expect(within(contest).getByRole("link", { name: "Details: Proctored soon" })).toHaveAttribute("href", "/practice/demo/contest/soon");
    expect(within(contest).getByText("Registered")).toBeInTheDocument();
    // One contest: the registered one, not the practice round.
    expect(within(beside()).queryByText("Weekly Round 13")).not.toBeInTheDocument();
    first.unmount();
    // Not registered: whichever of the site's comes first, with the way to register.
    api.routes["GET /practice/demo/proctored-contests"] = () => ({ body: { contests: [card("open", "scheduled", "2026-10-28T14:30:00Z", null)] } });
    renderLearn();
    await day();
    expect(await within(beside()).findByRole("link", { name: "Register: Proctored open" })).toHaveAttribute("href", "/practice/demo/contest/open");
  });

  it("has the learner's initials in the top bar, on the menu that opens their profile", async () => {
    renderLearn();
    await waitFor(() => expect(screen.getByRole("button", { name: "More options" }).querySelector("span")).toHaveAttribute("data-face", "AS"));
    expect(screen.getByRole("button", { name: "More options" })).toHaveAttribute("title", "Aarav Sharma");
    await userEvent.click(screen.getByRole("button", { name: "More options" }));
    expect(within(screen.getByRole("menu")).getByRole("menuitem", { name: "Profile" })).toBeInTheDocument();
  });

  it("asks for a plan when there is none, and still shows the problem of the day", async () => {
    api.routes["GET /practice/demo/home"] = () => ({ body: { ...HOME, plan: null } });
    renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "No plan yet" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Make your plan" })).toHaveAttribute("href", "/practice/demo/plan");
    expect(screen.queryByRole("region", { name: "To do today" })).not.toBeInTheDocument();
    expect(screen.queryByText("2 days ahead")).not.toBeInTheDocument();
    expect(within(beside()).getByText("Koko eating bananas")).toBeInTheDocument();
    expect(within(beside()).queryByText("Prep done")).not.toBeInTheDocument();
  });

  it("says when the day's work is all done, and the pace when it is behind or a day off", async () => {
    const done = TODAY.map((x) => ({ ...x, done: true }));
    api.routes["GET /practice/demo/home"] = () => ({ body: { ...HOME, plan: { ...HOME.plan!, today: done, finishOn: "2026-12-21" } } });
    const first = renderLearn();
    expect(await screen.findByText("Today is done. Rest, or go one ahead.")).toBeInTheDocument();
    expect(screen.getByText("3 days behind")).toBeInTheDocument();
    first.unmount();

    api.routes["GET /practice/demo/home"] = () => ({ body: { ...HOME, frozenToday: true } });
    renderLearn();
    expect(await screen.findByText("Day off today")).toBeInTheDocument();
  });

  it("goes on with the sheet the learner is on when the day has no task left", async () => {
    api.routes["GET /practice/demo/home"] = () => ({ body: { ...HOME, plan: null, continue: { slug: "dsa", title: "DSA for placements", items: 40, done: 12, next: { kind: "lesson", slug: "heaps", title: "What a heap is" } } } });
    renderLearn();
    const now = await screen.findByRole("region", { name: "What a heap is" });
    expect(within(now).getByText("Next in DSA for placements")).toBeInTheDocument();
    expect(within(now).getByText("DSA for placements: 12 of 40 done")).toBeInTheDocument();
    expect(within(now).getByRole("link", { name: "Continue" })).toHaveAttribute("href", "/practice/demo/lessons/heaps");
  });

  it("speaks English only, whatever the app's language", async () => {
    // An earlier Learn kept Hinglish and the app's Hindi as choices; neither reaches Learn now (tracker row 142u).
    localStorage.setItem("parikshaa.learn.hinglish", "1");
    localStorage.setItem("parikshaa.language", "hi");
    renderLearn();
    await screen.findByRole("region", { name: "Pair with target sum" });
    expect(screen.getByText("Tuesday, 27 October")).toBeInTheDocument();
    expect(screen.getByText("4 left today, about 105 minutes.")).toBeInTheDocument();
    expect(screen.getByText("2 days ahead")).toBeInTheDocument();
    expect(screen.getByRole("main").closest("[lang]")).toHaveAttribute("lang", "en");
  });

  it("finds nothing with axe on the day, wide and on a phone", async () => {
    const { container, unmount } = renderLearn();
    await day();
    await screen.findByText("Wrong answer, 22 of 30 tests");
    await within(beside()).findByText("Weekly Round 13");
    expect(await violations(container)).toEqual([]);
    unmount();
    window.matchMedia = vi.fn((query: string) => ({ matches: query === "(max-width: 860px)" || query === "(max-width: 1180px)", media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
    const phone = renderLearn();
    await day();
    expect(await violations(phone.container)).toEqual([]);
  });
});

describe("Aaj's other states", () => {
  it("loads: the page's heading, and in words that it is on its way", async () => {
    api.routes["GET /practice/demo/home"] = () => new Promise(() => undefined);
    const { container } = renderLearn();
    expect(screen.getByRole("heading", { level: 1, name: "Today" })).toBeInTheDocument();
    expect(await screen.findByText(D.loading[0])).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("fails with what happened, a reference, and a retry that brings the day", async () => {
    let fail = true;
    api.routes["GET /practice/demo/home"] = () => (fail ? { status: 500, body: { error: "server_error" } } : { body: HOME });
    const { container } = renderLearn();
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("This did not load");
    expect(alert).toHaveTextContent("Nothing of yours is lost.");
    expect(alert).toHaveTextContent("Reference: server_error · 500");
    expect(await violations(container)).toEqual([]);
    fail = false;
    await userEvent.click(within(alert).getByRole("button", { name: "Try again" }));
    expect(await day()).toBeInTheDocument();
  });

  it("signed out, asks the learner to sign in, and asks the API for nothing of theirs", async () => {
    localStorage.removeItem(SESSION);
    const { container } = renderLearn();
    expect(screen.getByRole("heading", { level: 1, name: "Today" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Sign in to see your day" })).toBeInTheDocument();
    expect(within(screen.getByRole("main")).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/practice/demo/signin");
    expect(screen.queryByRole("complementary", { name: "Beside your day" })).not.toBeInTheDocument();
    const top = screen.getByRole("banner");
    expect(within(top).getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/practice/demo/signin");
    expect(within(top).getByRole("link", { name: "Join free" })).toHaveAttribute("href", "/practice/demo/signup");
    await act(async () => undefined);
    // Open to anyone: the contests, whether AI is on (its "Soon"), and the announcement (asked without a session).
    expect(api.calls.filter((c) => c.path !== "/practice/demo/contests" && c.path !== "/practice/demo/plus" && !(c.path === "/practice/demo/announcement" && c.auth === null))).toEqual([]);
    expect(await violations(container)).toEqual([]);
  });

  it("forgets a session the server no longer knows, and shows the signed-out page", async () => {
    api.routes["GET /practice/demo/home"] = () => ({ status: 401, body: { error: "unauthorized" } });
    api.routes["GET /practice/demo/me"] = () => ({ status: 401, body: { error: "unauthorized" } });
    renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "Sign in to see your day" })).toBeInTheDocument();
    expect(localStorage.getItem(SESSION)).toBeNull();
  });

  it("offline with nothing loaded, waits for the network; offline with the day loaded, keeps it under a banner", async () => {
    onlineManager.setOnline(false);
    const waiting = renderLearn();
    expect(await screen.findByText("This shows once the network is back.")).toBeInTheDocument();
    expect(api.calls.filter((c) => c.path === "/practice/demo/home")).toEqual([]);
    expect(await violations(waiting.container)).toEqual([]);
    waiting.unmount();

    onlineManager.setOnline(true);
    renderLearn();
    await day();
    act(() => void window.dispatchEvent(new Event("offline")));
    expect(await screen.findByText("You are offline.")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Pair with target sum" })).toBeInTheDocument();
    await waitFor(() => expect(screen.getByText("What is on the page stays; it updates when the network is back.")).toBeInTheDocument());
  });
});
