import { appendFileSync, readFileSync } from "node:fs";

const gates = new Map(Object.entries(JSON.parse(readFileSync("gates.json", "utf8"))));

// The gate of this name, or undefined.
export function findGate(name) {
  return gates.get(name);
}

// How far the gate can open, in cm: as far as its lowest panel is high.
export function mostOpening(gate) {
  return Math.min(...gate.panels.map((panel) => panel.high));
}

// Turns the gate, notes it in the gate's own book, and returns a line to print.
export function turnGate(name, gate, cm) {
  appendFileSync(gate.book, `${name} ${cm}\n`);
  return `${name} gate: ${cm} cm`;
}
