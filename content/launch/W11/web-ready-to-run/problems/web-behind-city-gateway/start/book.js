import { randomUUID } from "node:crypto";

// The book of pickups that are waiting. One address may have two of them.
const pickups = new Map();
const room = Number(process.env.DISK_LEFT ?? 1000);

/** Writes a pickup in the book and gives it back, or null when two from this address are waiting already. */
export function addPickup({ street, address }) {
  const waiting = [...pickups.values()].filter((pickup) => pickup.address === address);
  if (waiting.length >= 2) return null;
  if (pickups.size >= room) throw new Error("cannot write /srv/cuttack/pickups.csv: the disk is full");
  const pickup = { id: randomUUID(), street, address };
  pickups.set(pickup.id, pickup);
  return pickup;
}

export const findPickup = (id) => pickups.get(id);
