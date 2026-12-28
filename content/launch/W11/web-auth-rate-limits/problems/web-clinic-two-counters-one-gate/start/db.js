import { setTimeout as wait } from "node:timers/promises";
import { now } from "./bench.js";

// Stands for the database that both servers share. Each call takes 15 ms, and rows whose end has come are gone.
export const rows = new Map(); // key -> { count, endsAt }

async function visit() {
  await wait(15);
  for (const [key, row] of rows) if (row.endsAt <= now()) rows.delete(key);
}

/** The count under this key, 0 if there is none. */
export async function get(key) {
  await visit();
  return rows.get(key)?.count ?? 0;
}

/** Writes a count. endsAt is in milliseconds. */
export async function set(key, count, endsAt) {
  await visit();
  rows.set(key, { count, endsAt });
}

/** Adds one in a single step and gives the new count. The first add makes the row and fixes its end (milliseconds). */
export async function add(key, endsAt) {
  await visit();
  const row = rows.get(key) ?? { count: 0, endsAt };
  row.count += 1;
  rows.set(key, row);
  return row.count;
}
