import type { Stop } from "./types";

// The office writes the status as a word.
export const morning: Stop[] = [
  { place: "Gulmohar Block", litres: 2000, status: "filled" },
  { place: "Neem Block", litres: 1500, status: "coming", minutes: 10 },
  { place: "Ashoka Block", litres: 3000, status: "waiting", minutes: 45 },
  { place: "Palash Block", litres: 1000, status: "waiting", minutes: 95 },
  { place: "Health centre", litres: 500, status: "waiting" },
];

export const evening: Stop[] = [
  { place: "Neem Block", litres: 1500, status: "coming", minutes: 0 },
  { place: "Community kitchen", litres: 1000, status: "filled" },
  { place: "Gulmohar Block", litres: 2000, status: "waiting", minutes: 59 },
  { place: "Ashoka Block", litres: 2500, status: "waiting", minutes: 60 },
  { place: "Night shelter", litres: 500, status: "waiting", minutes: 130 },
];
