import { readFile } from "node:fs/promises";

// Every booking of the ground, the earliest start first.
export async function allBookings() {
  const list = JSON.parse(await readFile("data/bookings.json", "utf8"));
  return list.sort((a, b) => a.start.localeCompare(b.start));
}
