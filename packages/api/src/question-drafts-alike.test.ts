import { describe, expect, it } from "vitest";
import { builtInLibrary } from "./library-content.js";
import { likeness, TOO_ALIKE, tooAlike, wordingOf } from "./question-drafts-alike.js";

/** How alike two questions are in wording (F16). */

const score = (a: string, b: string) => likeness(wordingOf(a), wordingOf(b));

describe("how alike two questions are", () => {
  it("takes the same question with other figures, layout or small words as the same", () => {
    expect(score("A train covers 180 km in 2.5 hours. What is its average speed in km/h?", "A train covers 240 km in 3 hours.  What is its average speed in km/h?")).toBe(1);
    expect(score("What is `-7 % 2` in Java?", "What is -9 % 4 in Java?")).toBe(1);
    expect(score("Which index makes this query on the orders table fast?", "Which index would make the query on this orders table fast?")).toBeGreaterThan(0.6);
    expect(score("A queue keeps payout jobs; a worker dies after paying and before it confirms. What stops the job being paid twice?", "A queue keeps payout jobs. A worker dies after paying, before it confirms. What stops a job from being paid twice?")).toBeGreaterThanOrEqual(TOO_ALIKE);
  });

  it("keeps apart questions that only share a subject, and short ones that share a form", () => {
    expect(score("What is a process?", "What is a thread?")).toBe(0);
    expect(score("Which traversal of a binary search tree gives its keys in sorted order?", "Which operation on a binary search tree takes the longest in the worst case?")).toBeLessThan(TOO_ALIKE);
    expect(score("", "")).toBe(0);
  });

  it("finds no two alike among the Library's own questions, and each alike itself", () => {
    const wordings = builtInLibrary().map((q) => wordingOf(q.question.stem));
    expect(wordings.length).toBeGreaterThan(100);
    wordings.forEach((w, i) => {
      expect(tooAlike(w, wordings.slice(0, i))).toBe(false);
      expect(tooAlike(w, [w])).toBe(true);
    });
  });
});
