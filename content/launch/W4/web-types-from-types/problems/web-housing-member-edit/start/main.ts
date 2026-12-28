import { members, officePaper } from "./data";
import type { Member } from "./data";
import { applyChange, board, labels } from "./member";
import type { Change, EditForm } from "./member";

const fields = ["name", "flat", "stays", "vehicles", "note"] as const;
const find = <T extends HTMLElement>(id: string): T => document.querySelector<T>(`#${id}`)!;

const boxes = {
  name: find<HTMLInputElement>("name"),
  flat: find<HTMLInputElement>("flat"),
  stays: find<HTMLSelectElement>("stays"),
  vehicles: find<HTMLInputElement>("vehicles"),
  note: find<HTMLInputElement>("note"),
};
const who = find<HTMLSelectElement>("who");
const show = find<HTMLSelectElement>("show");
const undo = find<HTMLButtonElement>("undo");

let list: readonly Member[] = members;
let before: readonly Member[] | undefined;

function make(tag: string, text: string): HTMLElement {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

/** An empty name, flat or number of vehicles was not filled in. An empty note is a note taken away. */
function readForm(): Change {
  return {
    name: boxes.name.value.trim() || undefined,
    flat: boxes.flat.value.trim() || undefined,
    stays: boxes.stays.value === "owner" ? "owner" : "tenant",
    vehicles: boxes.vehicles.value === "" ? undefined : Number(boxes.vehicles.value),
    note: boxes.note.value.trim(),
  };
}

function draw(): void {
  const member = list[who.selectedIndex];
  const form: EditForm = member;
  for (const field of fields) boxes[field].value = String(form[field]);

  find("record").replaceChildren(make("dt", "Member no."), make("dd", member.id),
    ...fields.flatMap((field) => [make("dt", `${labels[field]}`), make("dd", String(member[field]) || "none")]));
  drawBoard();
  undo.disabled = before === undefined;
}

function drawBoard(): void {
  const cards = board(list, show.value === "owner" ? "owner" : "tenant");
  find("board").replaceChildren(...cards.map((card) => {
    // Whatever else the card holds is printed too: the board shows all it is given.
    const more = Object.entries(card).filter(([key]) => !["name", "flat", "stays"].includes(key)).map(([, value]) => value);
    return make("li", [card.flat, card.name, card.stays, ...more].join(", "));
  }));
}

function change(what: Change): void {
  before = list;
  list = list.map((member, place) => (place === who.selectedIndex ? applyChange(member, what) : member));
  draw();
}

for (const field of fields) find(`${field}-label`).textContent = `${labels[field]}`;
who.append(...members.map((member) => make("option", member.name)));
who.selectedIndex = 1;
who.addEventListener("change", draw);
show.addEventListener("change", drawBoard);
find("edit").addEventListener("submit", (event) => {
  event.preventDefault();
  change(readForm());
});
find("paper").addEventListener("click", () => change(officePaper));
undo.addEventListener("click", () => {
  list = before ?? list;
  before = undefined;
  draw();
});
draw();
