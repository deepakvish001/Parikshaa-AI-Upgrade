import { dishes } from "./menu.js";

let plates = 0;
const lastLine = `Plates in all: ${plates}`;

console.log("Dinner tonight");

dishes.forEach((dish, i) => {
  console.log(`${i + 1}. ${dish.name}: ${dish.plates}`);
  plates += dish.plates;
});

console.log(lastLine);
