import { describe, expect, it } from "vitest";
import { checkProblem, lineDiff, marksOf, planReady, requestMarks } from "./ai-work.js";

describe("work with AI: the plain rules", () => {
  it("takes a check only when a test could prove it", () => {
    expect(checkProblem("  ")).toBe("Not written yet");
    expect(checkProblem("The time is shown correctly")).toMatch(/No example/);
    expect(checkProblem("shows 1:00")).toMatch(/little more/);
    expect(checkProblem("07:30 UTC shows 1:00 pm")).toBeNull();
  });

  it("opens the helper once every ticket has a check and something is left out on purpose", () => {
    const tickets = [{ id: "T-1" }, { id: "T-2" }];
    const checks = { "T-1": "2 plates cost ₹42 in all", "T-2": "Sent twice it is saved 1 time" };
    expect(planReady({ checks, not: "Old orders", risk: "" }, tickets)).toBe(true);
    expect(planReady({ checks, not: " ", risk: "" }, tickets)).toBe(false);
    expect(planReady({ checks: { "T-1": checks["T-1"] }, not: "Old orders", risk: "" }, tickets)).toBe(false);
  });

  it("says what a request had", () => {
    const marks = (text: string) => requestMarks(text, ["bill.js", "time.js"], ["T-101", "T-103"]);
    expect(marks("fix it")).toEqual({ file: false, ticket: false, result: false, check: false });
    expect(marksOf(marks("In Time.js, t-103: 07:30 UTC must show 1:00 pm"))).toBe(4);
    expect(marks("Showtime is wrong in bill.js")).toMatchObject({ file: true, result: false });
  });

  it("shows only the lines round a change", () => {
    expect(lineDiff("a\nb\nc\nd\ne\n", "a\nb\nX\nd\ne\n")).toEqual([
      { kind: " ", text: "b" },
      { kind: "-", text: "c" },
      { kind: "+", text: "X" },
      { kind: " ", text: "d" },
    ]);
    expect(lineDiff("a\n", "a")).toEqual([]);
  });
});
