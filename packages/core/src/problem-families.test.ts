import { describe, expect, it } from "vitest";
import { FAMILY_SCREEN, familyOf, familySql, PROBLEM_FAMILIES } from "./problem-families.js";
import { LEARN_SCREEN_IDS } from "./learn-config.js";

describe("the families of problems", () => {
  it("are told by how a slug starts, and by nothing in its middle", () => {
    expect(["ml-one-neuron", "web-card", "fde-the-first-file", "lld-parking-lot", "html-ml-page", "mlops", "cs-lld-basics", "learn-web-basics", "two-sum", ""].map(familyOf)).toEqual(["ml", "web", "fde", "lld", "dsa", "dsa", "dsa", "dsa", "dsa", "dsa"]);
  });

  it("say the same in SQL", () => {
    expect(familySql("p.slug")).toBe("(CASE WHEN p.slug LIKE 'ml-%' THEN 'ml' WHEN p.slug LIKE 'web-%' THEN 'web' WHEN p.slug LIKE 'fde-%' THEN 'fde' WHEN p.slug LIKE 'lld-%' THEN 'lld' ELSE 'dsa' END)");
  });

  it("each have a screen of Learn's", () => {
    for (const family of PROBLEM_FAMILIES) expect(LEARN_SCREEN_IDS).toContain(FAMILY_SCREEN[family]);
  });
});
