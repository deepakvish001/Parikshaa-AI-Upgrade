import { work } from "./clock.js";

// The big pots on the stove. Each look into the kitchen takes its time.
const pots = [
  { id: 1, dish: "Varan", litres: 18 },
  { id: 2, dish: "Batata bhaji", litres: 12 },
];

export async function allPots() {
  await work(40);
  return pots;
}

export async function findPot(id) {
  await work(10);
  return pots.find((p) => String(p.id) === id);
}

export async function addPot(dish, litres) {
  await work(25);
  const pot = { id: pots.length + 1, dish, litres };
  pots.push(pot);
  return pot;
}
