const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function sameSeats(r, c) {
  let a = r - 1, b = c - 1;
  while (b) {
    const rest = a % b;
    a = b;
    b = rest;
  }
  if (r === 1 || c === 1) return r * c;
  return a + 1;
}

const out = [];
for (let k = 0; k < data[0]; k++) out.push(sameSeats(data[2 * k + 1], data[2 * k + 2]));
console.log(out.join("\n"));
