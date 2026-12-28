import { randomInt } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

// The old slip printer: each move gets a paper slip for the parents.
export async function printSlip() {
  await wait(30);
  return `M-${randomInt(1000, 10000)}`;
}

// The notice board at the gate shows 120 letters. It is asked first and takes a moment to answer.
export async function fitsTheBoard(notice) {
  await wait(30);
  return notice.length > 0 && notice.length <= 120;
}
