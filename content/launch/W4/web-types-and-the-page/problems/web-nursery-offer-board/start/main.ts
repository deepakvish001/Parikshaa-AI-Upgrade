import { boardLine } from "./board";

const shelf = document.querySelector<HTMLSelectElement>("#shelf")!;
const board = document.querySelector<HTMLUListElement>("#board")!;

function show(): void {
  board.replaceChildren();
  for (const section of document.querySelectorAll<HTMLElement>(".floor section")) {
    section.hidden = section.id !== shelf.value;
  }
  for (const card of document.querySelectorAll(`#${shelf.value} .plant`)) {
    const row = document.createElement("li");
    row.textContent = boardLine(card);
    board.append(row);
  }
}

shelf.addEventListener("change", show);
show();
