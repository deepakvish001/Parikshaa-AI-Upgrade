import { now } from "./clock.js";
import { askDepot, stopsOf } from "./depot.js";

const KEEP_MS = 20_000;

const kept = new Map(); // stop -> { answer, keptAt }

export function nextBuses(stop) {
  const entry = kept.get(stop);
  if (entry && now() - entry.keptAt < KEEP_MS) return entry.answer;

  const fresh = { answer: askDepot(stop), keptAt: now() };
  kept.set(stop, fresh);
  return fresh.answer;
}

export function forgetBus(bus) {
  for (const stop of stopsOf(bus)) kept.delete(stop);
}
