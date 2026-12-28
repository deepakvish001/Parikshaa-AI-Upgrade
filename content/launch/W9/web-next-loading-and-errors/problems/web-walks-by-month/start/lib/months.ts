export interface Month {
  id: string;
  name: string;
}

export const MONTHS: Month[] = [
  { id: "may", name: "May" },
  { id: "june", name: "June" },
  { id: "october", name: "October" },
];

/** The month of an address; May when none is given, or one that is not in the list. */
export const monthOf = (id?: string): Month => MONTHS.find((month) => month.id === id) ?? MONTHS[0];
