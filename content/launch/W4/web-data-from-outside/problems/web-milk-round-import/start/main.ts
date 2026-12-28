import { openFile, textOf } from "./files";
import { readRound } from "./read";
import type { House } from "./round";

const day = document.querySelector<HTMLSelectElement>("#day")!;
const list = document.querySelector<HTMLUListElement>("#houses")!;

function write(id: string, text: string): void {
  document.querySelector(id)!.textContent = text;
}

function row(house: House): HTMLElement {
  const li = document.createElement("li");
  const litres = document.createElement("b");
  litres.textContent = `${house.litres} L`;
  li.append(`${house.id}. ${house.name} `, litres);
  if (house.note !== "") {
    const note = document.createElement("span");
    note.textContent = house.note;
    li.append(" ", note);
  }
  return li;
}

function show(): void {
  write("#raw", textOf(day.value));
  const round = readRound(openFile(day.value));
  if (round.ok) {
    list.replaceChildren(...round.houses.map(row));
    write("#sum", `Houses: ${round.houses.length}, litres: ${round.litres}`);
    write("#left-out", `Rows left out: ${round.leftOut}`);
    write("#reason", "");
  } else {
    list.replaceChildren();
    write("#sum", "");
    write("#left-out", "");
    write("#reason", round.reason);
  }
}

day.addEventListener("change", show);
show();
