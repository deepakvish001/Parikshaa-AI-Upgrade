import { describe, expect, it } from "vitest";
import { withEdits, withoutCode } from "./project-agent.js";

describe("a change put into a file", () => {
  it("replaces what stands there once, one edit after the other", () => {
    expect(withEdits("a\nb\nc\n", [{ find: "b", replace: "B" }, { find: "B\nc", replace: "B\nC" }])).toBe("a\nB\nC\n");
    // Nothing in the text is read as a pattern.
    expect(withEdits("cost: $5", [{ find: "$5", replace: "$& $1" }])).toBe("cost: $& $1");
  });
  it("does not guess: not there, there twice, or nothing to find", () => {
    expect(withEdits("a b", [{ find: "c", replace: "d" }])).toBeNull();
    expect(withEdits("aa", [{ find: "a", replace: "b" }])).toBeNull();
    // Overlapping counts as twice.
    expect(withEdits("aaa", [{ find: "aa", replace: "b" }])).toBeNull();
    expect(withEdits("a", [{ find: "", replace: "b" }])).toBeNull();
    expect(withEdits("a", [])).toBeNull();
    // The first fits and the second does not: none of it.
    expect(withEdits("a b", [{ find: "a", replace: "x" }, { find: "a", replace: "y" }])).toBeNull();
  });
  it("makes a new file, or fills an empty one, from one edit", () => {
    expect(withEdits(undefined, [{ find: "", replace: "new" }])).toBe("new");
    expect(withEdits("", [{ find: "", replace: "new" }])).toBe("new");
    expect(withEdits(undefined, [{ find: "x", replace: "new" }])).toBeNull();
  });
});

describe("an answer where Sahayak only explains", () => {
  it("keeps the words and leaves the blocks of code out", () => {
    const answer = withoutCode("Look at `hold()`.\n\n```js\nconst secret = 1;\n```\n\nThen the clock.\n~~~\nmore();\n```\nstill();\n~~~\nEnd");
    expect(answer).toContain("Look at `hold()`.");
    expect(answer).toContain("Then the clock.");
    expect(answer).toContain("End");
    expect(answer).not.toMatch(/secret|more\(|still\(/);
  });
  it("leaves out a block that was never closed", () => {
    expect(withoutCode("Words\n```js\nlet a = 1;")).not.toContain("let a");
  });
});
