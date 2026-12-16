import { describe, expect, it } from "vitest";
import { escapeLike, normalizeSearchQuery, SEARCH_TYPES } from "./learn-search.js";

describe("Learn's search query", () => {
  it("reads 1 to 80 characters, trimmed, with runs of space and control characters made one space", () => {
    expect(normalizeSearchQuery("  two   sum\n")).toMatchObject({ text: "two sum", like: "two sum", types: SEARCH_TYPES, limit: 8 });
    expect(normalizeSearchQuery("")).toBeNull();
    expect(normalizeSearchQuery("   ")).toBeNull();
    expect(normalizeSearchQuery("x".repeat(81))).toBeNull();
    expect(normalizeSearchQuery(42)).toBeNull();
  });

  it("escapes LIKE's wildcards so a % or _ is looked for as itself", () => {
    expect(escapeLike("100%_done\\")).toBe("100\\%\\_done\\\\");
    expect(normalizeSearchQuery("a_b")?.like).toBe("a\\_b");
  });

  it("keeps the known types asked for, in order, and a limit from 1 to 20", () => {
    expect(normalizeSearchQuery("dp", "problem,course,nope")?.types).toEqual(["course", "problem"]);
    expect(normalizeSearchQuery("dp", ["company"])?.types).toEqual(["company"]);
    expect(normalizeSearchQuery("dp", "nope")?.types).toEqual(SEARCH_TYPES);
    expect(normalizeSearchQuery("dp", undefined, "50")?.limit).toBe(20);
    expect(normalizeSearchQuery("dp", undefined, 0)?.limit).toBe(1);
    expect(normalizeSearchQuery("dp", undefined, 2.5)?.limit).toBe(8);
  });
});
