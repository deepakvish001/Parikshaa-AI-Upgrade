import { existsSync, readFileSync, writeFileSync } from "node:fs";

// The society's records: a list of rows, kept in store.json, so they outlive a restart. A row is any object you like.
// A filter such as { color: "red", old: false } fits every row in which these fields have exactly these values.
const FILE = "store.json";
let rows = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : [];

const fits = (filter) => (row) => Object.entries(filter).every(([name, value]) => row[name] === value);
const save = () => writeFileSync(FILE, JSON.stringify(rows, null, 2));

// Every call takes a moment, some longer than others. Each one is done as a whole: nothing comes between
// its filter and its change. Between two calls anything can happen.
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function insert(row) {
  await pause(20);
  rows.push(structuredClone(row));
  save();
}

/** A copy of the first row that fits, or null. */
export async function find(filter) {
  await pause(15);
  return structuredClone(rows.find(fits(filter)) ?? null);
}

/** Writes these fields into every row that fits. Gives back how many there were. */
export async function change(filter, fields) {
  await pause(15);
  const found = rows.filter(fits(filter));
  for (const row of found) Object.assign(row, structuredClone(fields));
  save();
  return found.length;
}

/** Removes every row that fits. Gives back how many there were. */
export async function remove(filter) {
  await pause(10);
  const before = rows.length;
  rows = rows.filter((row) => !fits(filter)(row));
  save();
  return before - rows.length;
}
