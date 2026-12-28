import { EventEmitter } from "node:events";
import { readFileSync } from "node:fs";
import { setWatch } from "./watch.js";

// day.txt: one event a line, "<dam> <event> <metres>".
const dams = new Map();

function damOf(name) {
  if (!dams.has(name)) {
    const dam = new EventEmitter();
    setWatch(dam);
    // The gate room listens too.
    dam.on("open-gates", (metres) => console.log(`gate room: open at ${metres} m`));
    dams.set(name, dam);
  }
  return dams.get(name);
}

for (const line of readFileSync("day.txt", "utf8").split("\n").filter(Boolean)) {
  const [name, event, metres] = line.split(" ");
  const dam = damOf(name);
  console.log(`[ ${line}`);
  if (metres === undefined) dam.emit(event);
  else dam.emit(event, Number(metres));
  console.log("]");
}
console.log("day over");
