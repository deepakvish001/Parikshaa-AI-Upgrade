import { write } from "./logbook.js";

const holders = new Map();

export async function workAtGate(gate, keeper, work) {
  // Looking and taking stand together: no await between them.
  if (holders.has(gate)) throw new Error(`${gate} is with ${holders.get(gate)}`);
  holders.set(gate, keeper);

  try {
    await write(`${keeper} takes ${gate}`);
    return await work();
  } finally {
    holders.delete(gate);
  }
}
