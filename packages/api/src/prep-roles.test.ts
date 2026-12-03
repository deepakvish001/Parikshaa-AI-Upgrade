import { describe, expect, it } from "vitest";
import { fitsRole } from "./prep-roles.js";

/** A role's topics, judged from a problem's brief: its tags, kind and default language (no question body). */

describe("fitsRole", () => {
  const brief = (tags: string[], kind: "code" | "mcq", language: string | null) => ({ tags, kind, language });

  it("fits a problem on one of the role's patterns", () => {
    expect(fitsRole("data", brief(["sorting"], "mcq", null))).toBe(true);
    expect(fitsRole("frontend", brief(["sorting"], "mcq", null))).toBe(false);
  });

  it("fits an SQL code problem to a role that writes SQL, by its default language", () => {
    expect(fitsRole("backend", brief([], "code", "sql"))).toBe(true);
    expect(fitsRole("data", brief([], "code", "sql"))).toBe(true);
    expect(fitsRole("frontend", brief([], "code", "sql"))).toBe(false);
    expect(fitsRole("data", brief([], "code", "python"))).toBe(false);
  });

  it("fits nothing to no role, or to the general one", () => {
    expect(fitsRole(null, brief(["sorting"], "code", "sql"))).toBe(false);
    expect(fitsRole("sde", brief(["sorting"], "code", "sql"))).toBe(false);
  });
});
