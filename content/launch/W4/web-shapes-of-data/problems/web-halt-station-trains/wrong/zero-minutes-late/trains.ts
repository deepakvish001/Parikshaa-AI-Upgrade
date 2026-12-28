import type { Train } from "./train";

/** Copied from the station master's paper. */
export const trains: Train[] = [
  { name: "Bhimsar Passenger", leaves: "06:40", platform: 1, late: 0 },
  { name: "Rewal Shuttle", leaves: "07:15", platform: 2, late: 25 },
  { name: "Kalsi Local", leaves: "08:05", platform: 3, late: 0 },
  { name: "Panwari Express", leaves: "09:30", platform: 1, late: 12 },
  { name: "Morna Passenger", leaves: "10:20", platform: 2, late: 8 },
];
