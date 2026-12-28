import { setTimeout } from "node:timers/promises";

let out = 0;

// Washes one bag. Gives a promise: the slip, or an error when the bag cannot be washed.
export async function wash(bag) {
  console.error(`${bag.room} in, ${out} out`);
  await setTimeout(bag.ms);
  out += 1;
  if (bag.problem) throw new Error(bag.problem);
  return `${bag.pieces} pieces clean`;
}
