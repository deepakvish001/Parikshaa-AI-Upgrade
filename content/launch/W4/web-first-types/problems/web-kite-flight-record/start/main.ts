import { day14, day15, day16, day17 } from "./flights";
import { longest, split } from "./record";

const day = document.querySelector<HTMLSelectElement>("#day")!;
const flyerBox = document.querySelector<HTMLParagraphElement>("#flyer")!;
const timeBox = document.querySelector<HTMLParagraphElement>("#time")!;
const list = document.querySelector<HTMLUListElement>("#flights")!;

/** 75 minutes as "1 h 15 min". */
function clock(minutes: number): string {
  const [hours, rest] = split(minutes);
  return `${hours} h ${rest} min`;
}

function show(flights: [string, number][]): void {
  const [flyer, minutes] = longest(flights);
  timeBox.textContent = clock(minutes);
  flyerBox.textContent = flyer;
  list.replaceChildren(...flights.map(([name, time]) => {
    const row = document.createElement("li");
    const box = document.createElement("span");
    box.className = "time";
    box.textContent = clock(time);
    row.append(name, box);
    return row;
  }));
}

function choose(): void {
  if (day.value === "15") show(day15);
  else if (day.value === "16") show(day16);
  else if (day.value === "17") show(day17);
  else show(day14);
}

day.addEventListener("change", choose);
choose();
