import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ContestClient, ContestMcq, McqSheet } from "./client.ts";
import { ApiError } from "../api.ts";
import { ContestMcqResult } from "./ContestMcqResult.tsx";
import { answerSender, McqDock, McqSheetView } from "./ContestMcqs.tsx";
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

  it("sends one answer at a time per question: the newest choice waits and is sent last, so a slow first save cannot win", async () => {
    const sent: string[] = [];
    const releases: (() => void)[] = [];
    const done = vi.fn();
    const send = answerSender(
      (id, answer) =>
        new Promise<void>((resolve) => {
          sent.push(`${id}=${answer}`);
          releases.push(resolve);
        }),
      done,
    );
    const first = send("q_1", "0");
    void send("q_1", "0,1");
    void send("q_1", "0,1,2");
    const other = send("q_2", "1");
    expect(sent).toEqual(["q_1=0", "q_2=1"]);
    releases[0]!();
    await waitFor(() => expect(sent).toEqual(["q_1=0", "q_2=1", "q_1=0,1,2"]));
    releases[1]!();
    releases[2]!();
    await Promise.all([first, other]);
    expect(done.mock.calls).toEqual([
      ["q_2", true],
      ["q_1", true],
    ]);
    const failing = answerSender(async () => Promise.reject(new ApiError(500, "x")), done);
    await failing("q_3", "0");
    expect(done).toHaveBeenLastCalledWith("q_3", false);
  });
});

describe("the MCQs on a learner's result", () => {
  const item = { number: 1, stem: "Which is O(log n)?\n\n```python\nbisect(a, x)\n```", images: [], options: ["Binary search", "Linear scan"], points: 2, negativeMarks: 0, multiple: false, chosen: [0] };
  it("says how many were answered until the results are published, then shows the marks and the right options", async () => {
    const { container, rerender } = render(<ContestMcqResult mcq={{ questions: 1, maxScore: 2, answered: 1, score: null, items: [{ ...item, correct: null, score: null }] }} />);
    expect(screen.getByText("You answered 1 of 1. Your marks show here when the results are published.")).toBeInTheDocument();
    expect(screen.getByText("MCQ marks are counted separately from the scoreboard's rank.")).toBeInTheDocument();
    expect(screen.queryByRole("radio")).toBeNull();
    rerender(<ContestMcqResult mcq={{ questions: 1, maxScore: 2, answered: 1, score: 2, items: [{ ...item, correct: [0], score: 2 }] }} />);
    expect(screen.getByText("You scored 2 of 2 marks, answering 1 of 1.")).toBeInTheDocument();
    expect(container.querySelector("pre")?.textContent).toContain("bisect(a, x)");
    expect(screen.getByLabelText("Right option")).toBeInTheDocument();
    expect(screen.getAllByRole("radio").every((r) => (r as HTMLInputElement).disabled)).toBe(true);
    expect(await violations(container)).toEqual([]);
  });
});
