import { pickedText } from "./rent";

/** Makes the wall answer to clicks. `line` is the text below it. */
export function listen(wall: Element, line: Element): void {
  wall.addEventListener("click", (event) => {
    const button = event.target;
    button.setAttribute("aria-pressed", "true");
    line.textContent = pickedText([{ number: button.dataset.number, rent: button.dataset.rent }]);
  });
}
