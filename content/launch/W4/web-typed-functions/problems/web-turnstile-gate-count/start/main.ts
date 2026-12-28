import { makeGate } from "./gate";
import { onPress } from "./press";

const button = (id: string) => document.querySelector<HTMLButtonElement>(`#${id}`)!;
const count = (id: string) => document.querySelector<HTMLOutputElement>(`#${id}-count`)!;

const north = makeGate(3);
const south = makeGate(2);
const east = makeGate(0);

function show(): void {
  count("north").textContent = north.status();
  count("south").textContent = south.status();
  count("east").textContent = east.status();
}

onPress(button("north-in"), north.enter);
onPress(button("north-out"), north.leave);
onPress(button("south-in"), south.enter);
onPress(button("south-out"), south.leave);
onPress(button("east-in"), east.enter);
onPress(button("east-out"), east.leave);

for (const key of document.querySelectorAll("button")) key.addEventListener("click", show);
show();
