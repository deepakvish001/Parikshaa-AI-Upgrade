import { describe, expect, it } from "vitest";
import { near } from "@parikshaa/runner";
// @ts-expect-error a plain script, without types
import { toleranceFor } from "../../../scripts/content-tolerance.mjs";

describe("a tolerance beside printed decimals", () => {
  it("is two steps where it was one, and otherwise the writer's", () => {
    expect(toleranceFor(0.000001, 'print("%.6f" % x)')).toBe(0.000002);
    expect(toleranceFor(0.0001, 'print("%.4f" % x)')).toBe(0.0002);
    expect(toleranceFor(0.000001, 'print(f"{x:.4f} {y:.6f}")')).toBe(0.000002);
    expect(toleranceFor(0.000001, 'print("%.9f" % x)')).toBe(0.000001);
    expect(toleranceFor(0.001, 'print("%.6f" % x)')).toBe(0.001);
    expect(toleranceFor(0.000001, "print(x)")).toBe(0.000001);
  });

  it("leaves an answer that is exact as printed alone: never 0.02 beside %.2f, or 2 beside %.0f", () => {
    for (const d of [0, 1, 2, 3, 4]) expect(toleranceFor(0.000001, `print("%.${d}f" % x)`)).toBe(0.000001);
  });

  it("accepts any two answers that round one step apart", () => {
    for (let k = 1; k < 1_000_000; k += 997) expect(near(k / 1e6, (k + 1) / 1e6, 0.000002)).toBe(true);
  });
});
