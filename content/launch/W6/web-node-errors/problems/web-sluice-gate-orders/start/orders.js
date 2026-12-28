import { findGate, turnGate } from "./gatehouse.js";

export function giveOrder(name, cm) {
  const gate = findGate(name);
  if (gate.locked) throw new Error(`the ${name} gate is locked`);
  return turnGate(name, gate, cm);
}

export function runOrders(orders) {
  let done = 0;
  for (const { name, cm } of orders) {
    try {
      console.log(giveOrder(name, cm));
      done += 1;
    } catch (error) {
      console.error(`refused: ${error.message}`);
    }
  }
  return done;
}
