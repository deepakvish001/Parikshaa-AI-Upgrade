import { now } from "./clock.js";
import { askDepot, stopsOf } from "./depot.js";

const KEEP_MS = 20_000;

// The next buses of a stop, as askDepot gives them.
export async function nextBuses(stop) {
  return askDepot(stop);
}

// This bus is late: what we keep about its stops is old now.
export function forgetBus(bus) {}
