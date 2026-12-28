import { Steps } from "./steps";
import type { Trail } from "./types";

const powders = ["empty", "pink", "yellow", "green", "blue", "white"];
const size = 7;

/** One number for each dot, row by row: its place in `powders`. */
type Board = readonly number[];
const firstBoard: Board = [..."0004000010301000212004315134002120001030100004000"].map(Number);
const sameBoard = (a: Board, b: Board) => a.every((powder, i) => powder === b[i]);

// The board keeps 6 values, the name keeps 4. A design without a name has the name undefined.
const board: Trail<Board> = new Steps<Board>(firstBoard, 6, sameBoard);
const title: Trail<string | undefined> = new Steps<string | undefined>(undefined, 4);

const find = <E extends HTMLElement>(id: string) => document.querySelector<E>(`#${id}`)!;
let chosen = 1;
let current = 0;

function paint(at: number): void {
  const row = Math.floor(at / size);
  const dot = at % size;
  const next = [...board.now];
  for (const [r, d] of [[row, dot], [dot, row]]) {
    for (const y of [r, size - 1 - r]) {
      for (const x of [d, size - 1 - d]) next[y * size + x] = chosen;
    }
  }
  board.put(next);
  show();
}

const dots = firstBoard.map((_, at) => {
  const fromMiddle = [Math.floor(at / size) - 3, (at % size) - 3];
  const side = Math.sign(fromMiddle[0] * fromMiddle[1]);
  const button = document.createElement("button");
  button.type = "button";
  button.className = `dot ${at === 24 ? "middle" : side === 0 ? "axis" : side > 0 ? "rises" : "falls"}`;
  button.addEventListener("click", () => paint(at));
  button.addEventListener("focus", () => {
    current = at;
    dots.forEach((dot, i) => (dot.tabIndex = i === at ? 0 : -1));
  });
  button.tabIndex = at === 0 ? 0 : -1;
  return button;
});
find("dots").append(...dots);

/** Switches a Back or Forward button. If it has the focus and goes off, the focus moves on first. */
function allow(id: string, other: string, on: boolean, otherOn: boolean, last: HTMLElement): void {
  const button = find<HTMLButtonElement>(id);
  if (!on && document.activeElement === button) {
    const next = find<HTMLButtonElement>(other);
    next.disabled = !otherOn;
    (otherOn ? next : last).focus();
  }
  button.disabled = !on;
}

function show(): void {
  dots.forEach((dot, at) => {
    const powder = powders[board.now[at]];
    dot.setAttribute("aria-label", `Row ${Math.floor(at / size) + 1}, dot ${(at % size) + 1}: ${powder}`);
    if (powder === "empty") delete dot.dataset.powder;
    else dot.dataset.powder = powder;
  });
  find("name").textContent = title.now ?? "No name yet";
  allow("board-back", "board-forward", board.canBack, board.canForward, dots[current]);
  allow("board-forward", "board-back", board.canForward, board.canBack, dots[current]);
  allow("name-back", "name-forward", title.canBack, title.canForward, find("new-name"));
  allow("name-forward", "name-back", title.canForward, title.canBack, find("new-name"));
}

find("dots").addEventListener("keydown", (event) => {
  const row = Math.floor(current / size);
  const dot = current % size;
  const places: Record<string, [number, number]> = {
    ArrowUp: [row - 1, dot],
    ArrowDown: [row + 1, dot],
    ArrowLeft: [row, dot - 1],
    ArrowRight: [row, dot + 1],
    Home: [row, 0],
    End: [row, size - 1],
  };
  const place = places[event.key];
  if (!place) return;
  event.preventDefault();
  if (place.every((n) => n >= 0 && n < size)) dots[place[0] * size + place[1]].focus();
});

for (const i of [1, 2, 3, 4, 5, 0]) {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "radio";
  input.name = "powder";
  input.checked = i === chosen;
  input.addEventListener("change", () => (chosen = i));
  label.className = "powder";
  if (i > 0) label.dataset.powder = powders[i];
  label.append(input, i > 0 ? powders[i] : "erase");
  find("powders").append(label);
}

const does = (id: string, act: () => void) =>
  find(id).addEventListener("click", () => {
    act();
    show();
  });
does("board-back", () => board.back());
does("board-forward", () => board.forward());
does("name-back", () => title.back());
does("name-forward", () => title.forward());
does("no-name", () => title.put(undefined));

find("naming").addEventListener("submit", (event) => {
  event.preventDefault();
  const field = find<HTMLInputElement>("new-name");
  if (field.value.trim() !== "") title.put(field.value.trim());
  field.value = "";
  show();
});
show();
