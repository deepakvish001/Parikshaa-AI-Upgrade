import { stock } from "./stock.js";

// Bhola walks to the block's store and counts, so the answer comes later.
export async function cansLeft(block) {
  const { cans, ms } = stock[block];
  await new Promise((done) => setTimeout(done, ms));
  return cans;
}
