import { dishes } from "./menu.js";

console.log("Dinner tonight");

dishes.forEach((dish, i) => {
  console.log(`${i + 1}. ${dish.name}: ${dish.plates}`);
});

const plates = dishes.map((dish) => dish.plates).reduce((sum, n) => sum + n);
console.log(`Plates in all: ${plates}`);
