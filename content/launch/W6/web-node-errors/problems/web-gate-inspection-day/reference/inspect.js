import { openGate } from "./gate.js";

export async function inspect(name, work) {
  // Outside the try: a gate that did not open must not be closed.
  const gate = await openGate(name);
  try {
    return await work(gate);
  } finally {
    await gate.close();
  }
}
