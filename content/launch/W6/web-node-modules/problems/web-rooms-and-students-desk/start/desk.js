import { addCot, freeBeds } from "./rooms.js";
import { moveIn, moveOut } from "./students.js";

for (const order of process.argv.slice(2)) {
  const [what, ...words] = order.split(" ");
  if (what === "free") console.log(`${words[0]}: ${freeBeds(words[0])} free`);
  if (what === "cot") console.log(addCot(words[0]));
  if (what === "in") console.log(moveIn(words[0], words[1]));
  if (what === "out") console.log(moveOut(words[0]));
}
