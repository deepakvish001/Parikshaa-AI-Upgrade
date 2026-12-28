import { cansLeft } from "./store.js";

const blocks = process.argv.slice(2);

let total = 0;
for (const block of blocks) {
  console.log(`${block}: ${await cansLeft(block)}`);
  total += cansLeft(block);
}
console.log(`Total: ${total}`);
