import { readFileSync } from "node:fs";

// The officials of the meet. The ids are numbers.
const officials = JSON.parse(readFileSync("officials.json", "utf8"));

export const all = () => officials;

export const find = (id) => officials.find((official) => official.id === id);

export function add(fields) {
  const official = { id: officials.length + 1, ...fields };
  officials.push(official);
  return official;
}

export function replace(changed) {
  officials[officials.findIndex((official) => official.id === changed.id)] = changed;
}
