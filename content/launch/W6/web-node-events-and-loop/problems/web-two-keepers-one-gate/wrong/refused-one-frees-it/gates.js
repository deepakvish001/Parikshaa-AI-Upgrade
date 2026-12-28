import { write } from "./logbook.js";

const holders = new Map();

export async function workAtGate(gate, keeper, work) {
  try {
    if (holders.has(gate)) throw new Error(`${gate} is with ${holders.get(gate)}`);
    holders.set(gate, keeper);
    await write(`${keeper} takes ${gate}`);
    return await work();
  } finally {
    holders.delete(gate);
  }
}
