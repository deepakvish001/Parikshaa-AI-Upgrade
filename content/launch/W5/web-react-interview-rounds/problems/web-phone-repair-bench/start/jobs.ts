export type ListId = "received" | "bench" | "waiting" | "ready";

/** A list of the board. `limit` is the most phones it holds, `null` means any number. */
export type List = { id: ListId; title: string; limit: number | null };

export type Job = { id: number; owner: string; fault: string; colour: string };

/** The four lists, from left to right. */
export const lists: List[] = [
  { id: "received", title: "Received", limit: null },
  { id: "bench", title: "On the bench", limit: 3 },
  { id: "waiting", title: "Waiting for a part", limit: null },
  { id: "ready", title: "Ready", limit: null },
];

/** The phones in the shop this morning, each list from top to bottom. */
export const morning: Record<ListId, Job[]> = {
  received: [
    { id: 1, owner: "Asha", fault: "Cracked screen", colour: "#2f6fd0" },
    { id: 2, owner: "Joseph", fault: "No sound", colour: "#10291b" },
    { id: 3, owner: "Meena", fault: "Battery swells", colour: "#c9368c" },
    { id: 4, owner: "Salim", fault: "Blurred camera", colour: "#8a8f86" },
  ],
  bench: [
    { id: 5, owner: "Farida", fault: "Will not charge", colour: "#d9622b" },
    { id: 6, owner: "Gopal", fault: "Fell in a bucket", colour: "#2f6fd0" },
  ],
  waiting: [{ id: 7, owner: "Harpreet", fault: "Broken back glass", colour: "#7a45b8" }],
  ready: [
    { id: 8, owner: "Kavita", fault: "New speaker", colour: "#c9368c" },
    { id: 9, owner: "Imran", fault: "New power button", colour: "#10291b" },
  ],
};

let last = 9;

/** A new card for a phone that has just come in. Each call gives a new `id`. */
export function newJob(owner: string): Job {
  last += 1;
  return { id: last, owner, fault: "Not opened yet", colour: "#8a8f86" };
}
