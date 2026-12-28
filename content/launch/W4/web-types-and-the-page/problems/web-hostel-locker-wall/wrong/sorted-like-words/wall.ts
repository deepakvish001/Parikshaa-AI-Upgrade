import { pickedText, type Locker } from "./rent";

/** Makes the wall answer to clicks. `line` is the text below it. */
export function listen(wall: Element, line: Element): void {
  const picked = new Map<number, Locker>();

  wall.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest(".locker");
    if (!(button instanceof HTMLElement)) return;

    const number = Number(button.dataset.number);
    const rent = Number(button.dataset.rent ?? 0);
    if (!picked.delete(number)) picked.set(number, { number, rent });

    button.setAttribute("aria-pressed", String(picked.has(number)));
    line.textContent = pickedText([...picked.keys()].sort().flatMap((number) => picked.get(number) ?? []));
  });
}
