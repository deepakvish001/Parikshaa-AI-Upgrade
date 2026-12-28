// Puts the votes on the page. You need not change this file.
import { first, holidays, second } from "./slips";
import { sweetCost, tally, winner } from "./votes";

const week = document.querySelector<HTMLSelectElement>("#week")!;

function put(id: string, text: string): void {
  document.querySelector(id)!.textContent = text;
}

function slip(words: string): HTMLElement {
  const item = document.createElement("li");
  const blank = words.trim() === "";
  item.className = blank ? "blank" : "";
  item.textContent = blank ? "blank" : words;
  return item;
}

function row(dish: string, votes: number, all: number, top: boolean): HTMLElement {
  const item = document.createElement("li");
  item.className = top ? "top" : "";
  const name = document.createElement("span");
  name.className = "dish";
  name.textContent = dish;
  const number = document.createElement("span");
  number.className = "votes";
  number.textContent = `${votes}`;
  const bar = document.createElement("div");
  bar.className = "bar";
  const fill = document.createElement("i");
  fill.style.width = `${(votes / all) * 100}%`;
  bar.append(fill);
  item.append(name, number, bar);
  return item;
}

function show(): void {
  const { slips, sweet, plates } = week.value === "second" ? second : week.value === "holidays" ? holidays : first;
  document.querySelector("#slips")!.replaceChildren(...slips.map(slip));

  const counts = tally(slips);
  const best = winner(counts);
  put("#winner", best);

  // Most votes first; dishes with the same votes stand by name.
  const rows = Object.entries(counts).map(([dish, votes]) => ({ dish, votes: votes ?? 0 }));
  rows.sort((a, b) => b.votes - a.votes || a.dish.localeCompare(b.dish));
  document.querySelector("#counts")!.replaceChildren(
    ...rows.map(({ dish, votes }) => row(dish, votes, slips.length, dish === best)),
  );

  const cost = sweetCost[sweet];
  put("#sweet", `${sweet}: ₹${cost} a plate, ₹${cost * plates} for ${plates} plates`);
}

week.addEventListener("change", show);
show();
