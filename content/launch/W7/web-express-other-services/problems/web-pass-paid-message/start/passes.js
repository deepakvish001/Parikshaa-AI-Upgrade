import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The register of passes. passes.json says how many days are left, and how often adding fails before it works.
const passes = new Map(Object.entries(JSON.parse(readFileSync("passes.json", "utf8"))));

export const daysOf = (no) => passes.get(no)?.days ?? 0;

// Adds the days in one step, after 50 ms. When it rejects, nothing was added.
export async function addDays(no, days) {
  await wait(50);
  const pass = passes.get(no) ?? { days: 0 };
  if (pass.failures > 0) {
    pass.failures -= 1;
    throw new Error("The register of passes is busy");
  }
  pass.days += days;
  passes.set(no, pass);
}
