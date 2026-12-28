import { openGate } from "./gate.js";

export async function inspect(name, work) {
  const gate = await openGate(name);
  const answer = await work(gate);
  await gate.close();
  return answer;
}
