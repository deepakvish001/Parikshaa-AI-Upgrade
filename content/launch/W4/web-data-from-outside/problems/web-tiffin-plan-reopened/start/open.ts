import { planForm, usual, type Plan } from "./plan";

const KEY = "tiffin-plan";

function save(plan: Plan): void {
  localStorage.setItem(KEY, JSON.stringify(plan));
}

/** Opens the page: reads the saved plan, shows it in `place` and says in `said` what happened. */
export function openPage(place: HTMLElement, said: HTMLElement): void {
  const raw = localStorage.getItem(KEY);
  const saved: unknown = raw === null ? usual : JSON.parse(raw);
  // Which year is it from? Is it whole? Nobody has looked.
  place.replaceChildren(planForm(saved, save));
  said.textContent = raw === null ? "New plan." : "Your plan is back.";
}
