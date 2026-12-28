import { readFileSync } from "node:fs";

const text = readFileSync(0, "utf8");
const rate = Number(process.env.LAUNDRY_RATE ?? 8);

const bags = text.split("\n").filter((line) => line !== "");

let pieces = 0;
for (const bag of bags) {
  pieces += Number(bag.split(" ")[1]);
}

console.log(`Bags: ${bags.length}`);
console.log(`Pieces: ${pieces}`);
console.log(`To collect: ₹${pieces * rate}`);
