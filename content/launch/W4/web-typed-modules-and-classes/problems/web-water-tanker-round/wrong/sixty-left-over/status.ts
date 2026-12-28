import type { Status, Stop } from "./types";

const words: Record<Status, string> = {
  waiting: "Still to come",
  coming: "On the way",
  filled: "Tanks filled",
};

function time(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (minutes <= 60) return `${minutes} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/** What the board says about one stop. */
export function statusLine(stop: Stop): string {
  const word = words[stop.status];
  return stop.minutes === undefined ? word : `${word}, ${time(stop.minutes)}`;
}
