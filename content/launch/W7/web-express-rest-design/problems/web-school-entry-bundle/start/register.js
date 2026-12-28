import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The register of the meet, as it stands in meet.json when the server starts.
const { events, entries } = JSON.parse(readFileSync("meet.json", "utf8"));

// A copy of the register as it is now: { events: [{ id, seats }], entries: [{ id, athlete, event }] }.
// `seats` is how many athletes an event can take in all.
export async function load() {
  await wait(20);
  return structuredClone({ events, entries });
}

// Saves a list of { athlete, event } in one go and gives them back, each with its id.
// It asks no questions: a full event becomes fuller.
export async function addEntries(list) {
  await wait(20);
  const added = list.map(({ athlete, event }, i) => ({ id: entries.length + 1 + i, athlete, event }));
  entries.push(...added);
  return structuredClone(added);
}
