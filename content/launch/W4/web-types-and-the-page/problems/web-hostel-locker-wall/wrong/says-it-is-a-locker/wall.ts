import { pickedText, type Locker } from "./rent";

/** Makes the wall answer to clicks. `line` is the text below it. */
export function listen(wall: Element, line: Element): void {
  const picked = new Map<number, Locker>();

  wall.addEventListener("click", (event) => {
    const button = (event.target as Element).closest(".locker") as HTMLElement;
    if (!button) return;

    const number = Number(button.dataset.number);
    const rent = Number(button.dataset.rent ?? 0);
    if (!picked.delete(number)) picked.set(number, { number, rent });

    button.setAttribute("aria-pressed", String(picked.has(number)));
    line.textContent = pickedText([...picked.values()].sort((a, b) => a.number - b.number));
  });
}
