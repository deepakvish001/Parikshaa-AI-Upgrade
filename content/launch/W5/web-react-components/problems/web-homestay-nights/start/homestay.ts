import type { Day } from "./dates";

export const today: Day = "2027-04-08";

/** For one night, in rupees. */
export const price = 1500;

/** The nights that other guests have booked. The night of a day begins on its evening. */
export const booked: readonly Day[] = [
  "2027-04-16",
  "2027-04-17",
  "2027-04-24",
  "2027-05-03",
  "2027-05-04",
  "2027-05-21",
];
