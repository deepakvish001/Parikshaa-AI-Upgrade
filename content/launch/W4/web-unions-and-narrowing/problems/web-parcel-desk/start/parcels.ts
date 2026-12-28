/** On a shelf, until someone comes for it. */
export interface Waiting {
  kind: "waiting";
  name: string;
  shelf: number;
}

/** Handed over. `by` is there only when a friend took it. */
export interface Collected {
  kind: "collected";
  name: string;
  by?: string;
}

/** Gone back to the sender. */
export interface Returned {
  kind: "returned";
  name: string;
  reason: string;
}

export type Parcel = Waiting | Collected | Returned;

export const days: Record<string, Parcel[]> = {
  today: [
    { kind: "waiting", name: "Riya Shah", shelf: 4 },
    { kind: "collected", name: "Imran Ali", by: "Dev" },
    { kind: "returned", name: "Kabir Rao", reason: "wrong room" },
    { kind: "waiting", name: "Meher Gill", shelf: 2 },
  ],
  yesterday: [
    { kind: "collected", name: "Tara Bose" },
    { kind: "waiting", name: "Joseph Lobo", shelf: 0 },
    { kind: "returned", name: "Nisha Pal", reason: "box was open" },
    { kind: "collected", name: "Arjun Sen", by: "Farhan" },
  ],
};
