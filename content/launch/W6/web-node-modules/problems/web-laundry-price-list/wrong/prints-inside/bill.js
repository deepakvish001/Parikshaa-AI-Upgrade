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

// The word "shirt:3" becomes { thing: "shirt", count: 3 }.
const bag = process.argv.slice(2).map((word) => {
  const [thing, count] = word.split(":");
  return { thing, count: Number(count) };
});

console.log(`Pieces: ${countPieces(bag)}`);
console.log(`To pay: ₹${billFor(bag)}`);
