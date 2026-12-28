import { readFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";

// gates.json: the water at each gate in cm, or "stuck" for a gate that does not open.
const gates = JSON.parse(readFileSync("gates.json", "utf8"));

export async function openGate(name) {
  await pause(5);
  if (gates[name] === "stuck") throw new Error(`gate ${name} is stuck`);
  console.log(`gate ${name} open`);
  let open = true;
  return {
    level() {
      if (!open) throw new Error(`gate ${name} is shut already`);
      return gates[name];
    },
    async close() {
      open = false;
      await pause(5);
      console.log(`gate ${name} shut`);
    },
  };
}
