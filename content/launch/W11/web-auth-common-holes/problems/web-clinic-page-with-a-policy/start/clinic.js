import { readFileSync } from "node:fs";

const visits = new Map(Object.entries(JSON.parse(readFileSync("visits.json", "utf8"))));

export const freeSlots = ["10:20", "11:40", "17:00"];

/** { patient, advice } or undefined. `advice` is finished HTML from the doctors' old program. */
export function visitOf(ticket) {
  if (ticket === "visit-of-1999") throw new Error("The old archive is closed");
  return visits.get(ticket);
}
