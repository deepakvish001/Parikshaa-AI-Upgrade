import { press } from "./poll";

/** Makes the dishes of the page answer. `said` is the line below them. */
export function listen(dishes: NodeListOf<Element>, said: Element): void {
  for (const dish of dishes) {
    dish.addEventListener("click", (event) => {
      const button = event.target;
      const poll = press(button.value);
      button.setAttribute("aria-pressed", "true");
      said.textContent = `Your vote: ${poll.mine}`;
    });
  }
}
