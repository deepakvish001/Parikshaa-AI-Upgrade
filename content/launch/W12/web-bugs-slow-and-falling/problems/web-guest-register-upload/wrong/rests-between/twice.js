import { setImmediate as breathe } from "node:timers/promises";

const tidy = (name) => name.trim().replace(/\s+/g, " ").toLowerCase();

const same = (one, other) => one.idNo === other.idNo && tidy(one.name) === tidy(other.name);

export async function seenTwice(guests) {
  const found = [];
  for (const guest of guests) {
    await breathe();
    const visits = guests.filter((other) => same(guest, other));
    if (visits.length > 1 && visits[0] === guest) {
      found.push({ name: guest.name, lines: visits.map((visit) => visit.line) });
    }
  }
  return found;
}
