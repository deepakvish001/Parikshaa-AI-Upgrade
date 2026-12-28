import { announcer, type Announce } from "./announcer";
import { gates, type Gate } from "./gates";

const said = document.querySelector<HTMLOListElement>("#said")!;

/** One announcer for each gate, made afresh. */
function startShift(): Announce[] {
  return gates.map((gate) => announcer(gate.name));
}

let announcers = startShift();

function card(gate: Gate, index: number): HTMLFieldSetElement {
  const box = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = gate.name;

  const ticks = gate.routes.map((route) => {
    const tick = document.createElement("input");
    tick.type = "checkbox";
    tick.value = route;
    return tick;
  });
  const rows = ticks.map((tick) => {
    const row = document.createElement("label");
    row.className = "route";
    row.append(tick, tick.value);
    return row;
  });

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = `Announce at ${gate.name}`;
  button.addEventListener("click", () => {
    const ready = ticks.filter((tick) => tick.checked).map((tick) => tick.value);
    const line = document.createElement("li");
    line.textContent = announcers[index](...ready);
    said.append(line);
  });

  box.append(legend, ...rows, button);
  return box;
}

document.querySelector("#gates")!.append(...gates.map(card));
document.querySelector("#shift")!.addEventListener("click", () => {
  announcers = startShift();
});
