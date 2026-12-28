import { askPlates, blocks } from "./phone.js";

const calls = blocks.map((block) => askPlates(block));
let total = 0;

for (const [i, call] of calls.entries()) {
  try {
    const plates = await call;
    console.log(`${blocks[i]}: ${plates}`);
    total += plates;
  } catch {
    console.log(`${blocks[i]}: no answer`);
  }
}

console.log(`Total: ${total}`);
