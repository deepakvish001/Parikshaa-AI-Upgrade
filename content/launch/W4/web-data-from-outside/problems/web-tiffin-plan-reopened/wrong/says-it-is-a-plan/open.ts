import { planForm, usual, type Plan } from "./plan";

const KEY = "tiffin-plan";

function save(plan: Plan): void {
  localStorage.setItem(KEY, JSON.stringify(plan));
}

export function openPage(place: HTMLElement, said: HTMLElement): void {
  const raw = localStorage.getItem(KEY);
  let plan = usual;
  let message = "New plan.";
  try {
    const saved: unknown = JSON.parse(raw ?? "");
    plan = { ...usual, ...(saved as Plan) };
    message = "Your plan is back.";
  } catch {
    if (raw !== null) {
      message = "The saved plan could not be read. This is the usual one.";
      localStorage.setItem("tiffin-plan-broken", raw);
      save(usual);
    }
  }
  place.replaceChildren(planForm(plan, save));
  said.textContent = message;
}
