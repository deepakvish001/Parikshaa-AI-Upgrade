import { chosenText } from "./texts";

/** Makes the map of the roof answer to clicks and keys. `said` is the line below it. */
export function listen(map: Element, said: Element): void {
  map.addEventListener("click", (event) => {
    const button = event.target;
    button.setAttribute("aria-pressed", "true");
    said.textContent = chosenText([button.dataset.plot], button.dataset.area);
  });

  map.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") event.target.nextElementSibling.focus();
  });
}
