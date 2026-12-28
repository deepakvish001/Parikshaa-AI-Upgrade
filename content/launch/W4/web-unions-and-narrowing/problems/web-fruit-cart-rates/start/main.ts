import { boards } from "./fruits";
import { rateText } from "./rate";

const time = document.querySelector<HTMLSelectElement>("#time")!;
const list = document.querySelector<HTMLUListElement>("#fruits")!;

function cell(className: string, text: string): HTMLSpanElement {
  const span = document.createElement("span");
  span.className = className;
  span.textContent = text;
  return span;
}

function show(): void {
  const rows = (boards[time.value] ?? []).map((fruit) => {
    const row = document.createElement("li");
    row.append(cell("fruit", fruit.name), cell("rate", rateText(fruit.price)));
    return row;
  });
  list.replaceChildren(...rows);
}

time.addEventListener("change", show);
show();
