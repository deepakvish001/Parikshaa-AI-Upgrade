import { plan } from "./data";
import { seatLine, seatsInAll } from "./enquiry";
import { mostAtOnce, startCount } from "./server";

const day = document.querySelector<HTMLSelectElement>("#day")!;
const trips = document.querySelector<HTMLUListElement>("#trips")!;
const total = document.querySelector<HTMLDivElement>("#total")!;

/** Writes the text when it has come. */
async function writeLater(place: HTMLElement, text: Promise<string>): Promise<void> {
  place.textContent = "Asking…";
  place.textContent = await text;
}

/** Makes the line for the total from a number that comes later. */
async function totalLine(seats: Promise<number>): Promise<string> {
  const all = await seats;
  return `${all} seats in all, ${mostAtOnce()} trips asked at one time`;
}

function row(...parts: HTMLElement[]): HTMLLIElement {
  const item = document.createElement("li");
  item.append(...parts);
  return item;
}

function span(name: string, text: string): HTMLSpanElement {
  const part = document.createElement("span");
  part.className = name;
  part.textContent = text;
  return part;
}

function showTrips(): void {
  const rows = plan[day.value].map((trip) => {
    const answer = span("answer", "");
    void writeLater(answer, seatLine(trip.id));
    return row(span("time", trip.time), answer);
  });
  trips.replaceChildren(...(rows.length > 0 ? rows : [row(span("rest", "The ropeway rests on this day."))]));
  total.replaceChildren();
}

document.querySelector("#count")!.addEventListener("click", () => {
  const line = document.createElement("p");
  total.replaceChildren(line);
  startCount();
  void writeLater(line, totalLine(seatsInAll(plan[day.value].map((trip) => trip.id))));
});
day.addEventListener("change", showTrips);
showTrips();
