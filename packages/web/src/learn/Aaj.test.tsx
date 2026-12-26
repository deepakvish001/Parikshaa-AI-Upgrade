import { onlineManager } from "@tanstack/react-query";
import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { daysBetween, failing, greeting, greetingLine, istDay, longDay, nextContest, nextRegistered, taskScreen } from "./Aaj.tsx";
import { minutesToIstMidnight } from "./dash.ts";
import { CONTESTS, fakeApi, HOME, renderLearn, SESSION, SITE, TODAY, WRONG, type FakeApi } from "./fake-api.tsx";
import { leftText } from "./potd-card.tsx";
import { A, D, DB } from "./text.ts";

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
const en = (tri: readonly [string]) => tri[0];
const day = () => screen.findByRole("region", { name: "Pair with target sum" });
const rail = () => screen.getByRole("complementary", { name: "Beside the page" });

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState(null, "", `/practice/${SITE}`);
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: false, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  // Seven in the evening, the learner's own time: the greeting reads the device's clock.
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
  it("counts days, finds the day in India, greets by the hour", () => {
    expect(daysBetween("2026-09-20", "2026-10-27")).toBe(37);
    expect(daysBetween("2026-12-18", "2026-12-16")).toBe(-2);
    expect(istDay("2026-10-26T19:00:00.000Z")).toBe("2026-10-27");
    expect(istDay("2026-10-26T18:00:00.000Z")).toBe("2026-10-26");
    expect(greeting(0)).toBe(DB.lateNight);
    expect(greeting(4)).toBe(DB.lateNight);
    expect(greeting(5)).toBe(A.morning[0]);
    expect(greeting(9)).toBe(A.morning[0]);
    expect(greeting(14)).toBe(A.afternoon[0]);
    expect(greeting(19)).toBe(A.evening[0]);
    expect(greetingLine(2)).toBe(DB.lateNightSub);
    expect(greetingLine(9)).toBeNull();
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
  it("shows the learner's day: the date and plan day, the greeting, what is left, and the pace", async () => {
    renderLearn();
    await day();
    expect(screen.getByText("Tuesday, 27 October")).toHaveClass("ln-dated");
    expect(screen.getByText(/day 38 of 90/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Good evening, Aarav. 4 things left, about 105 min.");
    expect(screen.getByText("2 days ahead")).toBeInTheDocument();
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

  it("puts the first open task in front, with its wrong answer from the judge and the way to resume or ask why", async () => {
    renderLearn();
    const now = await day();
    expect(within(now).getByText("Now · task 2 of 5")).toBeInTheDocument();
    expect(within(now).getByText("30 min")).toBeInTheDocument();
    expect(await within(now).findByText("Wrong answer · 22 of 30 tests")).toBeInTheDocument();
    expect(within(now).getByText("Problem · Medium")).toBeInTheDocument();
    expect(within(now).getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/practice/demo/problems/pair-sum");
    expect(within(now).getByRole("progressbar", { name: "Today's tasks" })).toHaveAttribute("aria-valuetext", "1 of 5 done");
    await userEvent.click(within(now).getByRole("button", { name: "Ask why it fails" }));
    expect(screen.getByRole("complementary", { name: "Sahayak" })).toBeInTheDocument();
  });

  it("says start, with no question to ask, before anything is submitted", async () => {
    api.routes["GET /practice/demo/problems/pair-sum/submissions"] = () => ({ body: { submissions: [] } });
    renderLearn();
    const now = await day();
    expect(await within(now).findByRole("link", { name: "Start" })).toBeInTheDocument();
    expect(within(now).queryByRole("button", { name: "Ask why it fails" })).not.toBeInTheDocument();
    expect(within(now).queryByText(/Wrong answer/)).not.toBeInTheDocument();
  });

  it("lists the rest of today: done ones ticked, each open one a link to where it is done", async () => {
    renderLearn();
    await day();
    const then = screen.getByRole("region", { name: "Then" });
    expect(within(then).getByText("1 of 5 done")).toBeInTheDocument();
    const items = within(then).getAllByRole("listitem");
    expect(items.map((li) => li.querySelector("b")?.textContent)).toEqual(["Stack: the LIFO idea", "Valid brackets", "Revise: two pointers", "Update my resume"]);
    expect(within(items[0]!).getByRole("img", { name: "Done" })).toBeInTheDocument();
    expect(within(then).getByRole("link", { name: "Open: Valid brackets" })).toHaveAttribute("href", "/practice/demo/problems/valid-brackets");
    expect(within(then).getByRole("link", { name: "Open: Revise: two pointers" })).toHaveAttribute("href", "/practice/demo/revision");
    expect(within(then).getByRole("link", { name: "Open: Update my resume" })).toHaveAttribute("href", "/practice/demo/plan");
    expect(within(items[1]!).getByText("moved from 26 Oct")).toBeInTheDocument();
    expect(within(then).getByRole("link", { name: "Make lighter" })).toHaveAttribute("href", "/practice/demo/plan");
  });

  it("has the week and what is coming up beside it, from the targets, the streak, the problem of the day, the sprint and the contests", async () => {
    renderLearn();
    await day();
    const side = rail();
    expect(await within(side).findByRole("progressbar", { name: "Ready for Infosys" })).toHaveAttribute("aria-valuenow", "62");
    expect(within(side).getByText("31 of the 50 problems Infosys asked lately are solved.")).toBeInTheDocument();
    expect(within(side).getByText("12")).toBeInTheDocument();
    expect(within(side).getByText("1 days off left")).toBeInTheDocument();
    // The problem of the day is a card of its own (its screen is on in the full app), with the time left in India.
    const potd = within(side).getByRole("region", { name: "Problem of the day" });
    expect(within(potd).getByText("Koko eating bananas")).toBeInTheDocument();
    expect(within(potd).getByText("Medium")).toBeInTheDocument();
    // India's midnight is when a new one comes, whatever this device's zone.
    expect(within(potd).getByText(leftText(minutesToIstMidnight(Date.now())))).toBeInTheDocument();
    expect(within(potd).getByRole("link", { name: "Solve now: Koko eating bananas" })).toHaveAttribute("href", "/practice/demo/problems/koko");
    const ahead = within(side).getByRole("region", { name: "Coming up" });
    expect(within(ahead).queryByText(/Koko eating bananas/)).not.toBeInTheDocument();
    expect(within(ahead).getByRole("link", { name: "Revise: 6 revision cards due" })).toHaveAttribute("href", "/practice/demo/revision");
    expect(within(ahead).getByText("Sprint 2 test")).toBeInTheDocument();
    expect(within(ahead).getByText(/3 of 12 tasks done/)).toBeInTheDocument();
    expect(await within(ahead).findByText("Weekly Round 13")).toBeInTheDocument();
    // A practice contest's page is the practice site's: the contests screen lists the proctored ones.
    expect(within(ahead).getByRole("link", { name: "Open: Weekly Round 13" })).toHaveAttribute("href", "/practice/demo/contests/weekly-13");
    expect(within(ahead).queryByText("Weekly Round 14")).not.toBeInTheDocument();
    expect(within(ahead).queryByText("Weekly Round 12")).not.toBeInTheDocument();
    // What has no backend yet is not shown as if it were real (Kadam 3).
    const page = screen.getByRole("main");
    expect(within(page).queryByText(/Catch the AI/)).not.toBeInTheDocument();
    expect(within(page).queryByText(/Semester/)).not.toBeInTheDocument();
    expect(within(page).queryByRole("note")).not.toBeInTheDocument();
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
    renderLearn();
    await day();
    const ahead = within(rail()).getByRole("region", { name: "Coming up" });
    expect(await within(ahead).findByRole("link", { name: "Open: Proctored soon" })).toHaveAttribute("href", "/practice/demo/contest/soon");
    // One contest in the list: the registered one, not the practice round.
    expect(within(ahead).queryByText("Weekly Round 13")).not.toBeInTheDocument();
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
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/^Good evening, Aarav\.$/);
    expect(screen.getByRole("link", { name: "Make your plan" })).toHaveAttribute("href", "/practice/demo/plan");
    expect(screen.queryByRole("region", { name: "Then" })).not.toBeInTheDocument();
    expect(screen.queryByText("2 days ahead")).not.toBeInTheDocument();
    expect(within(rail()).getByText("Koko eating bananas")).toBeInTheDocument();
    expect(within(rail()).queryByText(/Sprint/)).not.toBeInTheDocument();
  });

  it("says when the day's work is all done, and the pace when it is behind or a day off", async () => {
    const done = TODAY.map((x) => ({ ...x, done: true }));
    api.routes["GET /practice/demo/home"] = () => ({ body: { ...HOME, plan: { ...HOME.plan!, today: done, finishOn: "2026-12-21" } } });
    const first = renderLearn();
    expect(await screen.findByRole("heading", { level: 2, name: "Today's work is done" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("All of today's work is done.");
    expect(screen.getByText("3 days behind")).toBeInTheDocument();
    first.unmount();

    api.routes["GET /practice/demo/home"] = () => ({ body: { ...HOME, frozenToday: true } });
    renderLearn();
    expect(await screen.findByText("Day off today")).toBeInTheDocument();
  });

  it("speaks English only, whatever the app's language, with the morning's greeting in the morning", async () => {
    vi.setSystemTime(new Date(2026, 9, 27, 9, 0));
    // An earlier Learn kept Hinglish and the app's Hindi as choices; neither reaches Learn now (tracker row 142u).
    localStorage.setItem("parikshaa.learn.hinglish", "1");
    localStorage.setItem("parikshaa.language", "hi");
    renderLearn();
    await screen.findByRole("region", { name: "Pair with target sum" });
    expect(screen.getByText("Tuesday, 27 October")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Good morning, Aarav. 4 things left, about 105 min.");
    expect(screen.getByText("2 days ahead")).toBeInTheDocument();
    expect(screen.getByRole("main").closest("[lang]")).toHaveAttribute("lang", "en");
  });

  it("finds nothing with axe on the day, wide and on a phone", async () => {
    const { container, unmount } = renderLearn();
    await day();
    await screen.findByText("Wrong answer · 22 of 30 tests");
    await within(rail()).findByText("Weekly Round 13");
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
    expect(screen.queryByRole("complementary", { name: "Beside the page" })).not.toBeInTheDocument();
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
