import { days, slots } from "./hall";
import { ask, freeSlots, plan } from "./week";

const day = document.querySelector<HTMLSelectElement>("#day")!;
const slot = document.querySelector<HTMLSelectElement>("#slot")!;

function make(tag: string, text: string): HTMLElement {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

for (const oneDay of days) {
  const row = make("tr", "");
  const head = make("th", oneDay);
  head.setAttribute("scope", "row");
  const cells = slots.map((oneSlot) => {
    const told = ask(`${oneDay} ${oneSlot}`);
    const cell = make("td", told);
    cell.className = told === "Closed" ? "closed" : told === "Free to book" ? "free" : "class";
    return cell;
  });
  row.append(head, ...cells);
  document.querySelector("#week")!.append(row);
}

// Saturday morning is the new class: main.ts reads its teacher straight from the plan.
document.querySelector("#new")!.textContent = `New: ${plan["Sat morning"].teacher} on Saturday morning`;
document.querySelector("#free")!.replaceChildren(...freeSlots().map((key) => make("li", key)));

day.append(...days.map((name) => make("option", name)));
slot.append(...slots.map((name) => make("option", name)));

document.querySelector("#enquiry")!.addEventListener("submit", (event) => {
  event.preventDefault();
  const key = `${days[day.selectedIndex]} ${slots[slot.selectedIndex]}` as const;
  document.querySelector("#answer")!.textContent = `${key}: ${ask(key)}`;
});
