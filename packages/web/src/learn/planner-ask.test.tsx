import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { PlanDraft, PlanPreview, PlanUnderstanding } from "@parikshaa/core/browser";
import { fakeApi, renderLearn, SESSION, type FakeApi } from "./fake-api.tsx";
import { DASHBOARD, ESTIMATE } from "./fixtures-planner.ts";

/** The plan page against a fake of its API: the box and its chips, what was understood as rows, what was not said, a plan that does not fit, creating it, and signing in without losing the words. */

const S = "/practice/demo";
const KEPT = "parikshaa.learn.demo.plan-ask";
const at = (path: string) => window.history.replaceState(null, "", `${S}${path}`);
const show = () => renderLearn(undefined, { features: ["planWizard", "planPage"] });
const sent = <T,>(method: string, path: string): T[] => api.calls.filter((c) => c.method === method && c.path === `${S}${path}`).map((c) => (c as { body?: unknown }).body as T);
async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] }, rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

const DRAFT: PlanDraft = { answers: {}, template: "campus", codeLang: "cpp", deadline: "2027-01-27", subjects: [{ subject: "dsa", level: "basics" }], dailyMinutes: 120, weekendMinutes: null, offDays: [], removed: [], onlyFits: false };
const GOT: PlanUnderstanding = { readBy: "rules", credits: 0, aiMissed: false, draft: DRAFT, missing: ["days", "language"], notes: [], companies: [{ slug: "infosys", name: "Infosys" }], understood: true };
const FITS: PlanPreview = { estimate: { ...ESTIMATE, startOn: "2026-10-27", finishOn: "2027-01-15", deadline: "2027-01-27", fits: true, minutesToFit: null, tasksThatFit: null, tasks: 100, minutes: 3000 }, subjects: [{ id: "dsa", name: "Data structures and algorithms", level: "I know a language", minutes: 3000, done: 2, sections: [{ title: "Array techniques", minutes: 1200 }, { title: "Trees", minutes: 1800 }] }] };

beforeAll(() => Promise.all([import("./planner-ask.tsx"), import("./planner-wizard.tsx")]), 60_000);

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
async function understood(text = "Campus placement in 3 months") {
  at("/plan");
  const view = show();
  fireEvent.change(await box(), { target: { value: text } });
  await userEvent.click(screen.getByRole("button", { name: "Send" }));
  await screen.findByRole("group", { name: "Goal" });
  return view;
}

describe("the box", () => {
  it("asks one question; an example fills the box; Enter sends, Shift and Enter does not", async () => {
    at("/plan");
    const { container } = show();
    const text = await box();
    expect(text).toHaveAttribute("placeholder", "Your goal, your date and how much time you have");
    expect(screen.getByRole("heading", { level: 1, name: "What are you preparing for?" })).toBeInTheDocument();
    expect(within(screen.getByRole("main")).queryByText(/\bAI\b/)).toBeNull();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(screen.getByRole("button", { name: /^Starting from zero/ }));
    expect(text).toHaveValue("Starting from zero, 45 minutes a day.");
    expect(text).toHaveFocus();
    fireEvent.keyDown(text, { key: "Enter", shiftKey: true });
    expect(sent("POST", "/planner/ask")).toEqual([]);
    fireEvent.keyDown(text, { key: "Enter" });
    await screen.findByRole("heading", { level: 1, name: "Here is what I understood" });
    expect(sent("POST", "/planner/ask")).toEqual([{ text: "Starting from zero, 45 minutes a day.", picks: {}, ai: false }]);
  });

  it("sends nothing when nothing is written or chosen, and says so", async () => {
    at("/plan");
    show();
    await box();
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getByText("Write what you are preparing for, or choose something below the box.")).toBeInTheDocument();
    expect(await box()).toHaveFocus();
    expect(sent("POST", "/planner/ask")).toEqual([]);
  });

  it("sets each chip in a small picker, shows what is chosen, and sends it beside the text", async () => {
    at("/plan");
    const { container } = show();
    await box();
    await userEvent.click(screen.getByRole("button", { name: "Goal" }));
    const goal = screen.getByRole("dialog", { name: "Goal" });
    expect(within(goal).getByRole("radio", { name: "Campus placement" })).toHaveFocus();
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(goal).getByRole("radio", { name: "Campus placement" }));
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: "Goal: Campus placement" })).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: "Date" }));
    await userEvent.click(screen.getByRole("radio", { name: "In 60 days" }));
    await userEvent.click(screen.getByRole("button", { name: "Time a day" }));
    await userEvent.click(screen.getByRole("radio", { name: "1h 30m" }));
    await userEvent.click(screen.getByRole("button", { name: "Days of the week" }));
    await userEvent.click(screen.getByRole("checkbox", { name: "Sunday" }));
    await userEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.getByRole("button", { name: "Days of the week: Mon, Tue, Wed, Thu, Fri, Sat" })).toBeInTheDocument();
    // What that comes to, beside the box: 60 days, the Sundays out, at an hour and a half each.
    const shape = screen.getByRole("region", { name: "Your prep" });
    expect(within(shape).getByRole("heading", { level: 2, name: "Campus placement" })).toBeInTheDocument();
    expect(shape).toHaveTextContent(/days left60study days52hours78/);
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    await screen.findByRole("heading", { level: 1, name: "Here is what I understood" });
    expect(sent("POST", "/planner/ask")).toEqual([{ text: "", picks: { template: "campus", deadline: "2026-12-26", dailyMinutes: 90, offDays: [0] }, ai: false }]);
  });

  it("takes every day as chosen on Done, and closes a picker the keyboard leaves", async () => {
    at("/plan");
    show();
    await box();
    await userEvent.click(screen.getByRole("button", { name: "Days of the week" }));
    await userEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.getByRole("button", { name: "Days of the week: Every day" })).toHaveFocus();
    await userEvent.click(screen.getByRole("button", { name: "Goal" }));
    act(() => screen.getByRole("button", { name: /^Starting from zero/ }).focus());
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("names the AI and its cost before it reads, says when it did, and when it could not", async () => {
    api.routes[`GET ${S}/planner/ask`] = () => ({ body: { ai: { credits: 10 } } });
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, readBy: "ai", credits: 10 } });
    at("/plan");
    const first = show();
    expect(await screen.findByRole("checkbox", { name: /Let the AI tutor read this, for 10 credits/ })).toBeChecked();
    fireEvent.change(await box(), { target: { value: "placement" } });
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByText(/^Read by the AI tutor, for 10 credits/)).toBeInTheDocument();
    expect(sent("POST", "/planner/ask")).toEqual([{ text: "placement", picks: {}, ai: true }]);
    first.unmount();
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, aiMissed: true } });
    await understood();
    expect(screen.getByText(/No credits were used/)).toBeInTheDocument();
    expect(screen.queryByText(/^Read by the AI/)).toBeNull();
  });
});

describe("what was understood", () => {
  it("marks what nobody said, shows the words as text, previews the plan, and creates it", async () => {
    const { container } = await understood('<img src=x onerror="alert(1)"> campus');
    expect(container.querySelector("blockquote")).toHaveTextContent('<img src=x onerror="alert(1)"> campus');
    expect(container.querySelector("blockquote img")).toBeNull();
    const days = screen.getByRole("group", { name: "Days" });
    expect(days).toHaveTextContent("Not said: a suggestion");
    expect(days).toHaveTextContent("Which days do you study?");
    expect(screen.getByRole("group", { name: "Goal" })).not.toHaveTextContent("Not said");
    expect(screen.getByRole("group", { name: "Companies" })).toHaveTextContent("Infosys");
    const plan = screen.getByRole("region", { name: "Your plan would be" });
    expect(await within(plan).findByText("It fits before 27 Jan 2027.")).toBeInTheDocument();
    expect(plan).toHaveTextContent("Array techniques");
    expect(await violations(container)).toEqual([]);
    await userEvent.click(within(days).getByRole("checkbox", { name: "Sunday" }));
    expect(days).not.toHaveTextContent("Not said");

    // The company it read joins those the learner aims for: the plan takes its company problems from there.
    expect(screen.getByRole("checkbox", { name: "Infosys" })).toBeChecked();
    api.routes[`PUT ${S}/companies/infosys/target`] = () => ({ body: { ok: true } });
    let made = false;
    api.routes[`PUT ${S}/planner/draft`] = () => ({ body: { id: "d1", savedAt: "2026-10-27T06:30:00Z", best: null } });
    api.routes[`POST ${S}/planner`] = () => ((made = true), { status: 201, body: { plan: DASHBOARD } });
    api.routes[`GET ${S}/planner`] = () => ({ body: made ? { mode: "sprints", plan: DASHBOARD } : { mode: null, plan: null } });
    await userEvent.click(screen.getByRole("button", { name: "Create my plan" }));
    expect(await screen.findByRole("progressbar", { name: "Plan done" })).toBeInTheDocument();
    expect(sent("PUT", "/planner/draft")).toEqual([{ step: "review", draft: { ...DRAFT, offDays: [0] } }]);
    expect(sent("POST", "/planner")).toEqual([{ draft: "d1" }]);
    expect(sent("PUT", "/companies/infosys/target")).toEqual([{ on: true }]);
  });

  it("leaves out a company unticked, and says so when one could not be added", async () => {
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, companies: [...GOT.companies, { slug: "wipro", name: "Wipro" }] } });
    api.routes[`POST ${S}/planner/ask/preview`] = () => ({ body: { ...FITS, estimate: { ...FITS.estimate, companies: ["problem:a", "problem:b"] } } });
    await understood();
    // The preview counts the companies ticked, and says so.
    expect(await screen.findByText("2 of the tasks are problems asked at the companies you aim for, in the last part.")).toBeInTheDocument();
    expect(sent<{ companies: string[] }>("POST", "/planner/ask/preview").at(-1)!.companies).toEqual(["infosys", "wipro"]);
    await userEvent.click(screen.getByRole("checkbox", { name: "Infosys" }));
    await waitFor(() => expect(sent<{ companies: string[] }>("POST", "/planner/ask/preview").at(-1)!.companies).toEqual(["wipro"]));
    api.routes[`PUT ${S}/companies/wipro/target`] = () => ({ status: 400, body: { error: "invalid", message: "Ten at most" } });
    api.routes[`PUT ${S}/planner/draft`] = () => ({ body: { id: "d1", savedAt: "2026-10-27T06:30:00Z", best: null } });
    api.routes[`POST ${S}/planner`] = () => ({ status: 201, body: { plan: DASHBOARD } });
    await userEvent.click(screen.getByRole("button", { name: "Create my plan" }));
    expect(await screen.findByText(/Wipro could not be added to the companies you aim for/)).toBeInTheDocument();
    await waitFor(() => expect(sent("POST", "/planner")).toEqual([{ draft: "d1" }]));
    expect(sent("PUT", "/companies/infosys/target")).toEqual([]);
  });

  it("is honest when the time is too short, with the ways out", async () => {
    api.routes[`POST ${S}/planner/ask/preview`] = () => ({ body: { ...FITS, estimate: { ...FITS.estimate, finishOn: "2027-02-26", fits: false, minutesToFit: 180, tasksThatFit: 40 } } });
    await understood();
    expect(await screen.findByText("The time is too short.")).toBeInTheDocument();
    expect(screen.getByText(/this ends 30 days after 27 Jan 2027/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Study 3h a day" }));
    expect(screen.getByRole("combobox", { name: "Time a day" })).toHaveValue("180");
    await waitFor(() => expect(sent<{ draft: PlanDraft }>("POST", "/planner/ask/preview").at(-1)!.draft.dailyMinutes).toBe(180));
  });

  it("says when it understood nothing, why a date was not taken, and stops at a date gone by", async () => {
    api.routes[`POST ${S}/planner/ask`] = () => ({ body: { ...GOT, understood: false, companies: [], missing: ["goal", "date", "minutes", "days", "subjects"], notes: ["past_date"] } });
    await understood("xyz");
    expect(screen.getByRole("heading", { level: 1, name: "Tell me a little more" })).toBeInTheDocument();
    const date = screen.getByRole("group", { name: "Ready by" });
    expect(date).toHaveTextContent("The date you wrote has passed.");
    fireEvent.change(within(date).getByLabelText("Ready by"), { target: { value: "2026-10-28" } });
    expect(within(date).getByRole("alert")).toHaveTextContent("Pick a date at least a week from now");
    expect(screen.getByRole("button", { name: "Create my plan" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Change what I wrote" }));
    expect(await box()).toHaveValue("xyz");
  });

  it("goes to the wizard with the same draft", async () => {
    api.routes[`PUT ${S}/planner/draft`] = () => ({ body: { id: "d1", savedAt: "2026-10-27T06:30:00Z", best: null } });
    await understood();
    await userEvent.click(screen.getByRole("button", { name: "Set it up step by step" }));
    expect(await screen.findByRole("heading", { level: 1, name: "About you" })).toBeInTheDocument();
    expect(sent("PUT", "/planner/draft")[0]).toMatchObject({ draft: DRAFT });
  });

  it("tells a learner with a plan what happens to it, before anything else", async () => {
    api.routes[`GET ${S}/planner`] = () => ({ body: { mode: "sprints", plan: DASHBOARD } });
    at("/plan/ask");
    show();
    await box();
    expect(screen.getByText(new RegExp(`^You have a plan running: ${DASHBOARD.name}`)).closest("p")).toHaveTextContent("what you finished stays finished");
  });
});

describe("signed out", () => {
  it("understands and previews, asks to sign in to create, and has the words again after", async () => {
    localStorage.removeItem(SESSION);
    const first = await understood("Campus placement in 3 months");
    await userEvent.click(screen.getByRole("checkbox", { name: "Infosys" }));
    await userEvent.click(screen.getByRole("button", { name: "Sign in to create my plan" }));
    await waitFor(() => expect(window.location.search).toBe("?next=plan%2Fask"));
    expect(JSON.parse(sessionStorage.getItem(KEPT)!)).toMatchObject({ text: "Campus placement in 3 months" });
    expect(sent("PUT", "/planner/draft")).toEqual([]);
    first.unmount();

    localStorage.setItem(SESSION, "learner-token");
    at("/plan/ask");
    show();
    expect(await screen.findByRole("heading", { level: 1, name: "Here is what I understood" })).toBeInTheDocument();
    expect(screen.getByText("Campus placement in 3 months")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Create my plan" })).toBeEnabled();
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
