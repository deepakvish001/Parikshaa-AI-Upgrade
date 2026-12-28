import { GateError } from "./gate-error.js";
import { findGate, mostOpening, turnGate } from "./gatehouse.js";

export function giveOrder(name, cm) {
  const gate = findGate(name);
  if (gate === undefined) throw new GateError("NO_GATE", `no gate called ${name}`);
  if (gate.locked) throw new GateError("LOCKED", `the ${name} gate is locked`);

  const most = mostOpening(gate);
  if (cm > most) throw new GateError("TOO_WIDE", `the ${name} gate opens ${most} cm at most`);
  return turnGate(name, gate, cm);
}

export function runOrders(orders) {
  let done = 0;
  for (const { name, cm } of orders) {
    try {
      console.log(giveOrder(name, cm));
      done += 1;
    } catch (error) {
      if (!(error instanceof GateError)) throw error;
      console.error(`refused ${error.code}: ${error.message}`);
    }
  }
  return done;
}
