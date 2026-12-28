import { PoolCard } from "./card";
import { lines } from "./cards";

const find = <T extends HTMLElement>(id: string) => document.querySelector<T>(`#${id}`)!;
const saved = find<HTMLSelectElement>("saved");
const one = find<HTMLButtonElement>("one");
const three = find<HTMLButtonElement>("three");
const more = find<HTMLInputElement>("more");
const add = find<HTMLButtonElement>("add");

let card: PoolCard | null = null;

function show(message: string): void {
  find("card").classList.toggle("unreadable", card === null);
  find("holder").textContent = card ? card.holder : "Not readable";
  find("left").textContent = card ? `${card.left}` : "–";
  find("used").textContent = card ? `${card.used}` : "–";
  find("message").textContent = message;

  const used = card ? card.used : 0;
  const stamps = Array.from({ length: card ? used + Math.max(card.left, 0) : 0 }, (_, i) => {
    const stamp = document.createElement("span");
    stamp.className = i < used ? "stamp" : "";
    return stamp;
  });
  find("stamps").replaceChildren(...stamps);

  // A button that has the focus gives it on before it is switched off.
  const none = card === null || card.left === 0;
  if (none && (document.activeElement === one || document.activeElement === three)) more.focus();
  one.disabled = none;
  three.disabled = none;
  add.disabled = card === null;
}

/** Tries `people` times, and says how many the card let in. */
function letIn(people: number): void {
  if (!card) return;
  let came = 0;
  for (let i = 0; i < people; i++) {
    if (card.use()) came += 1;
  }
  show(`${came} of ${people} let in.`);
}

function open(): void {
  card = PoolCard.fromText(lines[saved.value]);
  show(card ? "The card is open." : "This card cannot be read.");
}

saved.addEventListener("change", open);
one.addEventListener("click", () => letIn(1));
three.addEventListener("click", () => letIn(3));
find("top-up").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!card) return;
  const visits = Number(more.value);
  show(card.topUp(visits) ? `${visits} visits added.` : "Nothing was added.");
});
open();
