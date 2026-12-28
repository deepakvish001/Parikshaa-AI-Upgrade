import { setTimeout as wait } from "node:timers/promises";

const branches = new Map([
  ["462001", "New Market"],
  ["452001", "Rajwada"],
]);

class PinError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

export function cleanPin(text) {
  const pin = text.replaceAll(" ", "");
  if (!/^[1-9]\d{5}$/.test(pin)) throw new PinError("BAD_PIN", `"${text}" is not a pin code`);
  return pin;
}

async function lookUp(pin) {
  await wait(20);
  return branches.get(pin);
}

export async function findBranch(text) {
  const pin = cleanPin(text);
  const branch = await lookUp(pin);
  if (branch === undefined) throw new PinError("NO_BRANCH", `no branch for ${pin}`);
  return branch;
}
