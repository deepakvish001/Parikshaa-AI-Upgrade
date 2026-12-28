import { seatsLeft } from "./server";

/** What the board says about one trip. 0 is an answer (full); `null` means the trip is not running. */
export async function seatLine(tripId: string): Promise<string> {
  const left = await seatsLeft(tripId);
  if (left === null) return "Not running";
  if (left === 0) return "Full";
  return left === 1 ? "1 seat left" : `${left} seats left`;
}

export async function seatsInAll(tripIds: readonly string[]): Promise<number> {
  let total = 0;
  for (const id of tripIds) {
    total += (await seatsLeft(id)) ?? 0;
  }
  return total;
}
