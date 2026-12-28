import { askPlates, blocks } from "./phone.js";

const answers = await Promise.allSettled(blocks.map((block) => askPlates(block)));

let total = 0;

for (const [i, answer] of answers.entries()) {
  if (answer.status === "fulfilled") {
    console.log(`${blocks[i]}: ${answer.value}`);
    total += answer.value;
  } else {
    console.log(`${blocks[i]}: no answer`);
  }
}

console.log(`Total: ${total}`);
