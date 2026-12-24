import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { CandidateCodeQuestion } from "@parikshaa/core/browser";
import { Broken } from "../Broken.tsx";
import { CodeAnswer, readCodeAnswer } from "./CodeAnswer.tsx";

/** The editor's file never comes during an exam: the plain text box stays, and the exam with it. */

vi.mock("./CodeEditor.tsx", () => {
  throw new Error("403");
});

const question = { id: "sum", kind: "code", stem: "Print the sum.", maxScore: 10, language: "python", languages: ["python"], starter: "# here\n", starters: { python: "# here\n" }, function: null, inputFormat: null, outputFormat: null, constraints: null, samples: [{ input: "2 3", output: "5", explanation: null }] } as unknown as CandidateCodeQuestion;

beforeEach(() => vi.spyOn(console, "error").mockImplementation(() => undefined));
afterEach(() => vi.restoreAllMocks());

it("keeps the exam's page and answers in a plain text box, with the editor's keys", async () => {
  const onRun = vi.fn(() => new Promise<never>(() => undefined));
  let kept = "";
  function Exam() {
    const [value, setValue] = useState("");
    kept = value;
    return <CodeAnswer question={question} value={value} disabled={false} onChange={setValue} onRun={onRun} />;
  }
  render(<Broken><p>Question 1 of 3</p><Exam /></Broken>);
  const first = screen.getByRole<HTMLTextAreaElement>("textbox", { name: /code/i });
  first.focus();
  fireEvent.change(first, { target: { value: "print" } });
  first.setSelectionRange(2, 4);
  // The three tries are over.
  await new Promise((done) => setTimeout(done, 3200));
  // Typed in all along: the box that took its place has the focus and the caret, or the next keys would be shortcuts.
  const second = screen.getByRole<HTMLTextAreaElement>("textbox", { name: /code/i });
  expect(second).not.toBe(first);
  expect(second).toHaveFocus();
  expect([second.value, second.selectionStart, second.selectionEnd]).toEqual(["print", 2, 4]);
  expect(screen.getByText("Question 1 of 3")).toBeInTheDocument();
  const box = screen.getByRole("textbox", { name: /code/i });
  fireEvent.change(box, { target: { value: "print(5)" } });
  expect(readCodeAnswer(kept, question).source).toBe("print(5)");
  fireEvent.keyDown(box, { key: "Enter", ctrlKey: true });
  expect(onRun).toHaveBeenCalledTimes(1);
}, 15_000);
