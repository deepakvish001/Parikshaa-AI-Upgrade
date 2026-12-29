import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastProvider } from "@parikshaa/brand/ui";
import { describe, expect, it, vi } from "vitest";
import type { Exam } from "@parikshaa/core/browser";
import type { ConsoleClient } from "../api.ts";
import { QuestionsTab } from "./ExamPage.tsx";
import { JobTestDrawer } from "./JobTest.tsx";

/** Resting a question many people have seen (Hire H6): set on a job's test, and told on the exam's page. */

const pool = ["a", "b", "c"].map((id) => ({ id, kind: "mcq", stem: `Question ${id}`, maxScore: 1, rubric: [], options: ["x", "y"], correctIndex: 0 }));
const exam = (restAfter?: number) =>
  ({ id: "e1", title: "T", questions: [], sections: [{ id: "s1", title: "OS", pick: 2, pool }], policy: { durationMs: 60_000, allowRevision: true, vivaTriggerRatio: 0.7, ...(restAfter === undefined ? {} : { restAfter }) } }) as unknown as Exam;
const show = (node: React.ReactNode) =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <ToastProvider>{node}</ToastProvider>
    </QueryClientProvider>,
  );
const loads = (resting: number) => vi.fn(async () => ({ after: 60, sections: [{ id: "s1", pick: 2, pool: 3, resting }] }));

describe("the exam's page", () => {
  it("says how many of a section rest, and when too few are left", async () => {
    const { unmount } = show(<QuestionsTab exam={exam(60)} frozen={false} loadResting={loads(1)} />);
    expect(await screen.findByText(/1 of them rests now: 60 people or more have seen it\.$/)).toBeInTheDocument();
    unmount();
    show(<QuestionsTab exam={exam(60)} frozen loadResting={loads(2)} />);
    expect(await screen.findByText(/Only 1 is left to draw from, so the least seen of the rest fill in/)).toBeInTheDocument();
  });

  it("asks nothing of an exam that rests none", () => {
    const load = loads(0);
    show(<QuestionsTab exam={exam()} frozen={false} loadResting={load} />);
    expect(load).not.toHaveBeenCalled();
  });
});

describe("a job's test", () => {
  it("rests nothing unless asked, then after the number given", async () => {
    const user = userEvent.setup();
    const client = { jobRoles: vi.fn(async () => [{ id: "java", family: "Backend", title: "Java", summary: "", minutes: 60, cutoffPercent: 50, sections: [] }]), jobDraft: vi.fn(async () => new Promise(() => undefined)) };
    show(<JobTestDrawer client={client as unknown as ConsoleClient} onClose={() => undefined} onCreated={() => undefined} />);
    const form = await screen.findByRole("dialog");
    await user.click(await within(form).findByRole("radio", { name: /^Java/ }));
    expect(within(form).getByRole("checkbox", { name: /^Rest a question after/ })).not.toBeChecked();
    await user.click(within(form).getByRole("checkbox", { name: /^Rest a question after/ }));
    const people = within(form).getByRole("spinbutton", { name: "How many people" });
    expect(people).toHaveValue(60);
    await user.clear(people);
    await user.type(people, "40");
    await user.click(within(form).getByRole("button", { name: "Draft the test" }));
    expect(client.jobDraft).toHaveBeenCalledWith({ roleId: "java", restAfter: 40 });
  });
});
