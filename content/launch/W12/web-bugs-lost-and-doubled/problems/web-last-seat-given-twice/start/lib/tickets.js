import { randomUUID } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

// The numbers come from the ticket machine at the counter, which takes a moment for each.
export async function nextTicket() {
  await wait(30);
  return `SG-${randomUUID().slice(0, 8).toUpperCase()}`;
}
