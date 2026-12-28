// Writes the slips of one day. You need not change this file, but do read the calls.
import { slip } from "./slip";

const day = document.querySelector<HTMLSelectElement>("#day")!;
const list = document.querySelector<HTMLUListElement>("#slips")!;

function saturday() {
  return [
    slip("Meera Joshi", 5),
    slip("Sana Qureshi", 10, 25, "Ground floor window"),
    slip("Dev Patil", 7),
  ];
}

function sunday() {
  return [
    slip("Farida Khan", 3, 0),
    // undefined in the middle means: no discount was given, but a note was.
    slip("Joseph Lobo", 6, undefined, "Call before you come"),
    slip("Town Library", 12, 0, "Reading hall"),
    slip("Anita Das", 8),
  ];
}

function show(): void {
  const slips = day.value === "Sunday" ? sunday() : saturday();
  list.replaceChildren(...slips.map((text) => {
    const row = document.createElement("li");
    row.textContent = text;
    return row;
  }));
}

day.addEventListener("change", show);
show();
