import { createPicker, type PickerOptions } from "./picker";
import { colours, sets } from "./shop";

const byId = (id: string) => document.getElementById(id)!;

function addToSlip(text: string): void {
  const line = document.createElement("li");
  line.textContent = text;
  byId("slip").append(line);
}

// No type is named here, so this is a picker of texts.
const colourOptions: PickerOptions = {
  items: colours,
  onPick: (colour) => addToSlip(`Colour: ${colour.toLowerCase()}`),
};
createPicker(byId("colours"), colourOptions);

// Here the items are objects, and the type is read from them.
createPicker(byId("sets"), {
  items: sets,
  text: (set) => (set.left === 0 ? `${set.name}, sold out` : `${set.name}, ₹${set.price}`),
  isOff: (set) => set.left === 0,
  onPick: (set) => addToSlip(`Set: ${set.name}, ₹${set.price}, ${set.left} left`),
});
