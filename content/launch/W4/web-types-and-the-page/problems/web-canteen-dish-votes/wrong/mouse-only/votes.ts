import { press, type Poll } from "./poll";

/** Makes the dishes of the page answer. `said` is the line below them. */
export function listen(dishes: NodeListOf<Element>, said: Element): void {
  const show = (poll: Poll): void => {
    for (const dish of dishes) {
      const count = dish.querySelector(".count");
      if (!(dish instanceof HTMLButtonElement) || count === null) continue;
      dish.setAttribute("aria-pressed", String(dish.value === poll.mine));
      count.textContent = String(poll.counts[dish.value]);
    }
    said.textContent = poll.mine === null ? "No vote yet." : `Your vote: ${poll.mine}`;
  };

  for (const dish of dishes) {
    dish.addEventListener("mousedown", (event) => {
      const button = event.currentTarget;
      if (button instanceof HTMLButtonElement) show(press(button.value));
    });
  }
}
