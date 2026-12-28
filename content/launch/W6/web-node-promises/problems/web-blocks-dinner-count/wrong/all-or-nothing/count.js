import { askPlates, blocks } from "./phone.js";

let total = 0;

try {
  const answers = await Promise.all(blocks.map((block) => askPlates(block)));
  answers.forEach((plates, i) => {
    console.log(`${blocks[i]}: ${plates}`);
    total += plates;
  });
} catch (error) {
  console.log(error.message);
}

console.log(`Total: ${total}`);
