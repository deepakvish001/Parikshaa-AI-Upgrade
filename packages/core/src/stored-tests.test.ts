import { describe, expect, it } from "vitest";
import { candidateQuestion } from "./candidate-view.js";
import { hasTests, sampleTests } from "./code.js";
import { questionId, type CodeQuestion, type CodeTest, type StoredTests } from "./domain.js";
import { validateQuestion } from "./validate.js";

/**
 * A code question whose tests are kept in storage (`storedTests`): the row
 * keeps a reference and the visible tests, the judge loads the rest. What
 * the core makes of one: its samples, whether it has tests, and when it is
 * valid.
 */

const SHA = "a".repeat(64);
const sample: CodeTest = { id: "samples-1", input: "3\n1 2 3\n", expected: "6\n", hidden: false, weight: 1, explanation: "1 + 2 + 3 = 6." };
const ref = (over: Partial<StoredTests> = {}): StoredTests => ({ sha256: SHA, count: 30, hidden: 29, bytes: 9_850_000, samples: [sample], ...over });
const stored = (over: Partial<StoredTests> = {}, q: Partial<CodeQuestion> = {}): CodeQuestion => ({
  id: questionId("canteen-queue-rotation"),
  kind: "code",
  stem: "Rotate the queue.",
  maxScore: 10,
  rubric: [],
  language: "python",
  storedTests: ref(over),
  ...q,
});
/** The same question with neither stored nor inline tests. */
const bare = (): CodeQuestion => {
  const { storedTests: _, ...rest } = stored();
  return rest;
};
const messages = (q: CodeQuestion) => validateQuestion(q, "q").map((p) => `${p.path}: ${p.message}`);

describe("a code question with its tests in storage", () => {
  it("shows its stored samples as examples, and nothing of the reference", () => {
    const view = candidateQuestion(stored());
    expect(view).toMatchObject({ kind: "code", samples: [{ input: "3\n1 2 3\n", output: "6\n", explanation: "1 + 2 + 3 = 6." }] });
    const json = JSON.stringify(view);
    for (const leak of [SHA, "storedTests", "9850000", "hidden"]) expect(json).not.toContain(leak);
  });

  it("gives its samples from the reference, or the visible inline tests", () => {
    expect(sampleTests(stored())).toEqual([sample]);
    expect(sampleTests({ ...bare(), tests: [sample, { ...sample, id: "h", hidden: true }] })).toEqual([sample]);
    expect(sampleTests(bare())).toEqual([]);
  });

  it("has tests by its reference's count, as by inline tests", () => {
    expect(hasTests(stored())).toBe(true);
    expect(hasTests({ ...bare(), tests: [] })).toBe(false);
    expect(hasTests({ ...bare(), tests: [sample] })).toBe(true);
  });

  it("is valid with no inline tests and no rubric", () => {
    expect(messages(stored())).toEqual([]);
  });

  it("refuses a reference that is not one: a sha that is not 64 hex, counts that do not add up, a sample that is hidden or repeats", () => {
    expect(messages(stored({ sha256: "../../etc/passwd" }))).toEqual([expect.stringContaining("storedTests.sha256")]);
    expect(messages(stored({ sha256: "A".repeat(64) }))).toEqual([expect.stringContaining("storedTests.sha256")]);
    expect(messages(stored({ count: 0, hidden: 0, samples: [] })).join("\n")).toContain("storedTests.count");
    expect(messages(stored({ hidden: 0 })).join("\n")).toContain("At least one test must be hidden");
    expect(messages(stored({ count: 31 })).join("\n")).toContain("storedTests.samples");
    expect(messages(stored({ samples: [{ ...sample, hidden: true }] })).join("\n")).toContain("storedTests.samples");
    expect(messages(stored({ count: 31, hidden: 29, samples: [sample, sample] })).join("\n")).toContain("Test ids must be unique");
    expect(messages(stored({ bytes: -1 })).join("\n")).toContain("storedTests.bytes");
    expect(messages(stored({ samples: [{ ...sample, weight: 0 }] })).join("\n")).toContain("weight");
  });

  it("refuses inline tests beside a reference: one place for the tests", () => {
    expect(messages(stored({}, { tests: [sample] })).join("\n")).toContain("storedTests");
  });

  it("still needs tests or a rubric when it has neither", () => {
    expect(messages(bare())).toEqual([expect.stringContaining("needs one or the other")]);
  });
});
