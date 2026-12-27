import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, type PlanDraft } from "@parikshaa/core/browser";
import { CHECK, fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { BAR, DASHBOARD, ESTIMATE, PLAN_TASKS, plannerTask, PLANS, REVIEW, SETUP, SPRINT } from "./fixtures-planner.ts";
import { duration } from "./planner-parts.tsx";
import { barsOf } from "./prep-list.tsx";
import { firstDraft, stepDone, subjectMinutes } from "./planner-wizard.tsx";
import { clock } from "./task-bar.tsx";

/**
 * The planner (TP3) against a fake of its API: the landing and its demo, the wizard's steps and what each saves, the
 * dashboard, a missed day, the whole plan, the home card and the task bar; off, signed out, failed; axe in each.
 */

const S = "/practice/demo";
const at = (path: string) => window.history.replaceState(null, "", `${S}${path}`);
const on = { features: ["planWizard", "taskBar"] } as const;
const show = () => renderLearn(undefined, on);

async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    // jsdom lays nothing out: colour and target size are the browser check's.
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
const sent = <T,>(method: string, path: string): T[] => api.calls.filter((c) => c.method === method && c.path === `${S}${path}`).map((c) => (c as { body?: unknown }).body as T);
const main = () => screen.getByRole("main");

// The planner's lazy chunks, loaded before the first page needs one: a busy machine takes longer than a query waits.
beforeAll(() => Promise.all([import("./LearnPlanner.tsx"), import("./LearnPlan.tsx"), import("./planner-landing.tsx"), import("./planner-card.tsx"), import("./planner-quiz.tsx"), import("./prep-page.tsx"), import("./prep-list.tsx"), import("./prep-switch.tsx")]), 60_000);

let api: FakeApi;
let still = true;
beforeEach(() => {
  still = true;
  localStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  // Reduced motion: the demo stands still and the last step does not wait.
  window.matchMedia = vi.fn((query: string) => ({ matches: still && query.includes("reduced-motion"), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-27T06:30:00Z"));
  api = fakeApi();
  api.routes[`POST ${S}/planner/review`] = () => ({ body: { subjects: REVIEW, companies: [], estimate: ESTIMATE } });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const withPlan = (plan: Partial<typeof DASHBOARD> = {}) => {
  api.routes[`GET ${S}/planner`] = () => ({ body: { mode: "sprints", plan: { ...DASHBOARD, ...plan } } });
};
const DRAFT: PlanDraft = {
  answers: { aim: "first-job", experience: "student" },
  template: "campus",
  codeLang: "cpp",
  deadline: "2027-01-25",
  subjects: [{ subject: "dsa", level: "basics" }],
  dailyMinutes: 120,
  weekendMinutes: 180,
  offDays: [],
  removed: [],
  onlyFits: false,
};
const withDraft = (draft: Partial<PlanDraft> = {}, step = "review") => {
  api.routes[`GET ${S}/planner/draft`] = () => ({ body: { draft: { id: "d1", step, draft: { ...DRAFT, ...draft }, savedAt: "2026-10-27T06:00:00Z" }, best: "campus", allowed: true } });
};

describe("the switch", () => {
  it("off, the plan's page is as it was, and nothing of the planner is asked for", async () => {
    api.routes[`GET ${S}/plan`] = () => ({ body: { plan: null } });
    at("/plan");
    renderLearn();
    expect(await screen.findByText("No plan yet")).toBeVisible();
    expect(api.calls.some((c) => c.path.includes("/planner"))).toBe(false);
  });

  it("on, a plan of before opens as it did, under its name, which leads to the others", async () => {
    api.routes[`GET ${S}/planner`] = () => ({ body: { mode: "track", plan: null } });
    api.routes[`GET ${S}/planner/plans`] = () => ({ body: { plans: [{ ...PLANS[0]!, name: "DSA", mode: "track" }] } });
    api.routes[`GET ${S}/plan`] = () => ({ body: { plan: null } });
    at("/plan");
    show();
    await userEvent.click(await screen.findByRole("button", { name: "DSA" }));
    expect(screen.getByRole("link", { name: "New prep" })).toHaveAttribute("href", `${S}/plan/new`);
    await waitFor(() => expect(api.calls.some((c) => c.path === `${S}/plan`)).toBe(true));
    // Brought over, it is the new board's.
    api.routes[`POST ${S}/planner/plans/campus/adopt`] = () => (withPlan(), { body: { ok: true } });
    await userEvent.click(screen.getByRole("button", { name: "Open it on the new board" }));
    expect(await screen.findByRole("progressbar", { name: "Prep done" })).toBeVisible();
  });
});

describe("the older questions", () => {
  it("lead to the planner while it is on, so they never put a one-track plan in the place of a running one", async () => {
    withPlan();
    at("/onboarding");
    show();
    expect(await screen.findByRole("heading", { level: 1, name: "Campus placement" })).toBeVisible();
    expect(window.location.pathname).toBe(`${S}/plan`);
  });
});

describe("the landing", () => {
  it("says what the planner does in the site's words, with the demo's steps as tabs, and leads to the wizard", async () => {
    at("/plan");
    const { container } = show();
    expect(await screen.findByRole("heading", { level: 1, name: SETUP.landing.headline })).toBeVisible();
    expect(screen.getByRole("link", { name: "Make my plan" })).toHaveAttribute("href", `${S}/plan/new`);
    const tabs = within(screen.getByRole("tablist", { name: "Steps of the planner" })).getAllByRole("tab");
    expect(tabs).toHaveLength(7);
    expect(await violations(container)).toEqual([]);
    tabs[0]!.focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(tabs[2]).toHaveFocus();
    expect(within(screen.getByRole("tabpanel", { name: "Week by week" })).getByText("Recursion and backtracking")).toBeVisible();
    expect(screen.getByText("Sample")).toBeVisible();
    // Still: nothing moves by itself, so nothing to pause.
    expect(screen.queryByRole("button", { name: /the demo/ })).toBeNull();
    // Below the floor, no number.
    expect(screen.queryByText(/plans made/)).toBeNull();
  });

  it("has no demo where the site shows none", async () => {
    api.routes[`GET ${S}/planner/setup`] = () => ({ body: { ...SETUP, landing: { ...SETUP.landing, demo: false } } });
    at("/plan");
    show();
    expect(await screen.findByRole("link", { name: "Make my plan" })).toBeVisible();
    expect(screen.queryByRole("tablist")).toBeNull();
  });

  it("plays by itself, with a way to stop it", async () => {
    still = false;
    at("/plan");
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Pause the demo" }));
    expect(screen.getByRole("button", { name: "Play the demo" })).toBeVisible();
  });

  it("signed out, shows the same and asks to sign in on the way in; a draft is gone on with", async () => {
    localStorage.removeItem(SESSION);
    at("/plan");
    const { unmount } = show();
    expect(await screen.findByRole("link", { name: "Make my plan" })).toHaveAttribute("href", `${S}/signin?next=plan%2Fnew`);
    unmount();
    localStorage.setItem(SESSION, "learner-token");
    withDraft();
    show();
    expect(await screen.findByRole("link", { name: "Continue your plan" })).toBeVisible();
  });

  it("failed, says so with a way to try again", async () => {
    api.routes[`GET ${S}/planner/setup`] = () => ({ status: 500, body: { error: "internal" } });
    at("/plan");
    show();
    expect(await screen.findByRole("alert")).toBeVisible();
    expect(screen.getByRole("button", { name: "Try again" })).toBeVisible();
  });
});

describe("the wizard", () => {
  it("goes from the questions to the subjects, saving each step", async () => {
    const user = userEvent.setup();
    at("/plan/new");
    const { container } = show();
    expect(await screen.findByRole("heading", { level: 1, name: "About you" })).toBeVisible();
    await waitFor(() => expect(window.location.pathname).toBe(`${S}/plan/new/about`));
    expect(screen.getByText("Step 1 of 6")).toBeVisible();
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: "My first job" }));
    await user.click(screen.getByRole("radio", { name: "Still studying" }));
    await user.click(screen.getByRole("radio", { name: "C++" }));
    expect(await violations(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Continue" }));

    const goal = await screen.findByRole("radio", { name: /Campus placement/ });
    expect(screen.getByRole("heading", { level: 1, name: "Your goal" })).toBeVisible();
    expect(main()).toHaveFocus(); // the shell moves it, as between any two pages
    expect(sent<{ step: string; draft: PlanDraft }>("PUT", "/planner/draft").at(-1)).toMatchObject({ step: "goal", draft: { answers: { aim: "first-job", experience: "student" }, codeLang: "cpp" } });
    expect(screen.getByText("Best match")).toBeVisible();
    expect(screen.getByText("Draft saved")).toBeVisible();
    expect(await violations(container)).toEqual([]);
    await user.click(goal);
    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(await screen.findByRole("radio", { name: /I know a language/ })).toBeChecked();
    expect(screen.getByText("Est. 50h")).toBeVisible();
    // Another subject, whose one level is taken; the ticked one can go, and then nothing is left to go on with.
    await user.click(screen.getByRole("checkbox", { name: /SQL/ }));
    // One level is no question: how long it takes, with nothing to choose.
    expect(screen.queryByRole("radio", { name: /From the start/ })).toBeNull();
    expect(screen.getByText("Est. 10h")).toBeVisible();
    expect(screen.getAllByRole("group", { name: "Where do you want to start?" })).toHaveLength(1);
    await waitFor(() => expect(sent<{ draft: PlanDraft }>("PUT", "/planner/draft").at(-1)!.draft.subjects).toContainEqual({ subject: "sql", level: "full" }));
    expect(await violations(container)).toEqual([]);
    await user.click(screen.getByRole("checkbox", { name: /SQL/ }));
    await user.click(screen.getByRole("checkbox", { name: /Data structures/ }));
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    await user.click(screen.getByRole("checkbox", { name: /Data structures/ }));
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled(); // its level is not chosen yet
    await user.click(screen.getByRole("radio", { name: /New to coding/ }));
    await user.click(screen.getByRole("button", { name: "Continue" }));

    await user.click(await screen.findByRole("checkbox", { name: "Sunday" }));
    const daily = screen.getByRole("group", { name: "Time on a study day" });
    await user.type(within(daily).getByRole("spinbutton"), "45");
    expect(screen.getByText(/a week\. A fifth/)).toHaveTextContent("6h 45m a week"); // five weekdays of 45m, Saturday 3h
    expect(await violations(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Continue" }));
    await screen.findByRole("heading", { level: 1, name: "What you know already" });
    expect(sent<{ draft: PlanDraft }>("PUT", "/planner/draft").at(-1)!.draft).toMatchObject({ template: "campus", deadline: "2027-01-25", subjects: [{ subject: "dsa", level: "zero" }], dailyMinutes: 45, weekendMinutes: 180, offDays: [0] });
  });

  it("opens where the draft was left, and no step before its turn", async () => {
    withDraft({}, "hours");
    at("/plan/new");
    const { unmount } = show();
    expect(await screen.findByRole("heading", { level: 1, name: "Your week" })).toBeVisible();
    unmount();
    withDraft({ deadline: null }, "review");
    at("/plan/new/review");
    show();
    expect(await screen.findByRole("heading", { level: 1, name: "Your goal" })).toBeVisible();
  });

  it("takes out what the learner knows, and shows it in the review, to put back", async () => {
    const user = userEvent.setup();
    withDraft();
    at("/plan/new/known");
    const { container } = show();
    const known = await screen.findByRole("checkbox", { name: /Two pointers/ });
    expect(screen.getByText("2h 15m of study in all.")).toBeVisible();
    await user.click(known);
    expect(screen.getByText("1h 15m of study in all.")).toBeVisible();
    expect(await violations(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Continue" }));

    await user.click(await screen.findByRole("button", { name: /Array techniques/ }));
    await user.click(screen.getByRole("button", { name: /Prefix sums/, expanded: false }));
    await user.click(screen.getByRole("button", { name: "Remove: Range sum" }));
    expect(screen.getByText("35m of study in all.")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Put back: Two pointers" }));
    expect(screen.getByText("1h 35m of study in all.")).toBeVisible();
    expect(await violations(container)).toEqual([]);
    await waitFor(() => expect(sent<{ draft: PlanDraft }>("PUT", "/planner/draft").at(-1)!.draft.removed).toEqual(["problem:range-sum"]), { timeout: 3000 });
  });

  it("shows the target companies' problems that found room, each to take out and put back, in the reading language", async () => {
    const user = userEvent.setup();
    localStorage.setItem("parikshaa.learn.text", "hi-Latn");
    const item = (slug: string, title: string, askedBy: string[]) => ({ key: `problem:${slug}`, title, kind: "problem" as const, minutes: 20, difficulty: "easy" as const, askedBy });
    const offered = [item("pairs", "Jodi dhoondo", ["Acme", "Beta", "Coral"]), item("coins", "Coins", ["Beta"]), item("range-sum", "Range sum", ["Acme"])];
    api.routes[`POST ${S}/planner/review`] = (url) => {
      const { draft, tree } = api.calls.at(-1)!.body as { draft: PlanDraft; tree: boolean };
      return { body: { subjects: REVIEW, companies: tree && url.searchParams.get("textLang") === "hi-Latn" ? offered : null, estimate: { ...ESTIMATE, companies: ["problem:pairs", "problem:coins"].filter((k) => !draft.removed.includes(k)) } } };
    };
    withDraft();
    at("/plan/new/review");
    const { container } = show();
    const part = await screen.findByRole("region", { name: "Problems of your target companies" });
    expect(within(part).getAllByRole("listitem").map((li) => li.textContent)).toEqual(["Jodi dhoondo Asked at Acme, Beta and 1 more20m", "Coins Asked at Beta20m"]);
    // The plan's own two and a quarter hours, and their forty minutes.
    expect(screen.getByText("2h 55m of study in all.")).toBeVisible();
    expect(await violations(container)).toEqual([]);
    await user.click(within(part).getByRole("button", { name: "Remove: Coins" }));
    await waitFor(() => expect(sent<{ draft: PlanDraft }>("PUT", "/planner/draft").at(-1)!.draft.removed).toEqual(["problem:coins"]), { timeout: 3000 });
    expect(await within(part).findByRole("button", { name: "Put back: Coins" })).toBeVisible();
    expect(within(part).getByRole("link", { name: "Choose companies" })).toHaveAttribute("href", `${S}/companies`);
  });

  it("says when the companies' problems have no room, when there are none, and nothing where the site leaves them out", async () => {
    api.routes[`POST ${S}/planner/review`] = () => ({ body: { subjects: REVIEW, companies: [{ key: "problem:pairs", title: "Pairs", kind: "problem", minutes: 20, difficulty: "easy", askedBy: ["Acme"] }], estimate: ESTIMATE } });
    withDraft();
    at("/plan/new/review");
    const first = show();
    expect(await screen.findByText("There is no room for them before your finish date.")).toBeVisible();
    first.unmount();
    api.routes[`POST ${S}/planner/review`] = () => ({ body: { subjects: REVIEW, companies: [], estimate: ESTIMATE } });
    const second = show();
    expect(await screen.findByText(/There are none to add yet/)).toBeVisible();
    second.unmount();
    api.routes[`GET ${S}/planner/setup`] = () => ({ body: { ...SETUP, companies: false } });
    show();
    await screen.findByText("2h 15m of study in all.");
    expect(screen.queryByRole("region", { name: "Problems of your target companies" })).toBeNull();
  });

  it("late, offers more a day, a later date, or only what fits", async () => {
    const user = userEvent.setup();
    api.routes[`POST ${S}/planner/review`] = () => ({ body: { subjects: REVIEW, companies: [], estimate: { ...ESTIMATE, fits: false, finishOn: "2027-03-01", minutesToFit: 150, tasksThatFit: 2 } } });
    withDraft();
    at("/plan/new/review");
    show();
    expect(await screen.findByRole("heading", { name: "This ends after your date, 25 Jan 2027" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Study 2h 30m a day" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Move my date to 1 Mar 2027" })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Plan only what fits, 2 tasks" }));
    await waitFor(() => expect(sent<{ draft: PlanDraft; tree: boolean }>("POST", "/planner/review").some((b) => b.draft.onlyFits)).toBe(true), { timeout: 3000 });
    expect(await screen.findByRole("button", { name: "Plan all of it again" })).toBeVisible();
  });

  it("closed at once after a choice, keeps the choice; deleted, keeps nothing", async () => {
    const user = userEvent.setup();
    withDraft({}, "hours");
    at("/plan/new/hours");
    show();
    await user.click(await screen.findByRole("checkbox", { name: "Sunday" }));
    await user.click(screen.getByRole("link", { name: "Close" }));
    await waitFor(() => expect(sent<{ step: string; draft: PlanDraft }>("PUT", "/planner/draft")).toMatchObject([{ step: "hours", draft: { offDays: [0] } }]));
    await user.click(await screen.findByRole("link", { name: "Continue your plan" }));
    await user.click(await screen.findByRole("checkbox", { name: "Monday" }));
    await user.click(screen.getByRole("button", { name: "Delete this draft" }));
    await waitFor(() => expect(window.location.pathname).toBe(`${S}/plan`));
    expect(sent("PUT", "/planner/draft")).toHaveLength(1);
  });

  it("goes on at a press of Continue while the last choice is still being saved, the saves in their order", async () => {
    const user = userEvent.setup();
    withDraft({}, "hours");
    const answers: (() => void)[] = [];
    api.routes[`PUT ${S}/planner/draft`] = () => new Promise((answer) => answers.push(() => answer({ body: { id: "d1", best: "campus" } })));
    at("/plan/new/hours");
    show();
    await user.click(await screen.findByRole("checkbox", { name: "Sunday" }));
    // Its own save, a moment after the choice, takes no press away.
    expect(await screen.findByText("Saving…", undefined, { timeout: 3000 })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Continue" }));
    const steps = () => sent<{ step: string }>("PUT", "/planner/draft").map((b) => b.step);
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    expect(steps()).toEqual(["hours"]);
    act(() => answers[0]!());
    await waitFor(() => expect(steps()).toEqual(["hours", "known"]));
    act(() => answers[1]!());
    expect(await screen.findByRole("heading", { level: 1, name: "What you know already" })).toBeVisible();
  });

  it("asks for the titles in the reading language", async () => {
    localStorage.setItem("parikshaa.learn.text", "hi-Latn");
    const asked: (string | null)[] = [];
    api.routes[`POST ${S}/planner/review`] = (url) => (asked.push(url.searchParams.get("textLang")), { body: { subjects: REVIEW, companies: [], estimate: ESTIMATE } });
    withDraft();
    at("/plan/new/review");
    show();
    await screen.findByText("2h 15m of study in all.");
    expect(asked).toContain("hi-Latn");
  });

  it("makes the plan once and says it is ready; the browser's Back does not offer to make it again", async () => {
    const user = userEvent.setup();
    withDraft();
    api.routes[`POST ${S}/planner`] = () => ({ status: 201, body: { plan: DASHBOARD } });
    at("/plan/new/review");
    const { container } = show();
    await user.click(await screen.findByRole("button", { name: "Make this plan" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Your plan is made" })).toHaveFocus();
    expect(sent("POST", "/planner")).toEqual([{ draft: "d1" }]);
    expect(screen.getByText("83 days")).toBeVisible();
    expect(await violations(container)).toEqual([]);
    // The review gave its place in the history to this page, and the draft is gone from the copy kept here.
    act(() => window.history.back());
    await waitFor(() => expect(screen.queryByRole("heading", { name: "Your plan is made" })).toBeNull());
    expect(screen.queryByRole("button", { name: "Make this plan" })).toBeNull();
    act(() => window.history.forward());
    withPlan();
    expect(await screen.findByRole("heading", { level: 1, name: "Campus placement" })).toBeVisible();
    expect(sent("POST", "/planner")).toHaveLength(1);
  });

  it("goes to the plan from there", async () => {
    const user = userEvent.setup();
    withDraft();
    api.routes[`POST ${S}/planner`] = () => ({ status: 201, body: { plan: DASHBOARD } });
    at("/plan/new/review");
    show();
    await user.click(await screen.findByRole("button", { name: "Make this plan" }));
    await screen.findByRole("heading", { level: 1, name: "Your plan is made" });
    withPlan();
    await user.click(screen.getByRole("button", { name: "Open my plan" }));
    expect(await screen.findByRole("progressbar", { name: "Prep done" })).toBeVisible();
  });

  it("says why a plan was not made, in the server's words", async () => {
    withDraft();
    api.routes[`POST ${S}/planner`] = () => ({ status: 422, body: { error: "invalid", message: "Nothing is left to plan" } });
    at("/plan/new/review");
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Make this plan" }));
    expect(await screen.findByText("Nothing is left to plan")).toBeVisible();
    expect(screen.getByRole("link", { name: "Back to the review" })).toBeVisible();
  });

  it("keeps what was chosen when a save fails, and offers to save again; a draft can be discarded", async () => {
    const user = userEvent.setup();
    withDraft({}, "hours");
    api.routes[`PUT ${S}/planner/draft`] = () => ({ status: 500, body: { error: "internal" } });
    at("/plan/new/hours");
    show();
    await user.click(await screen.findByRole("checkbox", { name: "Sunday" }));
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(await screen.findByText("Not saved yet")).toBeVisible();
    expect(screen.getByRole("checkbox", { name: "Sunday" })).toBeChecked();
    await user.click(screen.getByRole("button", { name: "Delete this draft" }));
    await waitFor(() => expect(sent("DELETE", "/planner/draft")).toHaveLength(1));
    await waitFor(() => expect(window.location.pathname).toBe(`${S}/plan`));
  });

  it("says the last changes are not saved, and offers Reload, when the host checks the browser first", async () => {
    const user = userEvent.setup();
    withDraft({}, "hours");
    api.routes[`PUT ${S}/planner/draft`] = () => CHECK;
    at("/plan/new/hours");
    show();
    await user.click(await screen.findByRole("checkbox", { name: "Sunday" }));
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Your last changes are not saved yet");
    expect(screen.getByRole("button", { name: "Reload" })).toBeVisible();
    expect(screen.queryByRole("button", { name: "Save again" })).toBeNull();
    expect(screen.getByRole("checkbox", { name: "Sunday" })).toBeChecked();
  });

  it("asks to sign in, and says when a plan needs Plus or there is nothing to plan", async () => {
    localStorage.removeItem(SESSION);
    at("/plan/new/about");
    const { unmount } = show();
    expect(await screen.findByText("Sign in to make your plan")).toBeVisible();
    unmount();
    localStorage.setItem(SESSION, "learner-token");
    api.routes[`GET ${S}/planner/draft`] = () => ({ body: { draft: null, best: null, allowed: false } });
    const second = show();
    expect(await screen.findByText("A study plan comes with Plus")).toBeVisible();
    second.unmount();
    api.routes[`GET ${S}/planner/draft`] = () => ({ body: { draft: null, best: null, allowed: true } });
    api.routes[`GET ${S}/planner/setup`] = () => ({ body: { ...SETUP, subjects: [], templates: [] } });
    show();
    expect(await screen.findByText("Plans are on their way")).toBeVisible();
    expect(screen.getByRole("heading", { level: 1, name: "Make a plan" })).toBeVisible();
  });

  it("knows when a step has what it needs", () => {
    const draft = firstDraft(SETUP);
    expect(draft.subjects).toEqual([{ subject: "dsa", level: "" }]);
    expect(stepDone("about", draft, SETUP, "2026-10-27")).toBe(false);
    expect(stepDone("goal", { ...draft, deadline: "2026-10-30" }, SETUP, "2026-10-27")).toBe(false);
    expect(stepDone("goal", { ...draft, deadline: "2026-11-02" }, SETUP, "2026-10-27")).toBe(true);
    expect(stepDone("subjects", draft, SETUP, "2026-10-27")).toBe(false);
    expect(subjectMinutes(REVIEW[0]!, new Set(["module:dsa:s1-m1", "problem:range-sum"]))).toBe(60);
    expect([duration(45), duration(120), duration(4325)]).toEqual(["45m", "2h", "72h 5m"]);
  });
});

describe("the open prep", () => {
  const day = (text: string) => screen.getAllByRole("listitem").find((li) => li.getAttribute("aria-label") === text)!;

  it("shows how much is done, its weeks, and each day's tasks: open ones as cards, done ones as rows", async () => {
    withPlan({ spans: [{ from: "2026-10-29", to: "2026-10-29", minutes: 0, kind: "off", reason: "Going home" }] });
    at("/plan");
    const { container } = show();
    expect(await screen.findByRole("heading", { level: 1, name: "Campus placement" })).toBeVisible();
    expect(screen.getByRole("progressbar", { name: "Prep done" })).toHaveAttribute("aria-valuenow", "31");
    expect(screen.getByText("21 of 66 done")).toBeVisible();
    expect(screen.getByText("On track")).toBeVisible();
    const weeks = await screen.findByRole("navigation", { name: "Weeks of this prep" });
    expect(within(weeks).getAllByRole("button").map((x) => [x.textContent, x.getAttribute("aria-pressed")])).toEqual([["Week 11/119 Oct to 25 Oct", "false"], ["Week 21/4This week", "true"]]);
    const today = day("Tue, 27 Oct");
    expect(today).toHaveAttribute("aria-current", "date");
    expect(within(today).getByRole("link", { name: "Range sum" })).toHaveAttribute("href", `${S}/problems/range-sum`);
    expect(within(today).getByRole("checkbox", { name: "Done: Prefix sums: the idea" })).toBeChecked();
    // The lesson of its topic, from the prep itself; a card that is done has no buttons.
    expect(within(today).getByRole("link", { name: "Lesson for Range sum" })).toHaveAttribute("href", `${S}/lessons/prefix-sums`);
    expect(within(today).getAllByRole("button", { name: /to another day$/ })).toHaveLength(2);
    expect(day("Thu, 29 Oct")).toHaveTextContent("Going home");
    expect(day("Fri, 30 Oct")).toHaveTextContent("Free");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(weeks).getByRole("button", { name: /^Week 1/ }));
    expect(screen.getByRole("heading", { level: 2, name: /^Week 1/ })).toBeVisible();
    expect(screen.getByRole("link", { name: "The first one" })).toBeVisible();
    api.routes[`PUT ${S}/plan/tasks/range-sum`] = () => ({ body: { ok: true } });
    await userEvent.click(screen.getByRole("checkbox", { name: "Done: Range sum" }));
    await waitFor(() => expect(sent("PUT", "/plan/tasks/range-sum")).toEqual([{ done: true }]));
  });

  it("finds by words, level, status and what is saved, on the board and in the sheet, and keeps the view", async () => {
    const user = userEvent.setup();
    withPlan();
    api.routes[`GET ${S}/lists`] = () => ({ body: { lists: [{ name: "Bookmarks", solved: 0, problems: [{ slug: "window", title: "Longest window", difficulty: "medium", solved: false }] }] } });
    api.routes[`DELETE ${S}/lists/Bookmarks/window`] = () => ({ body: { ok: true } });
    at("/plan");
    const { unmount } = show();
    await user.click(await screen.findByRole("radio", { name: "Sheet" }));
    const topics = screen.getByRole("region", { name: "Topics of this prep" });
    expect(within(topics).getAllByRole("heading", { level: 2 }).map((h) => h.textContent)).toEqual(["Arrays", "Prefix sums", "Two pointers"]);
    // The topic work goes on in is open; another opens in its place.
    expect(within(screen.getByRole("table", { name: "Prefix sums" })).getByRole("link", { name: "Editorial of Range sum" })).toHaveAttribute("href", `${S}/problems/range-sum/editorial`);
    await user.click(within(topics).getByRole("button", { name: "Two pointers" }));
    expect(screen.queryByRole("table", { name: "Prefix sums" })).toBeNull();
    await user.selectOptions(screen.getByRole("combobox", { name: "Level" }), "hard");
    expect(await screen.findByRole("heading", { name: "1 match" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Widest container" })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Clear" }));
    await user.click(screen.getByRole("button", { name: "Saved 1" }));
    expect(screen.getByRole("button", { name: "Save Longest window" })).toHaveAttribute("aria-pressed", "true");
    await user.click(screen.getByRole("button", { name: "Save Longest window" }));
    await waitFor(() => expect(sent("DELETE", "/lists/Bookmarks/window")).toHaveLength(1));
    await user.type(screen.getByRole("searchbox", { name: "Search this prep" }), "nothing like it");
    expect(screen.getByText("Nothing matches.")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Clear the filters" }));
    await user.click(screen.getByRole("button", { name: "Columns" }));
    await user.click(screen.getByRole("checkbox", { name: "Time" }));
    expect(screen.queryByRole("columnheader", { name: "Time" })).toBeNull();
    unmount();
    show();
    expect(await screen.findByRole("region", { name: "Topics of this prep" })).toBeVisible();
    expect(screen.queryByRole("columnheader", { name: "Time" })).toBeNull();
  });

  it("moves a task to another day, dragged or from its button, and says when it could not", async () => {
    const user = userEvent.setup();
    withPlan();
    api.routes[`POST ${S}/planner/tasks/range-sum/move`] = () => ({ body: { day: "2026-10-30", finishOn: "2027-01-10" } });
    at("/plan");
    show();
    await user.click(await screen.findByRole("button", { name: "Move Range sum to another day" }));
    const dialog = screen.getByRole("dialog", { name: "Move to another day" });
    expect(within(dialog).getByRole("button", { name: /^Today 27/ })).toHaveAttribute("aria-pressed", "true");
    expect(await violations(dialog)).toEqual([]);
    await user.click(within(dialog).getByRole("button", { name: /^Fri 30/ }));
    await waitFor(() => expect(sent("POST", "/planner/tasks/range-sum/move")).toEqual([{ day: "2026-10-30" }]));
    expect(await screen.findByText("Moved to Fri, 30 Oct")).toBeVisible();

    // Dragged on to a day to come it goes there; a day gone by takes nothing.
    const held = new Map<string, string>();
    const dataTransfer = { setData: (k: string, v: string) => held.set(k, v), getData: (k: string) => held.get(k) ?? "", get types() { return [...held.keys()]; }, effectAllowed: "", dropEffect: "" };
    const card = (await screen.findByRole("link", { name: "Range sum" })).closest("article")!;
    fireEvent.dragStart(card, { dataTransfer });
    fireEvent.drop(day("Mon, 26 Oct"), { dataTransfer });
    fireEvent.dragOver(day("Sat, 31 Oct"), { dataTransfer });
    api.routes[`POST ${S}/planner/tasks/range-sum/move`] = () => ({ status: 422, body: { error: "invalid", message: "This is done already, so it stays on its day" } });
    fireEvent.drop(day("Sat, 31 Oct"), { dataTransfer });
    expect(await screen.findByRole("alert")).toHaveTextContent("This is done already");
    expect(sent("POST", "/planner/tasks/range-sum/move")).toEqual([{ day: "2026-10-30" }, { day: "2026-10-31" }]);
  });

  it("is adjusted with the outcome shown first: some days off, or each day's own time", async () => {
    const user = userEvent.setup();
    withPlan();
    at("/plan");
    show();
    await user.click(await screen.findByRole("button", { name: "Adjust" }));
    const dialog = screen.getByRole("dialog", { name: "Adjust my prep" });
    expect(await within(dialog).findByText(/move to a new day/, undefined, { timeout: 3000 })).toHaveTextContent("27 tasks move to a new day");
    expect(dialog).toHaveTextContent("Your last day: 10 Jan to 12 Jan");
    expect(await violations(dialog)).toEqual([]);
    await user.click(within(dialog).getByRole("button", { name: /^Exams/ }));
    await user.type(within(dialog).getByRole("textbox", { name: "Reason, if you like" }), "Semester exams");
    await user.click(within(dialog).getByRole("button", { name: /^Keep my last day/ }));
    await user.click(within(dialog).getByRole("button", { name: "Update my prep" }));
    expect(await screen.findByText("Your prep is updated. 27 tasks moved.")).toBeVisible();
    expect(sent("POST", "/planner/adjust").filter((b) => (b as { preview: boolean }).preview === false)).toEqual([{ plan: "campus", span: { from: "2026-10-30", to: "2026-11-01", minutes: 15, kind: "exam", reason: "Semester exams" }, fit: "keep", preview: false }]);

    await user.click(screen.getByRole("button", { name: "Adjust" }));
    const again = screen.getByRole("dialog", { name: "Adjust my prep" });
    await user.click(within(again).getByRole("button", { name: /^Daily time/ }));
    await user.click(within(again).getByRole("button", { name: "A different time for each day" }));
    await user.click(within(again).getByRole("button", { name: "Monday: 15 minutes more" }));
    api.routes[`POST ${S}/planner/adjust`] = () => ({ status: 422, body: { error: "invalid", message: "This does not fit before your last day" } });
    await user.click(within(again).getByRole("button", { name: "Update my prep" }));
    expect(await within(again).findByText("This does not fit before your last day")).toBeVisible();
    expect(sent("POST", "/planner/adjust").at(-1)).toEqual({ plan: "campus", dayMinutes: [180, 135, 120, 120, 120, 120, 180], fit: "move", preview: false });
  });

  it("has a history of what changed it, whose latest change can be taken back", async () => {
    const user = userEvent.setup();
    withPlan();
    api.routes[`POST ${S}/planner/history/undo`] = () => ({ body: { ok: true } });
    at("/plan");
    show();
    await user.click(await screen.findByRole("button", { name: "History" }));
    const dialog = screen.getByRole("dialog", { name: "History" });
    expect((await within(dialog).findAllByRole("listitem")).map((li) => li.textContent)).toEqual(["Going home26 Oct29 Oct, no practice12 tasks moved, last day 10 JanUndo this change", "Moved a task22 OctRange sum, to Tue, 27 Oct1 task moved, last day stayed 9 Jan", "Prep made20 Oct66 tasks, for 18 Jan"]);
    expect(await violations(dialog)).toEqual([]);
    await user.click(within(dialog).getByRole("button", { name: "Undo this change" }));
    expect(await screen.findByText("That change is undone.")).toBeVisible();
    expect(sent("POST", "/planner/history/undo")).toEqual([{ change: "h2" }]);
  });

  it("keeps a note on a task, and takes a task of the learner's own", async () => {
    const user = userEvent.setup();
    withPlan();
    api.routes[`GET ${S}/notes/problem/range-sum`] = () => ({ body: { kind: "problem", ref: "range-sum", title: "Range sum", body: "Old", updatedAt: null } });
    api.routes[`PUT ${S}/notes/problem/range-sum`] = () => ({ body: { kind: "problem", ref: "range-sum", title: "Range sum", body: "Old, and new", updatedAt: null } });
    api.routes[`POST ${S}/plan/tasks`] = () => ({ status: 201, body: { ok: true } });
    at("/plan");
    show();
    await user.click(await screen.findByRole("button", { name: "Add a note on Range sum" }));
    await user.type(await screen.findByRole("textbox", { name: "Your note on Range sum" }), ", and new");
    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(sent("PUT", "/notes/problem/range-sum")).toEqual([{ body: "Old, and new" }]));
    await user.click(within(main()).getByRole("button", { name: "+ Add a task" }));
    await user.type(screen.getByRole("textbox", { name: "Task" }), "Read my notes");
    await user.click(screen.getByRole("button", { name: "Add" }));
    await waitFor(() => expect(sent("POST", "/plan/tasks")).toEqual([{ title: "Read my notes", estMinutes: 30, day: "2026-10-27" }]));
  });

  it("after missed days, offers to move them ahead with the outcome first, or a break within the site's rules", async () => {
    const user = userEvent.setup();
    withPlan({ missedTotal: 2, onTrack: false });
    api.routes[`POST ${S}/planner/adjust`] = () => ({ body: { was: "2027-01-10", finishOn: "2027-01-10", moved: 2, added: 2, shifted: 2, moreMinutes: 0 } });
    api.routes[`POST ${S}/planner/break`] = () => ({ body: { was: "2027-01-10", finishOn: "2027-01-15", moved: 2, added: 0, shifted: 2, moreMinutes: 0 } });
    at("/plan");
    const { unmount } = show();
    const note = await screen.findByRole("region", { name: "2 tasks were missed" });
    expect(screen.queryByText("On track")).toBeNull();
    await user.click(within(note).getByRole("button", { name: "Move them ahead" }));
    const adjust = screen.getByRole("dialog", { name: "Adjust my prep" });
    expect(await within(adjust).findByText(/It takes in 2 problems asked at your target companies/, undefined, { timeout: 3000 })).toBeVisible();
    expect(adjust).toHaveTextContent("Your last day stays 10 Jan");
    await user.click(within(adjust).getByRole("button", { name: "Cancel" }));
    await user.click(within(note).getByRole("button", { name: "Take a break" }));
    const dialog = screen.getByRole("dialog", { name: "Take a break" });
    await user.click(within(dialog).getByRole("button", { name: "5 days" }));
    expect(dialog).toHaveTextContent("A break does not keep your streak.");
    expect(within(dialog).getByRole("status")).toHaveTextContent("Back on Sun, 1 Nov. 3 breaks left in this prep.");
    expect(await violations(dialog)).toEqual([]);
    await user.click(within(dialog).getByRole("button", { name: "Take a break" }));
    await waitFor(() => expect(sent("POST", "/planner/break")).toEqual([{ days: 5, preview: false }]));
    unmount();
    withPlan({ onBreak: { from: "2026-10-27", to: "2026-10-31" }, today: { ...DASHBOARD.today, tasks: [] } });
    api.routes[`DELETE ${S}/planner/break`] = () => ({ body: { was: "2027-01-15", finishOn: "2027-01-10", moved: 0, added: 0, shifted: 0, moreMinutes: 0 } });
    show();
    expect(await screen.findByRole("heading", { name: "You are on a break until Sat, 31 Oct" })).toBeVisible();
    // The days laid out for later wait: there is nothing to adjust until the learner is back.
    expect(screen.queryByRole("button", { name: "Adjust" })).toBeNull();
    await user.click(screen.getByRole("button", { name: "Resume now" }));
    await waitFor(() => expect(sent("DELETE", "/planner/break")).toHaveLength(1));
  });

  it("gives no break where the site gives none, and is finished when everything is done", async () => {
    withPlan({ missedTotal: 1, breaks: { on: false, left: 3, maxDays: 14 } });
    at("/plan");
    const { unmount } = show();
    expect(await screen.findByRole("button", { name: "Move them ahead" })).toBeVisible();
    expect(screen.queryByRole("button", { name: "Take a break" })).toBeNull();
    unmount();
    withPlan({ finished: true, next: null });
    show();
    expect(await screen.findByText("Finished")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Adjust" })).toBeNull();
    expect(screen.getByRole("link", { name: "New prep" })).toHaveAttribute("href", `${S}/plan/new`);
  });

  it("shows its cards by status, late ones first", async () => {
    withPlan();
    api.routes[`GET ${S}/planner/tasks`] = () => ({ body: { plan: "campus", today: "2026-10-27", tasks: [plannerTask("old", "An old one", { day: "2026-10-26" }), ...PLAN_TASKS] } });
    at("/plan");
    show();
    await userEvent.click(await screen.findByRole("radio", { name: "Status" }));
    expect(["Late", "Today", "Coming up", "Done"].map((name) => within(screen.getByRole("region", { name })).getAllByRole("link").filter((a) => !a.getAttribute("aria-label")).map((a) => a.textContent))).toEqual([["An old one"], ["Prefix sums: the idea", "Range sum", "Widest container"], ["Longest window"], ["The first one"]]);
  });
});

describe("several preps", () => {
  const withPlans = () => {
    withPlan();
    api.routes[`GET ${S}/planner/plans`] = () => ({ body: { plans: PLANS } });
  };

  it("are behind the open one's name: another opens in its place", async () => {
    const user = userEvent.setup();
    withPlans();
    api.routes[`POST ${S}/planner/plans/gate/open`] = () => ({ body: { ok: true } });
    at("/plan");
    show();
    const name = await screen.findByRole("button", { name: "Campus placement" });
    await user.click(name);
    const menu = screen.getByRole("group", { name: "My preps" });
    expect(await within(menu).findByRole("button", { name: /^Campus placement/ })).toHaveAttribute("aria-current", "true");
    expect(within(menu).getByRole("link", { name: "All my preps" })).toHaveAttribute("href", `${S}/plan/all`);
    await user.keyboard("{Escape}");
    expect(name).toHaveFocus();
    expect(screen.queryByRole("group", { name: "My preps" })).toBeNull();
    await user.click(name);
    await user.click(await screen.findByRole("button", { name: /^GATE CS/ }));
    await waitFor(() => expect(sent("POST", "/planner/plans/gate/open")).toHaveLength(1));
    await waitFor(() => expect(screen.queryByRole("group", { name: "My preps" })).toBeNull());
  });

  it("have a page of their own: opened, renamed, deleted", async () => {
    const user = userEvent.setup();
    withPlans();
    api.routes[`POST ${S}/planner/plans/gate/open`] = () => ({ body: { ok: true } });
    api.routes[`PATCH ${S}/planner/plans/gate`] = () => ({ body: { ok: true } });
    api.routes[`DELETE ${S}/planner/plans/gate`] = () => ({ body: { ok: true } });
    at("/plan/all");
    const { container } = show();
    expect(await screen.findByRole("heading", { level: 1, name: "My prep" })).toBeVisible();
    const card = (await screen.findByRole("heading", { level: 2, name: "GATE CS" })).closest("article")!;
    expect(card).toHaveTextContent("102 days left2 late");
    expect(card).toHaveTextContent("4 of 40 doneuntil 1 FebNextPaging");
    expect(screen.getByRole("heading", { level: 2, name: "Campus placement" }).closest("article")).toHaveTextContent("On track");
    expect(await violations(container)).toEqual([]);
    await user.click(within(card).getByRole("button", { name: "More for GATE CS" }));
    await user.click(screen.getByRole("menuitem", { name: "Rename" }));
    const name = screen.getByRole("textbox", { name: "Name of this prep" });
    await user.clear(name);
    await user.type(name, "GATE 2027{Enter}");
    await waitFor(() => expect(sent("PATCH", "/planner/plans/gate")).toEqual([{ name: "GATE 2027" }]));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await user.click(within(card).getByRole("button", { name: "More for GATE CS" }));
    await user.click(screen.getByRole("menuitem", { name: "Delete" }));
    const sure = screen.getByRole("dialog", { name: "Delete this prep?" });
    expect(sure).toHaveTextContent("GATE CS, 4 of 40 done. Its days and its history go away. What you finished stays finished.");
    await user.click(within(sure).getByRole("button", { name: "Delete" }));
    expect(await screen.findByText("The prep is deleted.")).toBeVisible();
    expect(sent("DELETE", "/planner/plans/gate")).toHaveLength(1);
    await user.click(screen.getByRole("button", { name: "Open GATE CS" }));
    await waitFor(() => expect(window.location.pathname).toBe(`${S}/plan`));
    expect(sent("POST", "/planner/plans/gate/open")).toHaveLength(1);
  });

  it("are listed when none is open, and the page that makes the first is shown when there are none", async () => {
    api.routes[`GET ${S}/planner/plans`] = () => ({ body: { plans: [{ ...PLANS[1]!, open: false }] } });
    at("/plan");
    const { unmount } = show();
    expect(await screen.findByRole("button", { name: "Open GATE CS" })).toBeVisible();
    unmount();
    api.routes[`GET ${S}/planner/plans`] = () => ({ body: { plans: [] } });
    at("/plan/all");
    show();
    expect(await screen.findByRole("link", { name: "Make my plan" })).toBeVisible();
  });

  it("draw a long prep's weeks as so many bars, the empty ones among them", () => {
    expect(barsOf([])).toEqual([]);
    expect(barsOf(PLANS[0]!.weeks)).toEqual([{ done: 20, total: 20 }, { done: 0, total: 0 }, { done: 1, total: 46 }]);
    const long = barsOf(Array.from({ length: 60 }, (_, i) => ({ from: new Date(Date.UTC(2026, 0, 5 + i * 7)).toISOString().slice(0, 10), done: 1, total: 2 })));
    expect(long).toHaveLength(20);
    expect(long[0]).toEqual({ done: 3, total: 6 });
  });
});

describe("the whole plan", () => {
  it("opens a sprint into its days and tasks, and is wrapped up only when all is done", async () => {
    const user = userEvent.setup();
    withPlan();
    at("/plan/sprints");
    const { container, unmount } = show();
    const row = await screen.findByRole("button", { name: /Sprint 2/ });
    expect(row).toHaveTextContent("In progress");
    await user.click(row);
    expect(await screen.findByRole("link", { name: "Range sum" })).toBeVisible();
    expect(window.location.pathname).toBe(`${S}/plan/sprints/2`);
    expect(screen.getByText("Free day")).toBeVisible();
    expect(screen.getByRole("button", { name: "Close sprint" })).toBeDisabled();
    expect(await violations(container)).toEqual([]);
    unmount();
    const done = { ...SPRINT, sprint: { ...SPRINT.sprint, done: 24, state: "done" as const } };
    api.routes[`GET ${S}/planner/sprints/2`] = () => ({ body: done });
    api.routes[`POST ${S}/planner/sprints/2/wrap`] = () => {
      const wrapped = { ...done, wrap: { on: "2026-10-27", tasks: 24, spentMinutes: 90, plannedMinutes: 800 } };
      api.routes[`GET ${S}/planner/sprints/2`] = () => ({ body: wrapped });
      return { body: wrapped };
    };
    show();
    await user.click(await screen.findByRole("button", { name: "Close sprint" }));
    expect(await screen.findByRole("heading", { name: "Sprint 2 is complete" })).toBeVisible();
    expect(screen.getByText("1h 30m")).toBeVisible();
  });

  it("signed out, asks to sign in", async () => {
    localStorage.removeItem(SESSION);
    at("/plan/sprints");
    show();
    expect(await screen.findByText("Sign in to see your plan")).toBeVisible();
  });
});

describe("a sprint's quiz", () => {
  const mcq = (slug: string, stem: string, options: string[]) => ({ slug, title: stem, textLanguage: "en" as const, question: { id: slug, stem, maxScore: 1, translations: {}, images: [], passage: null, kind: "mcq", options, multiple: false, negativeMarks: 0 } });
  const QUIZ = { sprint: 1, open: true, passPercent: 70, count: 2, questions: [mcq("q1", "Which is faster?", ["Linear", "Binary"]), mcq("q2", "What does a queue give first?", ["The oldest", "The newest"])], sittings: [] as { score: number; total: number; passed: boolean; takenAt: string }[] };
  const wrapped = (quiz: object | null) => ({ ...SPRINT, sprint: { ...DASHBOARD.sprints[0]!, done: 20, total: 20 }, wrap: { on: "2026-10-26", tasks: 20, spentMinutes: 90, plannedMinutes: 780 }, quiz });

  it("is offered on the closing card, taken on its own page with its result and answers, and left at any time", async () => {
    const user = userEvent.setup();
    withPlan();
    api.routes[`GET ${S}/planner/sprints/1`] = () => ({ body: wrapped({ questions: 2, best: null }) });
    api.routes[`GET ${S}/planner/sprints/1/quiz`] = () => ({ body: QUIZ });
    api.routes[`POST ${S}/planner/sprints/1/quiz`] = () => ({
      body: { score: 1, total: 2, passed: false, revise: 1, reward: { coins: 0, reasons: [] }, results: [{ slug: "q1", right: true, answer: "Binary", explanation: "" }, { slug: "q2", right: false, answer: "The oldest", explanation: "First in, first **out**." }] },
    });
    at("/plan/sprints/1");
    const { container } = show();
    expect(await screen.findByText(/2 questions from this sprint. Skip it if you like, the next sprint does not wait./)).toBeVisible();
    await user.click(screen.getByRole("link", { name: "Take the quiz of Sprint 1" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Sprint 1 quiz" })).toBeVisible();
    expect(window.location.pathname).toBe(`${S}/plan/quiz/1`);
    expect(await screen.findByRole("link", { name: "Skip the quiz" })).toHaveAttribute("href", `${S}/plan`);
    const hand = screen.getByRole("button", { name: "Hand in" });
    expect(hand).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: /Binary/ }));
    expect(screen.getByText("1 question not answered yet.")).toBeVisible();
    await user.click(screen.getByRole("radio", { name: /The newest/ }));
    expect(await violations(container)).toEqual([]);
    await user.click(hand);
    expect(await screen.findByRole("heading", { name: "Not passed yet: 1 of 2 right" })).toHaveFocus();
    expect(sent("POST", "/planner/sprints/1/quiz")).toEqual([{ answers: { q1: "1", q2: "1" } }]);
    expect(screen.getByText("The question you missed is due for revision today.")).toBeVisible();
    expect(screen.getByText("The oldest", { selector: ".lc-quiz-out span" })).toBeVisible();
    expect(screen.getByText("out", { selector: "strong" })).toBeVisible();
    expect(screen.getByRole("radio", { name: /The newest/ })).toBeDisabled();
    expect(screen.getByRole("link", { name: "Go on with your plan" })).toHaveAttribute("href", `${S}/plan`);
    expect(await violations(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(screen.getByRole("radio", { name: /Binary/ })).not.toBeChecked();
    expect(screen.getByRole("button", { name: "Hand in" })).toBeDisabled();
  });

  it("says what it paid, and the best sitting on the card; a sprint with nothing to ask has no offer", async () => {
    const user = userEvent.setup();
    withPlan();
    api.routes[`GET ${S}/planner/sprints/1`] = () => ({ body: wrapped({ questions: 2, best: { score: 2, total: 2, passed: true } }) });
    at("/plan/sprints/1");
    const card = show();
    expect(await screen.findByText("2 of 2, passed")).toBeVisible();
    expect(screen.getByRole("link", { name: "Take the quiz of Sprint 1 again" })).toBeVisible();
    card.unmount();
    api.routes[`GET ${S}/planner/sprints/1/quiz`] = () => ({ body: QUIZ });
    api.routes[`POST ${S}/planner/sprints/1/quiz`] = () => ({ body: { score: 2, total: 2, passed: true, revise: 0, reward: { coins: 20, reasons: ["quiz"] }, results: QUIZ.questions.map((q) => ({ slug: q.slug, right: true, answer: "", explanation: "" })) } });
    at("/plan/quiz/1");
    const page = show();
    await user.click(await screen.findByRole("radio", { name: /Binary/ }));
    await user.click(screen.getByRole("button", { name: "Hand in" }));
    expect(await screen.findByText("Every answer was right. You earned 20 coins.")).toBeVisible();
    page.unmount();
    api.routes[`GET ${S}/planner/sprints/1`] = () => ({ body: wrapped(null) });
    at("/plan/sprints/1");
    show();
    expect(await screen.findByRole("heading", { name: "Sprint 1 is complete" })).toBeVisible();
    expect(screen.queryByRole("link", { name: /Take the quiz/ })).toBeNull();
  });

  it("not open yet, off, empty, refused or signed out, says so", async () => {
    const user = userEvent.setup();
    withPlan();
    at("/plan/quiz/1");
    api.routes[`GET ${S}/planner/sprints/1/quiz`] = () => ({ body: { ...QUIZ, open: false, questions: [] } });
    let page = show();
    expect(await screen.findByText("Not open yet")).toBeVisible();
    page.unmount();
    api.routes[`GET ${S}/planner/sprints/1/quiz`] = () => ({ body: { ...QUIZ, count: 0, questions: [] } });
    page = show();
    expect(await screen.findByText("No quiz for this sprint")).toBeVisible();
    page.unmount();
    api.routes[`GET ${S}/planner/sprints/1/quiz`] = () => ({ status: 404, body: { error: "not_found", message: "This site has no sprint quiz" } });
    page = show();
    expect(await screen.findByText("There is no quiz here")).toBeVisible();
    page.unmount();
    api.routes[`GET ${S}/planner/sprints/1/quiz`] = () => ({ body: QUIZ });
    api.routes[`POST ${S}/planner/sprints/1/quiz`] = () => ({ status: 429, body: { error: "too_many", message: "That is a lot of tries at once. Try again in a while." } });
    page = show();
    await user.click(await screen.findByRole("radio", { name: /Binary/ }));
    await user.click(screen.getByRole("button", { name: "Hand in" }));
    expect(await screen.findByText("That is a lot of tries at once. Try again in a while.")).toBeVisible();
    expect(screen.getByRole("radio", { name: /Binary/ })).toBeChecked();
    page.unmount();
    localStorage.removeItem(SESSION);
    show();
    expect(await screen.findByText("Sign in to see your plan")).toBeVisible();
  });
});

describe("the home card", () => {
  it("has today's tasks under Ongoing, Completed and Missed; with no plan, the way to one", async () => {
    withPlan({ missed: [plannerTask("late", "A late one", { day: "2026-10-26" })], missedTotal: 1 });
    at("/aaj");
    const { unmount } = show();
    const card = await screen.findByRole("region", { name: "Daily planner" });
    expect(within(card).getByRole("tab", { name: "Ongoing (2)" })).toHaveAttribute("aria-selected", "true");
    expect(within(card).getByRole("link", { name: "Range sum" })).toBeVisible();
    await userEvent.click(within(card).getByRole("tab", { name: "Missed (1)" }));
    expect(within(card).getByRole("link", { name: "A late one" })).toBeVisible();
    expect(await violations(card)).toEqual([]);
    unmount();
    api.routes[`GET ${S}/planner`] = () => ({ body: { mode: null, plan: null } });
    show();
    expect(await screen.findByRole("link", { name: "Build my plan" })).toHaveAttribute("href", `${S}/plan`);
  });

  it("is not there while the My plan screen is off, and the task bar has no way to it", async () => {
    withPlan();
    api.routes[`GET ${S}/planner/task`] = () => ({ body: { bar: BAR } });
    const screens = DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: s.id === "plan" ? ("off" as const) : ("on" as const) }));
    api.routes[`GET ${S}/learn-config`] = () => ({ body: { ...DEFAULT_LEARN_CONFIG, launch: false, screens, features: { ...DEFAULT_LEARN_CONFIG.features, planWizard: true, taskBar: true } } });
    at("/problems/two-sum");
    const { unmount } = renderLearn(undefined, { launch: "switch" });
    const bar = await screen.findByRole("region", { name: "Your plan's task" });
    await userEvent.click(within(bar).getByRole("button", { name: /^Task/ }));
    expect(within(bar).getByText("Today's tasks")).toBeVisible();
    expect(within(bar).queryByRole("link", { name: "Open my plan" })).toBeNull();
    unmount();
    api.calls.length = 0;
    at("/aaj");
    renderLearn(undefined, { launch: "switch" });
    await waitFor(() => expect(api.calls.some((c) => c.path === `${S}/home`)).toBe(true));
    expect(screen.queryByRole("region", { name: "Daily planner" })).toBeNull();
    expect(api.calls.some((c) => c.path.includes("/planner"))).toBe(false);
  });

  it("is not there while the planner is off", async () => {
    at("/aaj");
    renderLearn();
    await waitFor(() => expect(api.calls.some((c) => c.path === `${S}/home`)).toBe(true));
    expect(api.calls.some((c) => c.path.includes("/planner"))).toBe(false);
  });
});

describe("the task bar", () => {
  const timers = () => sent<{ task: string; action: string }>("POST", "/planner/timer").map((b) => `${b.task} ${b.action}`);

  it("runs the task's clock over its page, lists the day, and pauses", async () => {
    const user = userEvent.setup();
    api.routes[`GET ${S}/planner/task`] = () => ({ body: { bar: { ...BAR, current: plannerTask("two-sum", "Two sum", { spentSeconds: 1601 }), tasks: [BAR.tasks[0]!, plannerTask("two-sum", "Two sum", { spentSeconds: 1601 })] } } });
    at("/problems/two-sum");
    show();
    const bar = await screen.findByRole("region", { name: "Your plan's task" });
    expect(within(bar).getByRole("timer", { name: "Time on this task" })).toHaveTextContent("26:41");
    await waitFor(() => expect(timers()).toEqual(["two-sum start"]));
    await user.click(within(bar).getByRole("button", { name: "Task 2 / 2" }));
    expect(within(bar).getByRole("link", { name: "Prefix sums: the idea" })).toHaveAttribute("href", `${S}/lessons/prefix-sums`);
    expect(within(bar).getByText("In progress")).toBeVisible();
    expect(await violations(bar)).toEqual([]);
    await user.keyboard("{Escape}");
    expect(within(bar).getByRole("button", { name: "Task 2 / 2" })).toHaveFocus();
    await user.click(within(bar).getByRole("button", { name: "Pause the timer" }));
    await waitFor(() => expect(timers()).toEqual(["two-sum start", "two-sum pause"]));
    // A hidden page does not run a clock its learner stopped.
    act(() => void fireEvent(document, new Event("visibilitychange")));
    expect(timers()).toHaveLength(2);
    expect(within(bar).getByRole("button", { name: "Start the timer" })).toBeVisible();
  });

  it("is not there on a page outside the plan, nor while it is off", async () => {
    at("/problems/two-sum");
    const { unmount } = show();
    await waitFor(() => expect(api.calls.some((c) => c.path === `${S}/planner/task`)).toBe(true));
    expect(screen.queryByRole("region", { name: "Your plan's task" })).toBeNull();
    unmount();
    api.calls.length = 0;
    renderLearn();
    await waitFor(() => expect(api.calls.some((c) => c.path === `${S}/problems/two-sum`)).toBe(true));
    expect(api.calls.some((c) => c.path.includes("/planner"))).toBe(false);
  });

  it("tells the time", () => {
    expect([clock(0), clock(65), clock(3729)]).toEqual(["0:00", "1:05", "1:02:09"]);
  });
});
