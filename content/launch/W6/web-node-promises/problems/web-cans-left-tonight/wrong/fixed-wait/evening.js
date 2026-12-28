import { cansLeft } from "./store.js";

const blocks = process.argv.slice(2);

let total = 0;
blocks.forEach(async (block) => {
  const cans = await cansLeft(block);
  console.log(`${block}: ${cans}`);
  total += cans;
});
setTimeout(() => console.log(`Total: ${total}`), 100);
