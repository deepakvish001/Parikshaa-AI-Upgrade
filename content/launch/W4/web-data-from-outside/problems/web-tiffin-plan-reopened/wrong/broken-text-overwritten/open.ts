import { planForm, usual, week, type Day, type LastYearsPlan, type Plan } from "./plan";

const KEY = "tiffin-plan";
const ASIDE = "tiffin-plan-broken";

/** The four ways a page can open. Each one has a plan to show. */
type Opening = { how: "new" | "back" | "brought" | "broken"; plan: Plan };

const words: Record<Opening["how"], string> = {
  new: "New plan.",
  back: "Your plan is back.",
  brought: "Last year's plan was brought over.",
  broken: "The saved plan could not be read. This is the usual one.",
};

function isDay(value: unknown): value is Day {
  return week.some((day) => day === value);
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 6;
}

function isPlan(value: unknown): value is Plan {
  return (
    typeof value === "object" &&
    value !== null &&
    "version" in value &&
    value.version === 2 &&
    "days" in value &&
    Array.isArray(value.days) &&
    value.days.every(isDay) &&
    "tiffins" in value &&
    isCount(value.tiffins) &&
    "note" in value &&
    typeof value.note === "string"
  );
}

function isLastYears(value: unknown): value is LastYearsPlan {
  return (
    typeof value === "object" &&
    value !== null &&
    !("version" in value) &&
    "days" in value &&
    typeof value.days === "string" &&
    "perDay" in value &&
    isCount(value.perDay) &&
    (!("note" in value) || typeof value.note === "string")
  );
}

/** Last year's plan in this year's shape. */
function remade(old: LastYearsPlan): Plan {
  const names = old.days.split(",").map((name) => name.trim());
  return { version: 2, days: week.filter((day) => names.includes(day)), tiffins: old.perDay, note: old.note ?? "" };
}

/** Reads the raw text of the storage. Whatever it holds, a plan comes out. */
function read(raw: string | null): Opening {
  if (raw === null) return { how: "new", plan: usual };
  try {
    const saved: unknown = JSON.parse(raw);
    if (isPlan(saved)) return { how: "back", plan: saved };
    if (isLastYears(saved)) return { how: "brought", plan: remade(saved) };
  } catch {
    // Not JSON at all: just as broken as a wrong shape.
  }
  return { how: "broken", plan: usual };
}

function save(plan: Plan): void {
  localStorage.setItem(KEY, JSON.stringify(plan));
}

/** Opens the page: reads the saved plan, shows it in `place` and says in `said` what happened. */
export function openPage(place: HTMLElement, said: HTMLElement): void {
  const raw = localStorage.getItem(KEY);
  const { how, plan } = read(raw);
  if (how === "broken" || how === "brought") save(plan);
  if (how === "broken") localStorage.setItem(ASIDE, localStorage.getItem(KEY) ?? "");
  place.replaceChildren(planForm(plan, save));
  said.textContent = words[how];
}
