import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ContestClient, ContestMcq, McqSheet } from "./client.ts";
import { McqDock, McqSheetView } from "./ContestMcqs.tsx";
import { violations, wrap } from "./testing.tsx";

const mcq = (over: Partial<ContestMcq>): ContestMcq => ({
  id: "q_1",
  number: 1,
  stem: "What does this print?\n\n```python\nprint(2 + 3)\n```",
  images: [],
  options: [
    { index: 2, text: "`6`" },
    { index: 0, text: "`5`" },
    { index: 1, text: "`23`" },
  ],
  multiple: false,
  points: 4,
  negativeMarks: 1,
  answer: "",
  review: null,
  ...over,
});

const SHEET: McqSheet = {
  started: true,
  maxScore: 7,
  score: null,
  mcqs: [
    mcq({}),
    mcq({ id: "q_2", number: 2, stem: "Look at the bars.\n\n[[img:1]]\n\nWhich are right?", images: [{ media: "a".repeat(64), alt: "Five bars" }], options: [{ index: 0, text: "First" }, { index: 1, text: "Second" }], multiple: true, points: 3, negativeMarks: 0 }),
  ],
};

describe("a contest's MCQs on the attempt's page", () => {
  it("shows the question's code and pictures, options in the attempt's order, and saves the original positions", async () => {
    const onAnswer = vi.fn();
    const { container } = render(<McqSheetView sheet={SHEET} attemptId="att-1" disabled={false} saving={{}} onAnswer={onAnswer} />);
    expect(container.querySelector("pre")?.textContent).toContain("print(2 + 3)");
    expect(screen.getByText("Choose one option. A blank answer loses nothing.")).toBeInTheDocument();
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(3);
    // The second option shown is the one written first: an answer names it as 0.
    await userEvent.click(radios[1]!);
    expect(onAnswer).toHaveBeenLastCalledWith(SHEET.mcqs[0], "0");
    expect(await violations(container)).toEqual([]);

    await userEvent.click(screen.getByRole("button", { name: "Question 2" }));
    expect(screen.getByRole("img", { name: "Five bars" })).toHaveAttribute("src", `/api/media/${"a".repeat(64)}`);
    const boxes = screen.getAllByRole("checkbox");
    await userEvent.click(boxes[1]!);
    expect(onAnswer).toHaveBeenLastCalledWith(SHEET.mcqs[1], "1");
    await userEvent.click(screen.getByRole("button", { name: "Mark for review" }));
    expect(screen.getByRole("button", { name: "Question 2, marked for review" })).toBeInTheDocument();
    expect(await violations(container)).toEqual([]);
  });

  it("shows the right options and the marks once the results are published", () => {
    const reviewed: McqSheet = { ...SHEET, score: 3, mcqs: [mcq({ answer: "2", review: { correct: [0], score: -1 } })] };
    render(<McqSheetView sheet={reviewed} attemptId="att-1" disabled={false} saving={{}} onAnswer={() => {}} />);
    expect(screen.getByText("You scored -1 of 4.")).toBeInTheDocument();
    expect(screen.getAllByRole("radio").every((r) => (r as HTMLInputElement).disabled)).toBe(true);
    expect(screen.getByLabelText("Right option")).toBeInTheDocument();
  });

  it("opens at once in a contest of MCQs alone, and records an answer through the client", async () => {
    const answerMcq = vi.fn(async (_id: string, answer: string) => ({ answer }));
    const client = { mcqs: async () => SHEET, answerMcq } as unknown as ContestClient;
    render(wrap(<McqDock client={client} attemptId="att-2" hidden={false} alone />));
    const sheet = await screen.findByRole("region", { name: "MCQs" });
    await userEvent.click(within(sheet).getAllByRole("radio")[0]!);
    await waitFor(() => expect(answerMcq).toHaveBeenCalledWith("q_1", "2"));
    expect(await within(sheet).findByText("Saved")).toBeInTheDocument();
    expect(within(sheet).getByText(/1 of 2 answered/)).toBeInTheDocument();
  });
});
