import type { Train } from "./train";
import { trains } from "./trains";

const platform = document.querySelector<HTMLSelectElement>("#platform")!;
const list = document.querySelector<HTMLUListElement>("#trains")!;
const sum = document.querySelector<HTMLParagraphElement>("#sum")!;

function row(train: Train): HTMLElement {
  const state = train.late === undefined ? "On time" : `${train.late} min late`;
  const item = document.createElement("li");
  item.className = "train";
  item.append(
    part("time", train.leaves),
    part("name", train.name),
    part("platform", `Platform ${train.platform}`),
    part(train.late === undefined ? "state" : "state late", state),
  );
  return item;
}

function part(className: string, text: string): HTMLElement {
  const element = document.createElement("span");
  element.className = className;
  element.textContent = text;
  return element;
}

function show(): void {
  const wanted = Number(platform.value);
  const shown = trains.filter((train) => platform.value === "all" || train.platform === wanted);
  let late = 0;
  let minutes = 0;
  for (const train of shown) {
    if (train.late !== undefined) {
      late += 1;
      minutes += train.late;
    }
  }
  list.replaceChildren(...shown.map(row));
  sum.textContent = `Trains: ${shown.length}. Late: ${late}. Minutes lost: ${minutes}.`;
}

platform.addEventListener("change", show);
show();
