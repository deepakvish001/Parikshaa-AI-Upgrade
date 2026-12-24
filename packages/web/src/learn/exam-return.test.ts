// @vitest-environment node
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

/** The landing page's one line of script (public/exam-return.js): a reload at the site's address in a tab with an exam open goes back to the exam. */

const source = readFileSync(join(__dirname, "../../public/exam-return.js"), "utf8");
const app = readFileSync(join(__dirname, "../App.tsx"), "utf8");
function run(kept: Record<string, string>) {
  const replace = vi.fn();
  new Function("sessionStorage", "location", source)({ getItem: (key: string) => kept[key] ?? null }, { replace });
  return replace.mock.calls;
}

describe("the landing page's return to an exam", () => {
  it("goes to the exam app only with an exam in this tab, by the keys the exam app keeps", () => {
    expect(run({})).toEqual([]);
    for (const key of ["parikshaa.attempt-token", "parikshaa.invite"]) {
      expect(app).toContain(`"${key}"`);
      expect(run({ [key]: "x" })).toEqual([["/exam"]]);
    }
  });
});
