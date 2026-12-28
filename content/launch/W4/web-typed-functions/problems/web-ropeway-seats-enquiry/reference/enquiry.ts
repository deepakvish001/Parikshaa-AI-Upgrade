import { seatsLeft } from "./server";

/** What the board says about one trip. 0 is an answer (full); `null` means the trip is not running. */
export async function seatLine(tripId: string): Promise<string> {
  const left = await seatsLeft(tripId);
  if (left === null) return "Not running";
  if (left === 0) return "Full";
  return left === 1 ? "1 seat left" : `${left} seats left`;
}

/** Seats on all the trips together. Every question is sent before the first answer is waited for. */
export async function seatsInAll(tripIds: readonly string[]): Promise<number> {
  const answers = await Promise.all(tripIds.map((id) => seatsLeft(id)));
  return answers.reduce((total: number, left) => total + (left ?? 0), 0);
}
