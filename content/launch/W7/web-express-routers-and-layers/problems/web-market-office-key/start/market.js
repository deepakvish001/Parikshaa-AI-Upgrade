import { readFileSync } from "node:fs";

// Every stall: {id, name, due}. `due` is the rent in rupees that is still to be paid.
export const stalls = JSON.parse(readFileSync("stalls.json", "utf8"));
