import { write } from "./logbook.js";

const holders = new Map();

export async function workAtGate(gate, keeper, work) {
  if (holders.has(gate)) throw new Error(`${gate} is with ${holders.get(gate)}`);

  await write(`${keeper} takes ${gate}`);
  holders.set(gate, keeper);

  const answer = await work();
  holders.delete(gate);
  return answer;
}
