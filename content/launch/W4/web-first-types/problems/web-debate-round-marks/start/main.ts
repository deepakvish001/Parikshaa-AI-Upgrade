import { lineUp, opening, total } from "./round";
import { closingMarks, closingNames, openingNames, rapidMarks, rapidNames, rebuttalMarks, rebuttalNames } from "./speakers";

const round = document.querySelector<HTMLSelectElement>("#round")!;
const totalBox = document.querySelector<HTMLOutputElement>("#total")!;
const lineBox = document.querySelector<HTMLParagraphElement>("#line-up")!;
const list = document.querySelector<HTMLOListElement>("#speakers")!;

/** Puts one round on the page: a list of names and a list of marks. */
function show(names: string[], marks: number[]): void {
  totalBox.textContent = String(total(marks));
  lineBox.textContent = lineUp(names);
  list.replaceChildren(...names.map((name, turn) => {
    const row = document.createElement("li");
    const mark = document.createElement("span");
    mark.className = "mark";
    mark.textContent = String(marks[turn] ?? "none");
    row.append(name, mark);
    return row;
  }));
}

function choose(): void {
  if (round.value === "rebuttal") show(rebuttalNames, rebuttalMarks);
  else if (round.value === "closing") show(closingNames, closingMarks);
  else if (round.value === "rapid") show(rapidNames, rapidMarks);
  else show(openingNames, opening);
}

round.addEventListener("change", choose);
choose();
