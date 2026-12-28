import { setTimeout as wait } from "node:timers/promises";

// The office's book of tokens. It is in the memory of the process that imports it.
const lines = [];

// Writes { token, name, counter } down. A long name takes longer.
export async function writeDown(line) {
  await wait(4 * line.name.length);
  lines.push(line);
}

// All that is written down, by token.
export function readBook() {
  return lines.toSorted((a, b) => a.token - b.token);
}
