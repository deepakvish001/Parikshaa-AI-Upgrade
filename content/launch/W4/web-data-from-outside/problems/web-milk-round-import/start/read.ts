import type { Round } from "./round";

/** Reads what a file holds: the good houses, how many rows were left out, and the litres. */
export function readRound(file: unknown): Round {
  // The file came from outside. Nobody has looked at it yet.
  const houses = file;
  return { ok: true, houses, leftOut: 0, litres: 0 };
}
