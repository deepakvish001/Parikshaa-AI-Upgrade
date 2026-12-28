import { bigger, onTop, price } from "./sizes";
import type { Size, Taste } from "./sizes";

const sizes: Size[] = ["small", "medium", "large"];
const tastes: Taste[] = ["plain", "sweet", "salted"];

let size: Size = "medium";
let taste: Taste = "salted";

const inputs = document.querySelectorAll<HTMLInputElement>("input");
const box = (id: string) => document.querySelector(`#${id}`)!;

function show(): void {
  for (const input of inputs) input.checked = input.value === size || input.value === taste;
  box("glass").setAttribute("data-size", size);
  box("name").textContent = `${size} ${taste} lassi`;
  box("price").textContent = `₹${price(size)}`;
  box("top").textContent = `On top: ${onTop(taste)}`;
}

for (const input of inputs) {
  input.addEventListener("change", () => {
    size = sizes.find((word) => word === input.value) ?? size;
    taste = tastes.find((word) => word === input.value) ?? taste;
    show();
  });
}

box("bigger").addEventListener("click", () => {
  size = bigger(size);
  show();
});

show();
