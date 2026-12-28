import { readFileSync } from "node:fs";
import { GateError } from "./gate-error.js";
import { giveOrder, runOrders } from "./orders.js";

const [what, name, cm] = process.argv.slice(2);

if (what === "one") {
  try {
    console.log(giveOrder(name, Number(cm)));
  } catch (error) {
    if (!(error instanceof GateError)) throw error;
    console.log(`name: ${error.name}`);
    console.log(`code: ${error.code}`);
    console.log(`message: ${error.message}`);
    console.log(`an Error: ${error instanceof Error}`);
  }
} else {
  const lines = readFileSync(what, "utf8").trim().split("\n");
  const orders = lines.map((line) => {
    const [gate, opening] = line.split(" ");
    return { name: gate, cm: Number(opening) };
  });
  const done = runOrders(orders);
  console.log(`carried out: ${done} of ${orders.length}`);
}
