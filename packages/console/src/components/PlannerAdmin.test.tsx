import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import type { PlannerConfig } from "@parikshaa/core/browser";
import { DEFAULT_PLANNER_CONFIG } from "../../../core/src/learn-planner.ts";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { idFrom, PlannerAdmin } from "./PlannerAdmin.tsx";
import type { PracticeCan } from "./Practice.tsx";

/** "Plan templates" (lane C, TP3) against a stub of its two routes. */

function stub() {
  let view = { config: DEFAULT_PLANNER_CONFIG as PlannerConfig, version: 0, updatedAt: null as string | null, updatedBy: null as string | null };
  const saves: { config: PlannerConfig; version: number }[] = [];
  let refuse: ConsoleError | null = null;
  const request = vi.fn(async (path: string, init: RequestInit = {}) => {
    if (path.endsWith("/sources")) {
      return { subjects: [{ subject: "dsa", found: true, sections: ["Getting started", "Arrays"], levels: [{ id: "zero", tasks: 200, minutes: 6000 }] }, { subject: "sql", found: false, sections: [], levels: [] }] };
    }
    if (init.method !== "PUT") return view;
    if (refuse !== null) throw refuse;
    const body = JSON.parse(String(init.body)) as (typeof saves)[number];
    saves.push(body);
    return (view = { config: body.config, version: body.version + 1, updatedAt: "2026-12-23T10:00:00Z", updatedBy: "Ravi Kumar" });
  });
  return { request, saves, refuse: (error: ConsoleError) => (refuse = error) };
}

const can = (publish: "yes" | "no" | "two-step" = "yes") => ({ manage: false, write: false, read: true, readLearners: false, bank: false, content: { read: true, edit: "yes", publish } }) as unknown as PracticeCan;
const show = (client: ReturnType<typeof stub>, who = can()) =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <PlannerAdmin client={client as unknown as ConsoleClient} can={who} />
    </QueryClientProvider>,
  );
const openAll = (root: HTMLElement) => root.querySelectorAll("details").forEach((d) => (d.open = true));

/** Words put in at once: a keystroke at a time over the whole form is slow in jsdom. */
async function put(user: ReturnType<typeof userEvent.setup>, field: HTMLElement, words: string) {
  await user.click(field);
  await user.paste(words);
}

describe("Plan templates", () => {
  it("edits the plan page's words and its examples, four at most", async () => {
    const client = stub();
    const user = userEvent.setup();
    show(client);
    const heading = await screen.findByLabelText("Question at the top");
    await user.clear(heading);
    await put(user, heading, "What is your goal?");
    expect(screen.getByLabelText("New example")).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Remove example 4" }));
    await user.clear(screen.getByLabelText("Text of example 1"));
    await put(user, screen.getByLabelText("Text of example 1"), "Placement in 100 days");
    await put(user, screen.getByLabelText("New example"), "SQL in 2 weeks");
    await user.click(screen.getByRole("button", { name: "Add: New example" }));
    await user.click(screen.getByRole("button", { name: "Save plan templates" }));
    await waitFor(() => expect(client.saves).toHaveLength(1));
    const { ask } = client.saves[0]!.config;
    expect(ask.heading).toBe("What is your goal?");
    expect(ask.examples).toHaveLength(4);
    expect(ask.examples[0]).toMatchObject({ text: "Placement in 100 days" });
    expect(ask.examples[3]).toEqual({ title: "SQL in 2 weeks", text: "SQL in 2 weeks" });
  });

  it("edits the words, the questions and the order, and saves the whole setting at the version it read", async () => {
    const client = stub();
    const user = userEvent.setup();
    show(client);
    expect(await screen.findByText("Never saved: learners get the built-in setting.")).toBeVisible();
    const save = screen.getByRole("button", { name: "Save plan templates" });
    expect(save).toBeDisabled();
    await user.clear(screen.getByLabelText("Headline"));
    await put(user, screen.getByLabelText("Headline"), "Your own roadmap");
    await user.clear(screen.getByLabelText("Screen 2"));
    await put(user, screen.getByLabelText("Screen 2"), "Your dates");
    await user.click(screen.getByRole("button", { name: "Move question 2 up" }));
    await put(user, screen.getByLabelText("New question"), "How do you learn best?");
    await user.click(screen.getByRole("button", { name: "Add: New question" }));
    const fresh = DEFAULT_PLANNER_CONFIG.questions.length + 1;
    const answer = () => screen.getByLabelText(`New answer to question ${fresh}`);
    await put(user, answer(), "By reading");
    await user.click(screen.getByRole("button", { name: `Add: New answer to question ${fresh}` }));
    await put(user, answer(), "By doing");
    await user.keyboard("{Enter}");
    expect(screen.getByText("Not saved yet.")).toBeVisible();
    await user.click(save);
    await waitFor(() => expect(client.saves).toHaveLength(1));
    expect(client.saves[0]!.version).toBe(0);
    const { landing, questions } = client.saves[0]!.config;
    expect(landing.headline).toBe("Your own roadmap");
    expect(landing.steps.map((s) => s.title).slice(0, 3)).toEqual(["Your answers", "Your dates", "Week by week"]);
    expect(questions.map((q) => q.id)).toEqual(["experience", "aim", "companies", "region", "how-do-you-learn-best"]);
    expect(questions.at(-1)!.options).toEqual([{ id: "by-reading", label: "By reading" }, { id: "by-doing", label: "By doing" }]);
    expect(await screen.findByText(/Saved by Ravi Kumar/)).toBeVisible();
  });

  it("takes the demo off the planner's page, its words kept", async () => {
    const client = stub();
    const user = userEvent.setup();
    show(client);
    await user.click(await screen.findByLabelText("Show the demo"));
    expect(screen.queryByLabelText("Screen 1")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Save plan templates" }));
    await waitFor(() => expect(client.saves).toHaveLength(1));
    expect(client.saves[0]!.config.landing).toMatchObject({ demo: false, steps: DEFAULT_PLANNER_CONFIG.landing.steps });
  });

  it("shows what a subject comes to, sets a level's part, a goal's subjects and the break's rules", async () => {
    const client = stub();
    const user = userEvent.setup();
    const { container } = show(client);
    const subjects = await screen.findByRole("region", { name: "Subjects and levels" });
    expect(await within(subjects).findByText("No content yet")).toBeVisible();
    openAll(container);
    const zero = within(subjects).getByRole("group", { name: "New to coding: 200 tasks, 100 hours" });
    await user.clear(within(zero).getByLabelText("To section"));
    await user.type(within(zero).getByLabelText("Problems a topic, at most"), "4");
    await user.click(within(zero).getByLabelText("Hard problems"));
    const goals = screen.getByRole("region", { name: "Goals" });
    await user.selectOptions(within(goals).getAllByLabelText("Competitive programming")[0]!, "full");
    await user.click(within(goals).getAllByLabelText("Sun")[0]!);
    await user.click(screen.getByLabelText("Learners may take a break"));
    await user.click(screen.getByRole("button", { name: "Save plan templates" }));
    await waitFor(() => expect(client.saves).toHaveLength(1));
    const saved = client.saves[0]!.config;
    expect(saved.subjects[0]!.levels[0]).toMatchObject({ from: 1, to: null, perModule: 4, difficulties: ["easy", "medium"] });
    expect(saved.templates[0]).toMatchObject({ offDays: [0], subjects: [{ subject: "dsa", level: "basics" }, { subject: "sql", level: "interview" }, { subject: "cp", level: "full" }] });
    expect(saved.breaks).toEqual({ on: false, maxDays: 14, perPlan: 3 });
  });

  it("sets how many company problems a plan takes in, and closes them and the sprint quiz", async () => {
    const client = stub();
    const user = userEvent.setup();
    show(client);
    const extras = await screen.findByRole("region", { name: "Company problems and the sprint quiz" });
    const most = within(extras).getByLabelText("Company problems in one plan, at most");
    expect(most).toHaveValue(10);
    await user.clear(most);
    await user.type(most, "6");
    await user.click(within(extras).getByLabelText("Offer a quiz when a sprint is closed"));
    await user.click(screen.getByRole("button", { name: "Save plan templates" }));
    await waitFor(() => expect(client.saves).toHaveLength(1));
    expect(client.saves[0]!.config).toMatchObject({ companies: { on: true, max: 6 }, sprintQuiz: false });
    // Saved, the form is drawn anew from the answer.
    expect(await screen.findByText(/Saved by Ravi Kumar/)).toBeVisible();
    await user.click(screen.getByLabelText("Add problems of the learner's target companies"));
    await user.click(screen.getByRole("button", { name: "Save plan templates" }));
    await waitFor(() => expect(client.saves).toHaveLength(2));
    expect(client.saves[1]!.config.companies).toEqual({ on: false, max: 6 });
  });

  it("says what is wrong in the server's words, and that someone saved in between", async () => {
    const client = stub();
    const user = userEvent.setup();
    show(client);
    await user.click(await screen.findByLabelText("Learners may take a break"));
    client.refuse(new ConsoleError(422, "invalid", [], "Turn on at least one subject"));
    await user.click(screen.getByRole("button", { name: "Save plan templates" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Turn on at least one subject");
    client.refuse(new ConsoleError(409, "stale", [], "changed"));
    await user.click(screen.getByRole("button", { name: "Save plan templates" }));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("Someone else saved this"));
  });

  it("can be read, not saved, by one who may not publish", async () => {
    show(stub(), can("two-step"));
    expect(await screen.findByLabelText("Headline")).toBeVisible();
    expect(screen.getByRole("button", { name: /Save plan templates/ })).toBeDisabled();
    expect(screen.getByText("Publishing needs two-step sign-in")).toBeVisible();
  });

  it("has no accessibility fault", async () => {
    const { container } = show(stub());
    await screen.findByText("No content yet");
    openAll(container);
    const result = await axe.run(container, { rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } }, resultTypes: ["violations"] });
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });

  it("makes an id from words", () => {
    expect(idFrom("My first job!", [])).toBe("my-first-job");
    expect(idFrom("My first job!", ["my-first-job", "my-first-job-2"])).toBe("my-first-job-3");
    expect(idFrom("हिंदी", [])).toBe("item");
  });
});
