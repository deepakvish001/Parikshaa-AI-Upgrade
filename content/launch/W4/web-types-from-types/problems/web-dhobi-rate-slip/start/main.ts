import { rates } from "./rates";
import { makeSlip, services } from "./slip";
import type { Garment, Line, Service } from "./slip";

/** What the customer has brought today. */
const brought: Line[] = [
  { garment: "shirt", pieces: 3 },
  { garment: "sweater", pieces: 2 },
  { garment: "handkerchief", pieces: 4 },
];

const isGarment = (text: string): text is Garment => Object.hasOwn(rates, text);
const isService = (text: string): text is Service => services.some((service) => service === text);

const choice = document.querySelector<HTMLSelectElement>("#service")!;
const garments = Object.keys(rates).filter(isGarment);
const boxes = new Map<Garment, HTMLInputElement>();

function make<K extends keyof HTMLElementTagNameMap>(tag: K, text = ""): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

for (const garment of garments) {
  const label = make("label", garment);
  const box = make("input");
  box.type = "number";
  box.min = "0";
  box.id = label.htmlFor = `pieces-${garment}`;
  box.value = String(brought.find((line) => line.garment === garment)?.pieces ?? 0);
  box.addEventListener("input", show);
  boxes.set(garment, box);
  const row = make("div");
  row.append(label, make("span", `₹${rates[garment]}`), box);
  document.querySelector("#pile")!.append(row);
}

function show(): void {
  const lines: Line[] = garments.map((garment) => ({ garment, pieces: Math.max(0, Number(boxes.get(garment)!.value)) }));
  const service = choice.value;
  const rows = isService(service) ? makeSlip(lines, service) : [];
  const total = rows.reduce((sum, row) => sum + row.amount, 0);

  document.querySelector("#slip")!.replaceChildren(
    ...rows.map((row) => make("li", `${row.pieces} x ${row.garment}: ${row.amount === 0 ? "free" : `₹${row.amount}`}`)),
  );
  document.querySelector("#total")!.textContent = rows.length === 0 ? "Nothing on the slip" : `To pay: ₹${total}`;
}

choice.append(...services.map((service) => make("option", service)));
choice.addEventListener("change", show);
show();
