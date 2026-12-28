import { seatsLeft } from "./server";

export function seatLine(tripId: string): string {
  const left = seatsLeft(tripId);
  return left === 1 ? "1 seat left" : `${left} seats left`;
}

export function seatsInAll(tripIds: readonly string[]): number {
  let total = 0;
  for (const id of tripIds) {
    total += seatsLeft(id);
  }
  return total;
}
