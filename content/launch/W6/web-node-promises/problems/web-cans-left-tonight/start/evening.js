import { cansLeft } from "./store.js";

const blocks = process.argv.slice(2);

for (const block of blocks) {
  const cans = cansLeft(block);
  console.log(`${block}: ${cans}`);
}
