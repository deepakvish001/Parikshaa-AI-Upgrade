import { now } from "./clock.js";
import { askDepot, stopsOf } from "./depot.js";

const KEEP_MS = 20_000;

const kept = new Map(); // stop -> { answer, keptAt }
const onTheWay = new Map(); // stop -> promise

export function nextBuses(stop) {
  const entry = kept.get(stop);
  if (entry && now() - entry.keptAt < KEEP_MS) return entry.answer;
  if (onTheWay.has(stop)) return onTheWay.get(stop);

  const call = askDepot(stop)
    .then((answer) => {
      kept.set(stop, { answer, keptAt: now() });
      return answer;
    })
    .finally(() => onTheWay.delete(stop));
  onTheWay.set(stop, call);
  return call;
}

export function forgetBus(bus) {
  for (const stop of stopsOf(bus)) kept.delete(stop);
}
