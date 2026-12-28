import { readFile, writeFile } from "node:fs/promises";
import { setTimeout as pause } from "node:timers/promises";

const FILE = "data/bookings.json";
const DISK = 30; // ms: the file lies on the computer in the office, one network away

let list;

export async function readAll() {
  if (!list) {
    await pause(DISK);
    list = JSON.parse(await readFile(FILE, "utf8"));
  }
  return list;
}

export async function find(id) {
  const list = await readAll();
  return list.find((booking) => booking.id === id);
}

// Puts the booking in the place of the one with the same number.
export async function save(booking) {
  const list = await readAll();
  const changed = list.map((old) => (old.id === booking.id ? booking : old));
  await pause(DISK);
  await writeFile(FILE, JSON.stringify(changed, null, 2));
}
