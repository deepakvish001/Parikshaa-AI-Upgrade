import { press } from "./poll";

export function listen(dishes: NodeListOf<Element>, said: Element): void {
  for (const dish of dishes) {
    dish.addEventListener("click", () => {
      const count = dish.querySelector(".count");
      if (!(dish instanceof HTMLButtonElement) || count === null) return;
      const poll = press(dish.value);
      dish.setAttribute("aria-pressed", String(dish.value === poll.mine));
      count.textContent = String(poll.counts[dish.value]);
      said.textContent = poll.mine === null ? "No vote yet." : `Your vote: ${poll.mine}`;
    });
  }
}
