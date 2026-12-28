import { now } from "./clock.js";
import { askDepot, stopsOf } from "./depot.js";

const KEEP_MS = 20_000;

// stop -> { answer, keptAt }. answer is a promise; keptAt is null while the depot is still at work.
const kept = new Map();

const isGood = (entry) => entry !== undefined && (entry.keptAt === null || now() - entry.keptAt < KEEP_MS);

// The next buses of a stop, as askDepot gives them.
export function nextBuses(stop) {
  const entry = kept.get(stop);
  return isGood(entry) ? entry.answer : ask(stop);
}

function ask(stop) {
  const entry = { answer: askDepot(stop), keptAt: null };
  kept.set(stop, entry);
  entry.answer.then(
    () => {
      entry.keptAt = now();
    },
    () => {
      // Only our own entry: a newer one may be there by now.
      if (kept.get(stop) === entry) kept.delete(stop);
    },
  );
  return entry.answer;
}

// This bus is late: what we keep about its stops is old now, also an answer still on its way.
export function forgetBus(bus) {
  for (const stop of stopsOf(bus)) kept.delete(stop);
}
