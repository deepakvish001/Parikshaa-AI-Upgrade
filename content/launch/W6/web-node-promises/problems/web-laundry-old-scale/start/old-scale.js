import { bags } from "./bags.js";

let on = true;

export function weigh(bag, callback) {
  setTimeout(() => {
    const kg = bags[bag];
    if (!on) callback(new Error("the scale is off"));
    else if (kg === undefined) callback(new Error("no such bag"));
    else if (kg > 10) callback(new Error("too heavy for the scale"));
    else callback(null, kg);
  }, 40);
}

export function switchOff() {
  on = false;
  console.log("Scale switched off");
}
