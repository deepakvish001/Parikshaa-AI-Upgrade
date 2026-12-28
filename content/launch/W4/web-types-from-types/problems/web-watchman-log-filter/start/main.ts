import { dayLog, nightLog } from "./data";
import type { Entry } from "./data";
import { gateKnown, kinds, ofKind } from "./log";
import type { FilterKind } from "./log";

const shift = document.querySelector<HTMLSelectElement>("#shift")!;
let picked: FilterKind | "all" = "all";

function make(tag: string, text: string): HTMLElement {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function line(entry: Entry): string {
  switch (entry.kind) {
    case "visitor": return `${entry.name} for ${entry.flat}`;
    case "delivery": return `${entry.parcel} for ${entry.flat}`;
    case "vehicle": return entry.plate;
    case "note": return `Note: ${entry.text}`;
  }
}

const buttons = (["all", ...kinds] as const).map((kind) => {
  const button = make("button", kind);
  const count = make("span", "");
  button.append(" ", count);
  button.addEventListener("click", () => {
    picked = kind;
    show();
  });
  return { kind, button, count };
});

function show(): void {
  const log = shift.value === "night" ? nightLog : dayLog;
  const shown = picked === "all" ? log : ofKind(log, picked);
  const gated = gateKnown(ofKind(log, "vehicle"));

  for (const { kind, button, count } of buttons) {
    button.setAttribute("aria-pressed", String(kind === picked));
    count.textContent = String(kind === "all" ? log.length : ofKind(log, kind).length);
  }
  document.querySelector("#log")!.replaceChildren(...shown.map((entry) => {
    const row = make("li", "");
    row.append(make("time", entry.at), " ", make("span", line(entry)));
    return row;
  }));
  document.querySelector("#told")!.textContent = shown.length === 0 ? "Nothing in this log" : "";
  document.querySelector("#gates")!.replaceChildren(
    ...(gated.length === 0 ? [make("li", "No gate written down")] : gated.map((vehicle) => make("li", `${vehicle.plate}, gate ${vehicle.gate}`))),
  );
}

document.querySelector("#kinds")!.append(...buttons.map(({ button }) => button));
shift.addEventListener("change", show);
show();
