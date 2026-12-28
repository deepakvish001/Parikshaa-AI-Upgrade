import { openGate } from "./gate.js";

export async function inspect(name, work) {
  let gate;
  try {
    gate = await openGate(name);
    return await work(gate);
  } finally {
    await gate.close();
  }
}
