import { days, type Stall } from "./stalls";
import { tile } from "./tile";

const day = document.querySelector<HTMLSelectElement>("#day")!;
const list = document.querySelector<HTMLUListElement>("#stalls")!;
const said = document.querySelector<HTMLParagraphElement>("#said")!;

function show(): void {
  const stalls = days[day.value] ?? [];
  list.replaceChildren(...stalls.map((stall, at) => tile(stall, () => book(stall, at))));
}

function book(stall: Stall, at: number): void {
  stall.left -= 1;
  said.textContent = `One seat booked: ${stall.name}`;
  show();
  // The tiles are new: put the focus back on the one that was used.
  list.children[at]?.querySelector<HTMLElement>("button:enabled, a")?.focus();
}

day.addEventListener("change", show);
show();
