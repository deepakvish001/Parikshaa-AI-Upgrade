import { billFor, countPieces } from "./bill.js";

// The word "shirt:3" becomes { thing: "shirt", count: 3 }.
const bag = process.argv.slice(2).map((word) => {
  const [thing, count] = word.split(":");
  return { thing, count: Number(count) };
});

console.log(`Pieces: ${countPieces(bag)}`);
console.log(`To pay: ₹${billFor(bag)}`);
