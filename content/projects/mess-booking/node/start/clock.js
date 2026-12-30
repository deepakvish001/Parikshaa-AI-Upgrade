// The clock. It is finished. It stands still until the checks move it with POST /clock, and a restart does not set it back.
import { readFileSync, writeFileSync } from "node:fs";

const kept = () => {
  try {
    return Number(readFileSync("clock.txt", "utf8"));
  } catch {
    return Date.parse("2026-11-02T04:30:00Z"); // 2 November 2026, ten in the morning in India
  }
};
let time = kept();

export const now = () => time;

export function move(minutes) {
  time += minutes * 60_000;
  writeFileSync("clock.txt", String(time));
}
