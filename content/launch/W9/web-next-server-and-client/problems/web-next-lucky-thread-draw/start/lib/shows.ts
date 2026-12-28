export type Show = { name: string; startsAt: string };

/** The two shows at the big loom. +05:30 is the time in India. */
export const shows: Show[] = [
  { name: "Evening weaving", startsAt: "2027-01-15T18:30:00+05:30" },
  { name: "Dawn warping", startsAt: "2027-01-17T05:15:00+05:30" },
];
