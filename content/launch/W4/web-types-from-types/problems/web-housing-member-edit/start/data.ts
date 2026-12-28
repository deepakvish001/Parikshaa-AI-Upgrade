/** One flat's entry in the register of Sahyadri Society. */
export interface Member {
  id: string;
  name: string;
  flat: string;
  stays: "owner" | "tenant";
  vehicles: number;
  /** For the office only. */
  note: string;
}

export const members: readonly Member[] = [
  { id: "M-1", name: "Farida Shaikh", flat: "A-102", stays: "owner", vehicles: 1, note: "" },
  { id: "M-2", name: "Thomas Varghese", flat: "B-304", stays: "tenant", vehicles: 0, note: "Works nights, call after 4 pm" },
  { id: "M-3", name: "Harleen Kaur", flat: "C-201", stays: "owner", vehicles: 2, note: "Has the terrace key" },
  { id: "M-4", name: "Nilesh Gaikwad", flat: "A-405", stays: "tenant", vehicles: 1, note: "" },
];

/** A change typed up in the office. Its `id` is the number of the paper, not of a member. */
export const officePaper = { id: "PAPER-77", flat: "B-305", vehicles: 1 };
