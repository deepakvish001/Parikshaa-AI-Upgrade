import { prices } from "./prices.js";

export function countPieces(bag) {
  let pieces = 0;
  for (const { count } of bag) pieces += count;
  return pieces;
}

export default function billFor(bag) {
  let rupees = 0;
  for (const { thing, count } of bag) rupees += prices[thing] * count;
  return rupees;
}
