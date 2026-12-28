import { now } from "./clock.js";
import { askDepot, stopsOf } from "./depot.js";

const KEEP_MS = 20_000;

const kept = new Map(); // stop -> { answer, keptAt }
const versions = new Map(); // stop -> how many delays there were

export async function nextBuses(stop) {
  const entry = kept.get(stop);
  if (entry && now() - entry.keptAt < KEEP_MS) return entry.answer;

  const fresh = { answer: null, keptAt: null };
  const version = versions.get(stop) ?? 0;
  fresh.answer = await askDepot(stop);
  fresh.keptAt = now();
  if ((versions.get(stop) ?? 0) === version) kept.set(stop, fresh);
  return fresh.answer;
}

export function forgetBus(bus) {
  for (const stop of stopsOf(bus)) {
    versions.set(stop, (versions.get(stop) ?? 0) + 1);
    kept.delete(stop);
  }
}
