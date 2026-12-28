import { statusLine } from "./desk";
import type { Stop } from "./desk";
import { evening, morning } from "./round";

const round = document.querySelector<HTMLSelectElement>("#round")!;
const list = document.querySelector<HTMLOListElement>("#stops")!;
const count = document.querySelector<HTMLElement>("#count")!;

function part(name: string, text: string): HTMLElement {
  const span = document.createElement("span");
  span.className = name;
  span.textContent = text;
  return span;
}

function row(stop: Stop): HTMLElement {
  const item = document.createElement("li");
  item.className = `${stop.status}`;
  item.append(part("place", stop.place), part("litres", `${stop.litres} litres`), part("status", statusLine(stop)));
  return item;
}

function show(): void {
  const stops = round.value === "evening" ? evening : morning;
  list.replaceChildren(...stops.map(row));
  count.textContent = `${list.querySelectorAll(".filled").length} of ${stops.length}`;
}

round.addEventListener("change", show);
show();
