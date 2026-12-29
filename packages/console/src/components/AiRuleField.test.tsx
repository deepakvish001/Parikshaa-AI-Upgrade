import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { Question } from "@parikshaa/core/browser";
import { changeKind, QuestionFields } from "./QuestionFields.tsx";

/** What a question says of AI (docs/HIRE-V2.md §10 M3): the candidate is shown it at the question. */
const code = { id: "q1", kind: "code", stem: "Find a duplicate.", maxScore: 10, rubric: [], language: "python" } as unknown as Question;
const field = () => screen.getByRole("combobox", { name: "AI on this question" });

describe("the AI rule of a question", () => {
  it("is none until it is chosen, in words that fit an exam of a college and a job's test, and can be taken back", () => {
    const onChange = vi.fn();
    const { rerender } = render(<QuestionFields question={code} onChange={onChange} />);
    expect(field()).toHaveDisplayValue("No rule of its own");
    expect(field()).toHaveAccessibleDescription(/a job's test goes by its round; any other exam says nothing of AI/);
    fireEvent.change(field(), { target: { value: "off" } });
    expect(onChange).toHaveBeenLastCalledWith({ ...code, aiRule: "off" });
    rerender(<QuestionFields question={{ ...code, aiRule: "off" }} onChange={onChange} />);
    fireEvent.change(field(), { target: { value: "" } });
    expect(onChange).toHaveBeenLastCalledWith(code);
  });

  it("cannot be off where the question offers the assistant, and stays when the kind changes", () => {
    render(<QuestionFields question={{ ...code, aiAssist: true } as Question} onChange={vi.fn()} />);
    expect(screen.getByRole("option", { name: "Not allowed" })).toBeDisabled();
    expect(changeKind({ ...code, aiRule: "allowed" }, "short").aiRule).toBe("allowed");
  });
});
