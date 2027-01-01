import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { PlanDraft, PlanField, PlanPreview, PlanUnderstanding } from "@parikshaa/core/browser";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { DASHBOARD, ESTIMATE, SETUP } from "./fixtures-planner.ts";
import { changeOf, nextOf, ownGoal, saidByPicks, sayFrom, tell } from "./plan-chat.ts";
import { byParts, draftOfWeek, weekOfDraft, weekWord } from "./prep-time.tsx";

/** A new prep against a fake of its API: the box and its chips, the conversation that asks for what was not said, the prep it would make, one that does not fit, creating it, words from the home page, and signing in without losing the conversation. */

const S = "/practice/demo";
const KEPT = "parikshaa.learn.demo.new-prep";
const at = (path: string) => window.history.replaceState(null, "", `${S}${path}`);
const show = () => renderLearn(undefined, { features: ["planWizard", "planPage"] });
const sent = <T,>(method: string, path: string): T[] => api.calls.filter((c) => c.method === method && c.path === `${S}${path}`).map((c) => (c as { body?: unknown }).body as T);
async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const DRAFT: PlanDraft = { answers: {}, template: "campus", codeLang: "cpp", deadline: "2027-01-27", subjects: [{ subject: "dsa", level: "basics" }], dailyMinutes: 120, weekendMinutes: null, offDays: [], removed: [], onlyFits: true };
const GOT: PlanUnderstanding = { readBy: "rules", credits: 0, aiMissed: false, draft: DRAFT, missing: ["days", "language"], notes: [], companies: [{ slug: "infosys", name: "Infosys" }], understood: true };
const FITS: PlanPreview = { estimate: { ...ESTIMATE, startOn: "2026-10-27", finishOn: "2027-01-15", deadline: "2027-01-27", fits: true, minutesToFit: null, tasksThatFit: null, tasks: 100, minutes: 3000 }, subjects: [{ id: "dsa", name: "Data structures and algorithms", level: "I know a language", minutes: 3000, done: 2, sections: [{ title: "Array techniques", minutes: 1200, tasks: 2 }, { title: "Trees", minutes: 1800, tasks: 30 }] }] };

beforeAll(() => Promise.all([import("./planner-ask.tsx"), import("./planner-wizard.tsx"), import("./prep-page.tsx")]), 60_000);

let api: FakeApi;
beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  localStorage.setItem(SESSION, "learner-token");
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  window.matchMedia = vi.fn((query: string) => ({ matches: query.includes("reduced-motion"), media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false })) as unknown as typeof window.matchMedia;
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-10-27T06:30:00Z"));
  api = fakeApi();
  api.routes[`GET ${S}/planner/ask`] = () => ({ body: { ai: null } });
  api.routes[`POST ${S}/planner/ask`] = () => ({ body: GOT });
  api.routes[`POST ${S}/planner/ask/preview`] = () => ({ body: FITS });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const box = () => screen.findByRole("textbox", { name: "What are you preparing for?" }, { timeout: 10_000 });
const send = () => userEvent.click(screen.getByRole("button", { name: "Send" }));
const thread = () => screen.findByRole("log", { name: "What you said and what I understood" });
async function say(text = "Campus placement in 3 months") {
  at("/plan/ask");
  const view = show();
  fireEvent.change(await box(), { target: { value: text } });
  await send();
  await thread();
  return view;
}
/** The two things the usual answer leaves open, answered. */
async function answer() {
  await userEvent.click(await screen.findByRole("button", { name: "Every day" }));
  await userEvent.click(await screen.findByRole("button", { name: "C++" }));
  return screen.findByRole("region", { name: "Campus placement" });
}

describe("the box", () => {
  it("stands alone with the site's ideas; Enter sends, Shift and Enter does not; an idea is sent as it is", async () => {
    at("/plan");
    const { container, unmount } = show();
    const text = await box();
    expect(text).toHaveAttribute("placeholder", "Your goal, your date and how much time you have");
    expect(screen.getByRole("heading", { level: 1, name: "What are you preparing for?" })).toBeInTheDocument();
    expect(within(screen.getByRole("main")).queryByText(/\bAI\b/)).toBeNull();
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    expect(await violations(container)).toEqual([]);
    fireEvent.keyDown(text, { key: "Enter" });
    expect(screen.getByRole("alert")).toHaveTextContent("Write what you are preparing for, or choose something in the box.");
    fireEvent.change(text, { target: { value: "Placement" } });
    fireEvent.keyDown(text, { key: "Enter", shiftKey: true });
    expect(sent("POST", "/planner/ask")).toEqual([]);
    fireEvent.keyDown(text, { key: "Enter" });
    await thread();
    unmount();
    at("/plan");
    show();
    await userEvent.click(await screen.findByRole("button", { name: "Starting from zero, 45 minutes a day." }));
    expect(await thread()).toHaveTextContent("Starting from zero, 45 minutes a day.");
    expect(sent("POST", "/planner/ask")).toEqual([{ text: "Placement", picks: {}, ai: false }, { text: "Starting from zero, 45 minutes a day.", picks: {}, ai: false }]);
  });

  it("sets each chip from its choices or in one's own words, shows what is chosen, and sends it beside the text", async () => {
    const user = userEvent.setup();
    at("/plan");
    const { container } = show();
    await box();
    await user.click(screen.getByRole("button", { name: "Goal" }));
    const goal = screen.getByRole("group", { name: "Goal" });
    expect(within(goal).getByRole("button", { name: "Campus placement" })).toHaveFocus();
    expect(await violations(container)).toEqual([]);
    await user.type(within(goal).getByRole("textbox", { name: "Your own goal" }), "GATE CS{Enter}");
    expect(screen.queryByRole("group", { name: "Goal" })).toBeNull();
    expect(sent("POST", "/planner/ask")).toEqual([]);
    expect(screen.getByRole("button", { name: "Goal: GATE CS" })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Date" }));
    await user.click(screen.getByRole("button", { name: "In 2 months" }));
    // Weekdays and weekends, then a day of its own: Wednesday without any.
    await user.click(screen.getByRole("button", { name: "Time" }));
    await user.click(screen.getByRole("button", { name: "Weekends: 15 minutes more" }));
    await user.click(screen.getByRole("button", { name: "A different time for each day" }));
    for (let i = 0; i < 4; i++) await user.click(screen.getByRole("button", { name: "Wednesday: 15 minutes less" }));
    expect(screen.getByRole("button", { name: "Wednesday: 15 minutes less" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Set" }));
    expect(screen.getByRole("button", { name: "Time: 6.5 hr a week" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Days: Mon, Tue, Thu, Fri, Sat, Sun" })).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Topics" }));
    await user.click(screen.getByRole("checkbox", { name: "SQL" }));
    await user.click(screen.getByRole("button", { name: "Set" }));
    await user.click(screen.getByRole("button", { name: "Language" }));
    await user.click(screen.getByRole("button", { name: "Java" }));
    await user.click(screen.getByRole("button", { name: "Days off" }));
    fireEvent.change(screen.getByLabelText("From"), { target: { value: "2026-11-08" } });
    fireEvent.change(screen.getByLabelText("To"), { target: { value: "2026-11-10" } });
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByRole("button", { name: "Days off: Off 8 Nov to 10 Nov" })).toBeVisible();
    await send();
    expect(await thread()).toHaveTextContent("GATE CS, ready by 26 Dec 2026, 6.5 hr a week, SQL, in Java, off 8 Nov to 10 Nov");
    expect(sent("POST", "/planner/ask")).toEqual([
      { text: "", picks: { name: "GATE CS", deadline: "2026-12-26", dayMinutes: [75, 60, 60, 0, 60, 60, 75], subjects: [{ subject: "sql", level: "full" }], codeLang: "java", spans: [{ from: "2026-11-08", to: "2026-11-10", minutes: 0, kind: "off", reason: "" }] }, ai: false },
    ]);
  });

  it("closes a chip's choices on Escape and when the keyboard leaves, and stops at a date too near", async () => {
    const user = userEvent.setup();
    at("/plan");
    show();
    await box();
    await user.click(screen.getByRole("button", { name: "Date" }));
    fireEvent.change(screen.getByLabelText("Your own date"), { target: { value: "2026-10-28" } });
    await user.click(screen.getByRole("button", { name: "Set" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Pick a date at least a week from now");
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Date" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Goal" }));
    act(() => screen.getByRole("button", { name: /^Starting from zero/ }).focus());
    expect(screen.queryByRole("group", { name: "Goal" })).toBeNull();
  });

  it("names the AI and its cost before it reads, says when it did, and when it could not", async () => {
    api.routes[`GET ${S}/planner/ask`] = () => ({ body: { ai: { credits: 10 } } });
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, readBy: "ai", credits: 10 } });
    at("/plan");
    const first = show();
    expect(await screen.findByRole("checkbox", { name: /Let the AI tutor read this, for 10 credits/ })).toBeChecked();
    fireEvent.change(await box(), { target: { value: "placement" } });
    await send();
    expect(await screen.findByText(/^Read by the AI tutor, for 10 credits/)).toBeInTheDocument();
    expect(sent("POST", "/planner/ask")).toEqual([{ text: "placement", picks: {}, ai: true }]);
    first.unmount();
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, aiMissed: true } });
    await say();
    expect(screen.getByText(/No credits were used\.$/)).toBeInTheDocument();
    expect(screen.queryByText(/^Read by the AI/)).toBeNull();
  });

  it("has the home page's words in it, once, as words", async () => {
    at(`/plan/ask?learn_v2=1&say=${encodeURIComponent("  <b>Placement</b>\u0000 in 3 months  ")}`);
    show();
    expect(await box()).toHaveValue("<b>Placement</b> in 3 months");
    expect(window.location.search).toBe("?learn_v2=1");
    expect(sent("POST", "/planner/ask")).toEqual([]);
    expect(sayFrom(`?say=${"a".repeat(900)}`)).toHaveLength(300);
    expect(sayFrom("")).toBe("");
  });
});

describe("the conversation", () => {
  it("reads back what it understood, asks for what is missing one at a time, shows the prep and makes it", async () => {
    const { container } = await say('<img src=x onerror="alert(1)"> campus');
    const log = await thread();
    expect(log.querySelector("img")).toBeNull();
    expect(log).toHaveTextContent('<img src=x onerror="alert(1)"> campus');
    expect(log).toHaveTextContent("Campus placement. Your date is 27 Jan 2027. 2 hr every day. Data structures and algorithms. Which days work for you?");
    expect(screen.queryByRole("button", { name: /Create my prep/ })).toBeNull();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: "Sundays off" }));
    expect(log).toHaveTextContent("Mon, Tue, Wed, Thu, Fri, Sat. Which language will you code in?");
    await userEvent.click(screen.getByRole("button", { name: "C++" }));
    expect(log).toHaveTextContent("In C++. Here is your prep.");
    const plan = screen.getByRole("region", { name: "Campus placement" });
    expect(await within(plan).findByText(/^It fits/)).toHaveTextContent("It fits: the last task is on 15 Jan 2027.");
    expect(within(plan).getByRole("list", { name: "What it covers" })).toHaveTextContent("Array techniques2 tasksTrees30 tasks");
    expect(plan).toHaveTextContent("100 tasks, 50h, C++, until 27 Jan 2027");
    expect(await violations(container)).toEqual([]);

    // The company it read joins those the learner aims for: the prep takes its company problems from there.
    expect(screen.getByRole("checkbox", { name: "Infosys" })).toBeChecked();
    api.routes[`PUT ${S}/companies/infosys/target`] = () => ({ body: { ok: true } });
    let made = false;
    api.routes[`PUT ${S}/planner/draft`] = () => ({ body: { id: "d1", savedAt: "2026-10-27T06:30:00Z", best: null } });
    api.routes[`POST ${S}/planner`] = () => ((made = true), { status: 201, body: { plan: DASHBOARD } });
    api.routes[`GET ${S}/planner`] = () => ({ body: made ? { mode: "sprints", plan: DASHBOARD } : { mode: null, plan: null } });
    await userEvent.click(screen.getByRole("button", { name: "Create my prep" }));
    expect(await screen.findByRole("progressbar", { name: "Prep done" })).toBeInTheDocument();
    expect(window.location.pathname).toBe(`${S}/plan`);
    expect(sent("PUT", "/planner/draft")).toEqual([{ step: "review", draft: { ...DRAFT, offDays: [0] } }]);
    expect(sent("POST", "/planner")).toEqual([{ draft: "d1" }]);
    expect(sent("PUT", "/companies/infosys/target")).toEqual([{ on: true }]);
  });

  it("changes only what a later message says, and says so when it caught nothing", async () => {
    await say();
    await answer();
    const later: Partial<PlanUnderstanding> = { companies: [], draft: { ...DRAFT, dailyMinutes: 60, weekendMinutes: 180, subjects: [{ subject: "sql", level: "full" }], deadline: "2027-03-01" }, missing: ["goal", "date", "days", "language"] };
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, ...later } });
    const text = screen.getByRole("textbox", { name: "Your message" });
    fireEvent.change(text, { target: { value: "1 hour on weekdays, 3 hours on weekends, add SQL" } });
    await send();
    const log = await thread();
    await waitFor(() => expect(log).toHaveTextContent("1 hr on weekdays, 3 hr on weekends. Data structures and algorithms and SQL. Here is your prep."));
    await waitFor(() => expect(sent<{ draft: PlanDraft }>("POST", "/planner/ask/preview").at(-1)!.draft).toMatchObject({ deadline: "2027-01-27", dailyMinutes: 60, weekendMinutes: 180, subjects: [{ subject: "dsa", level: "basics" }, { subject: "sql", level: "full" }] }));
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, companies: [], understood: false, missing: ["goal", "date", "minutes", "days", "subjects", "language"] } });
    fireEvent.change(text, { target: { value: "hmm" } });
    await send();
    await waitFor(() => expect(log).toHaveTextContent("I did not catch that. You can change the goal, date, time, days, language or topics."));
    // A chip changes it too, and says so in the thread.
    await userEvent.click(screen.getByRole("button", { name: "Date: 27 Jan" }));
    await userEvent.click(screen.getByRole("button", { name: "In 6 months" }));
    expect(log).toHaveTextContent("Your date is 25 Apr 2027. Here is your prep.");
  });

  it("fills in the rest when asked to, and starts over with the first words in the box", async () => {
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, understood: false, companies: [], missing: ["goal", "date", "minutes", "days", "subjects", "language"], notes: ["past_date"] } });
    await say("xyz");
    const log = await thread();
    expect(log).toHaveTextContent("The date you wrote has passed. What are you preparing for?");
    await userEvent.click(screen.getByRole("button", { name: "Suggest the rest" }));
    expect(await screen.findByRole("button", { name: "Create my prep" })).toBeEnabled();
    await userEvent.click(screen.getByRole("button", { name: "Start over" }));
    expect(await box()).toHaveValue("xyz");
  });

  it("leaves out a company unticked, and says so when one could not be added", async () => {
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, companies: [...GOT.companies, { slug: "wipro", name: "Wipro" }] } });
    api.routes[`POST ${S}/planner/ask/preview`] = () => ({ body: { ...FITS, estimate: { ...FITS.estimate, companies: ["problem:a", "problem:b"] } } });
    await say();
    await answer();
    // The preview counts the companies ticked, and says so.
    expect(await screen.findByText("2 of the tasks are problems asked at the companies you aim for, in the last part.")).toBeInTheDocument();
    expect(sent<{ companies: string[] }>("POST", "/planner/ask/preview").at(-1)!.companies).toEqual(["infosys", "wipro"]);
    await userEvent.click(screen.getByRole("checkbox", { name: "Infosys" }));
    await waitFor(() => expect(sent<{ companies: string[] }>("POST", "/planner/ask/preview").at(-1)!.companies).toEqual(["wipro"]));
    api.routes[`PUT ${S}/companies/wipro/target`] = () => ({ status: 400, body: { error: "invalid", message: "Ten at most" } });
    api.routes[`PUT ${S}/planner/draft`] = () => ({ body: { id: "d1", savedAt: "2026-10-27T06:30:00Z", best: null } });
    api.routes[`POST ${S}/planner`] = () => ({ status: 201, body: { plan: DASHBOARD } });
    await userEvent.click(screen.getByRole("button", { name: "Create my prep" }));
    expect(await screen.findByText(/Wipro could not be added to the companies you aim for/)).toBeInTheDocument();
    await waitFor(() => expect(sent("POST", "/planner")).toEqual([{ draft: "d1" }]));
    expect(sent("PUT", "/companies/infosys/target")).toEqual([]);
  });

  it("is honest when the time is too short, with the ways out", async () => {
    api.routes[`POST ${S}/planner/ask/preview`] = () => ({ body: { ...FITS, estimate: { ...FITS.estimate, finishOn: "2027-02-26", fits: false, minutesToFit: 180, tasksThatFit: 40 } } });
    await say();
    await answer();
    // What fits is planned, some of every topic; all of it only when asked for, and that it ends late is said.
    expect(await screen.findByText(/takes the best part of every topic, lessons first/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Study 3h a day and do it all" })).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Plan all of it instead" }));
    expect(await screen.findByText("The time is too short.")).toBeInTheDocument();
    expect(screen.getByText(/it ends 30 days after your date/)).toBeInTheDocument();
    await waitFor(() => expect(sent<{ draft: PlanDraft }>("POST", "/planner/ask/preview").at(-1)!.draft.onlyFits).toBe(false));
    await userEvent.click(screen.getByRole("button", { name: "Study 3h a day" }));
    expect(screen.getByRole("button", { name: "Time: 3 hr a day" })).toBeVisible();
    await waitFor(() => expect(sent<{ draft: PlanDraft }>("POST", "/planner/ask/preview").at(-1)!.draft.dailyMinutes).toBe(180));
  });

  it("goes to the wizard with the same draft, and stops at no subject", async () => {
    api.routes[`PUT ${S}/planner/draft`] = () => ({ body: { id: "d1", savedAt: "2026-10-27T06:30:00Z", best: null } });
    await say();
    const plan = await answer();
    await userEvent.click(within(plan).getByRole("checkbox", { name: "Data structures and algorithms" }));
    expect(within(plan).getByRole("alert")).toHaveTextContent("Choose at least one subject.");
    expect(screen.getByRole("button", { name: "Create my prep" })).toBeDisabled();
    await userEvent.click(within(plan).getByRole("checkbox", { name: "Data structures and algorithms" }));
    await userEvent.selectOptions(within(plan).getByRole("combobox", { name: "Where to start in Data structures and algorithms" }), "basics");
    await userEvent.click(screen.getByRole("button", { name: "Choose topics one by one" }));
    expect(await screen.findByRole("heading", { level: 1, name: "About you" })).toBeInTheDocument();
    expect(sent("PUT", "/planner/draft")[0]).toMatchObject({ draft: DRAFT });
  });

  it("is at its own address beside a prep that runs, which stays", async () => {
    api.routes[`GET ${S}/planner`] = () => ({ body: { mode: "sprints", plan: DASHBOARD } });
    at("/plan/ask");
    show();
    expect(await box()).toBeInTheDocument();
  });
});

describe("signed out", () => {
  it("understands and previews, asks to sign in to create, and has the conversation again after", async () => {
    localStorage.removeItem(SESSION);
    const first = await say("Campus placement in 3 months");
    await answer();
    await userEvent.click(screen.getByRole("checkbox", { name: "Infosys" }));
    await userEvent.click(screen.getByRole("button", { name: "Sign in to create my prep" }));
    await waitFor(() => expect(window.location.search).toBe("?next=plan%2Fask"));
    expect(JSON.parse(sessionStorage.getItem(KEPT)!)).toMatchObject({ turns: [{ me: "Campus placement in 3 months" }, { me: "Every day" }, { me: "C++" }] });
    expect(sent("PUT", "/planner/draft")).toEqual([]);
    first.unmount();

    localStorage.setItem(SESSION, "learner-token");
    at("/plan/ask");
    show();
    expect(await thread()).toHaveTextContent("Campus placement in 3 months");
    expect(await screen.findByRole("button", { name: "Create my prep" })).toBeEnabled();
    // A company unticked before signing in is still unticked: it never becomes a target.
    expect(screen.getByRole("checkbox", { name: "Infosys" })).not.toBeChecked();
    await act(async () => undefined);
    // It was for the sign-in only.
    expect(sessionStorage.getItem(KEPT)).toBeNull();
  });

  it("opens afresh when what is in the tab is not ours", async () => {
    sessionStorage.setItem(KEPT, '{"text":1}');
    at("/plan");
    show();
    expect(await box()).toHaveValue("");
  });
});

describe("its words", () => {
  const got = (draft: Partial<PlanDraft>, said: readonly PlanField[], more: Partial<PlanUnderstanding> = {}): PlanUnderstanding => ({
    ...GOT,
    companies: [],
    ...more,
    draft: { ...DRAFT, ...draft },
    missing: (["goal", "date", "minutes", "days", "subjects", "level", "language"] as const).filter((f) => !said.includes(f)),
  });

  it("ask what is missing in order, the subjects and levels never on their own", () => {
    expect(nextOf(["language", "minutes", "subjects"])).toBe("minutes");
    expect(nextOf(["subjects", "level"])).toBeNull();
  });

  it("take a goal that is none of the site's own as it was said", () => {
    expect(ownGoal("google interview", got({}, ["date"], { companies: [{ slug: "google", name: "Google" }] }))).toBe("Google interview");
    expect(ownGoal("a product company interview", got({ answers: { companies: "product" } }, ["date"]))).toBe("Product company interview");
    expect(ownGoal("an interview soon", got({}, []))).toBe("Interview");
    expect(ownGoal("in 6 weeks", got({}, ["date"]))).toBeNull();
    expect(ownGoal("campus", got({}, ["goal"]))).toBeNull();
  });

  it("add, keep alone or take out a topic, by how it is said", () => {
    const both: PlanDraft = { ...DRAFT, subjects: [{ subject: "dsa", level: "zero" }, { subject: "sql", level: "full" }] };
    const sql = got({ subjects: [{ subject: "sql", level: "full" }] }, ["subjects"]);
    expect(changeOf("add sql", sql, DRAFT).change.subjects).toEqual([{ subject: "dsa", level: "basics" }, { subject: "sql", level: "full" }]);
    expect(changeOf("only sql", sql, both).change.subjects).toEqual([{ subject: "sql", level: "full" }]);
    expect(changeOf("without sql", sql, both).change.subjects).toEqual([{ subject: "dsa", level: "zero" }]);
    // The last one cannot go.
    expect(changeOf("remove sql", sql, { ...DRAFT, subjects: [{ subject: "sql", level: "full" }] }).change.subjects).toBeUndefined();
    // Its level stays, unless another is said.
    expect(changeOf("dsa", got({ subjects: [{ subject: "dsa", level: "basics" }] }, ["subjects"]), both).change.subjects![0]).toEqual({ subject: "dsa", level: "zero" });
  });

  it("keep each day's own time when only the days change", () => {
    const own: PlanDraft = { ...DRAFT, dayMinutes: [0, 30, 60, 60, 60, 60, 240], dailyMinutes: 30, weekendMinutes: 240, offDays: [0] };
    const { change } = changeOf("weekdays only", got({ offDays: [0, 6] }, ["days"]), own);
    expect(weekOfDraft({ ...own, ...change })).toEqual([0, 30, 60, 60, 60, 60, 0]);
  });

  it("say a week the shortest way it can be said", () => {
    expect([weekWord([60, 60, 60, 60, 60, 60, 60]), weekWord([180, 60, 60, 60, 60, 60, 180]), weekWord([0, 60, 60, 60, 60, 60, 0]), weekWord([90, 0, 0, 0, 0, 0, 90]), weekWord([0, 30, 60, 60, 60, 60, 240])]).toEqual(["1 hr every day", "1 hr on weekdays, 3 hr on weekends", "1 hr on weekdays, none on weekends", "1.5 hr on weekends", "8.5 hr a week"]);
    expect(byParts([0, 60, 60, 60, 60, 60, 60])).toBe(false);
    for (const week of [[180, 60, 60, 60, 60, 60, 180], [0, 60, 60, 60, 60, 60, 60], [60, 0, 0, 0, 0, 0, 60], [0, 30, 60, 60, 60, 60, 240]]) expect(weekOfDraft(draftOfWeek(week)), week.join()).toEqual(week);
    expect(draftOfWeek([0, 60, 60, 60, 60, 60, 60]).dayMinutes).toBeUndefined();
  });

  it("read it back, with why a part was not taken", () => {
    expect(tell(SETUP, { ...DRAFT, spans: [{ from: "2026-11-08", to: "2026-11-08", minutes: 0, kind: "off", reason: "" }] }, ["minutes"], { spans: true, notes: ["minutes_out_of_range"] })).toBe("2 hr every day. I plan around 8 Nov. A day of a prep takes between 15 minutes and 12 hours.");
    expect(saidByPicks(SETUP, { template: "campus", dailyMinutes: 90, offDays: [0, 6] })).toBe("Campus placement, 1.5 hr a day, weekdays");
  });
});
