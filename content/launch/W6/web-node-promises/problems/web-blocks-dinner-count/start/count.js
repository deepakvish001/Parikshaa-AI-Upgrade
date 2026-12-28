import { askPlates, blocks } from "./phone.js";

let total = 0;

for (const block of blocks) {
  try {
    const plates = await askPlates(block);
    console.log(`${block}: ${plates}`);
    total += plates;
  } catch {
    console.log(`${block}: no answer`);
  }
}

console.log(`Total: ${total}`);
