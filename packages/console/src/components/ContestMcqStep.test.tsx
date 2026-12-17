import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import axe from "axe-core";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { ToastProvider } from "@parikshaa/brand/ui";
import type { ConsoleClient } from "../api.ts";
import { EMPTY_MCQ, McqStep, mcqFormProblems, type StaffMcq } from "./ContestMcqStep.tsx";

const wrap = (node: ReactNode) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    <ToastProvider>{node}</ToastProvider>
  </QueryClientProvider>
);

const ONE: StaffMcq = { ...EMPTY_MCQ, id: "q_1", stem: "What prints?\n\n```python\nprint(1)\n```", options: ["`1`", "`2`"], correct: [0], points: 2 };

async function serious(container: Element): Promise<string[]> {
  const result = await axe.run(container, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] }, rules: { "color-contrast": { enabled: false } } });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id);
}

describe("the wizard's MCQs", () => {
  it("says what a draft lacks", () => {
    expect(mcqFormProblems(EMPTY_MCQ)).toEqual(["Write the question.", "Give at least two options.", "Remove or fill the empty options.", "Mark the right option."]);
    expect(mcqFormProblems({ ...ONE, correct: [0, 1] })).toContain("Several right options: turn on “Several right options”.");
    expect(mcqFormProblems(ONE)).toEqual([]);
  });

  it("lists them with code shown, and writes a new one, saving the whole list", async () => {
    const puts: unknown[] = [];
    const request = vi.fn(async (path: string, init?: RequestInit) => {
      if (init?.method === "PUT") {
        const body = JSON.parse(String(init.body)) as { mcqs: unknown[] };
        puts.push(body);
        return { mcqs: [ONE, { ...ONE, id: "q_2", stem: "Which is a queue?", options: ["FIFO", "LIFO"], correct: [0] }], locked: false };
      }
      if (path.endsWith("/mcqs")) return { mcqs: [ONE], locked: false };
      throw new Error(`unexpected ${path}`);
    });
    const client = { request, uploadImage: vi.fn() } as unknown as ConsoleClient;
    const { container } = render(wrap(<McqStep client={client} contestId="ct-1" readOnly={false} />));
    expect(await screen.findByText("1 question, 2 marks")).toBeInTheDocument();
    expect(container.querySelector("pre")?.textContent).toContain("print(1)");
    // What is shuffled, said as the server does it: options per question, the questions only under the Rules toggle.
    const notice = container.querySelector(".cm-step > .notice")!;
    expect(notice).toHaveTextContent("Each question's options come in an order of each candidate's own unless you keep them as written.");
    expect(notice).toHaveTextContent("reordered per candidate only when the Rules step's \"Shuffle the multiple-choice questions\" is on");
    expect(notice).not.toHaveTextContent("Each candidate sees the questions, and each question's options, in an order of their own");
    expect(await serious(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: "Write an MCQ" }));
    const form = screen.getByRole("form", { name: "New MCQ" });
    await userEvent.click(within(form).getByRole("button", { name: "Save the MCQ" }));
    expect(within(form).getByRole("alert")).toHaveTextContent("Write the question.");
    await userEvent.type(within(form).getByLabelText("Question"), "Which is a queue?");
    await userEvent.type(within(form).getByLabelText("Option A"), "FIFO");
    await userEvent.type(within(form).getByLabelText("Option B"), "LIFO");
    await userEvent.click(within(form).getByLabelText("Remove option D"));
    await userEvent.click(within(form).getByLabelText("Remove option C"));
    await userEvent.click(within(form).getByLabelText("Option A is right"));
    expect(await serious(container)).toEqual([]);
    await userEvent.click(within(form).getByRole("button", { name: "Save the MCQ" }));
    await waitFor(() => expect(puts).toHaveLength(1));
    expect(puts[0]).toEqual({ mcqs: [{ id: "q_1" }, { draft: { ...EMPTY_MCQ, stem: "Which is a queue?", options: ["FIFO", "LIFO"], correct: [0] } }] });
    expect(await screen.findByText("2 questions, 4 marks")).toBeInTheDocument();
  });

  it("is fixed once the lobby opens", async () => {
    const request = vi.fn(async (path: string) => (path.endsWith("/mcqs") ? { mcqs: [ONE], locked: true } : { maxScore: 2, questions: 1, rows: [] }));
    render(wrap(<McqStep client={{ request } as unknown as ConsoleClient} contestId="ct-1" readOnly={false} />));
    expect(await screen.findByText("1 question, 2 marks")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Write an MCQ" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Edit Q1" })).toBeNull();
  });
});
