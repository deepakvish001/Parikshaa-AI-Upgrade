import { drivers, lists, type Guest } from "./data";
import { groupBy, indexBy } from "./groups";

const side = document.querySelector<HTMLSelectElement>("#side")!;
const by = document.querySelector<HTMLSelectElement>("#by")!;
const token = document.querySelector<HTMLInputElement>("#token")!;
const groups = document.querySelector<HTMLDivElement>("#groups")!;
const waiting = document.querySelector<HTMLSpanElement>("#waiting")!;
const found = document.querySelector<HTMLParagraphElement>("#found")!;

function element(tag: string, text: string): HTMLElement {
  const made = document.createElement(tag);
  made.textContent = text;
  return made;
}

function addBox(title: string, note: string, names: string[]): void {
  const box = document.createElement("section");
  const list = document.createElement("ul");
  list.append(...names.map((name) => element("li", name)));
  box.append(element("h2", title), element("p", note), list);
  groups.append(box);
}

function show(): void {
  const guests = lists[side.value];
  groups.replaceChildren();

  if (by.value === "Bus") {
    for (const [bus, riders] of groupBy(guests, (guest) => guest.bus)) {
      addBox(`${bus} bus`, `Driver: ${drivers[bus]}`, riders.map((rider) => rider.name));
    }
  } else {
    for (const [stop, people] of groupBy(guests, (guest) => guest.stop)) {
      addBox(`Stop ${stop}`, `${stop * 4} km from the hall`, people.map((person) => person.name));
    }
  }

  waiting.textContent = guests.filter((guest) => guest.bus === null).map((guest) => guest.name).join(", ");
}

function describe(guest: Guest): string {
  return guest.bus === null ? `${guest.name}, no bus yet` : `${guest.name}, ${guest.bus} bus`;
}

document.querySelector<HTMLFormElement>("#desk")!.addEventListener("submit", (event) => {
  event.preventDefault();
  const asked = Number(token.value);
  const guest = indexBy(lists[side.value], (one) => one.token).get(asked);
  found.textContent = guest ? `Token ${asked}: ${describe(guest)}` : `Nobody has token ${asked}`;
});

side.addEventListener("change", show);
by.addEventListener("change", show);
show();
