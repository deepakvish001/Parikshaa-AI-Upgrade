const fs = require("fs");

// Return { ports: [the port of every address], doors: the number of different doors }.
function gateRegister(addresses) {
  // TODO: your code here
  return { ports: addresses.map(() => 0), doors: 0 };
}

const lines = fs.readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const { ports, doors } = gateRegister(lines.slice(1, n + 1));
console.log([...ports, doors].join("\n"));
