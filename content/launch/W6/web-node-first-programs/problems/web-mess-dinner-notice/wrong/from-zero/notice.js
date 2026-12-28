import { dishes } from "./menu.js";

let plates = 0;

console.log("Dinner tonight");

dishes.forEach((dish, i) => {
  console.log(`${i}. ${dish.name}: ${dish.plates}`);
  plates += dish.plates;
});

console.log(`Plates in all: ${plates}`);
