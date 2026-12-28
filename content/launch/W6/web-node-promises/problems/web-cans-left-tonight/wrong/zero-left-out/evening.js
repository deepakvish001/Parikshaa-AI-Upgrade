import { cansLeft } from "./store.js";

const blocks = process.argv.slice(2);

let total = 0;
for (const block of blocks) {
  const cans = await cansLeft(block);
  if (!cans) continue;
  console.log(`${block}: ${cans}`);
  total += cans;
}
console.log(`Total: ${total}`);
