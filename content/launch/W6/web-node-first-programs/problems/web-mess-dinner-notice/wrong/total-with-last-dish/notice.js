import { dishes } from "./menu.js";

let plates = 0;

console.log("Dinner tonight");

dishes.forEach((dish, i) => {
  console.log(`${i + 1}. ${dish.name}: ${dish.plates}`);
  plates += dish.plates;
  if (i === dishes.length - 1) {
    console.log(`Plates in all: ${plates}`);
  }
});
