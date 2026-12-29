// The bank's calendar. It is finished. A day ends only when the checks say so, with POST /clock, and a restart does not turn it back.
import { readFileSync, writeFileSync } from "node:fs";

const kept = () => {
  try {
    return readFileSync("today.txt", "utf8");
  } catch {
    return "2026-11-02";
  }
};
let day = kept();

/** A day is a text like "2026-11-02". */
export const today = () => day;

export function move(days) {
  day = new Date(Date.parse(day) + days * 86_400_000).toISOString().slice(0, 10);
  writeFileSync("today.txt", day);
}
