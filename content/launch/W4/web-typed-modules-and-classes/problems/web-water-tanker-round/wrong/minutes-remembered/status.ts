import type { Status, Stop } from "./types";

const words: Record<Status, string> = {
  waiting: "Still to come",
  coming: "On the way",
  filled: "Tanks filled",
};

function time(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

class StatusText {
  minutes?: number;

  line(stop: Stop): string {
    this.minutes = stop.minutes ?? this.minutes;
    const word = words[stop.status];
    return this.minutes === undefined ? word : `${word}, ${time(this.minutes)}`;
  }
}

const statusText = new StatusText();

/** What the board says about one stop. */
export function statusLine(stop: Stop): string {
  return statusText.line(stop);
}
