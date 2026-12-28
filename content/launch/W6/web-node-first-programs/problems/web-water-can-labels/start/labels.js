import { cards } from "./cards.js";
import { heading } from "./heading.js";
import { block, rooms } from "./rooms.js";

console.log(heading(block));

for (const card of cards(rooms)) {
  console.log(card);
}
