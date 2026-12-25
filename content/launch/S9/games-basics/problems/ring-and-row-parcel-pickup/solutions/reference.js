const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n and k are BigInt, shape is "row" or "ring". Return "First" or "Second".
function pickWinner(n, k, shape) {
  let first;
  if (k === 1n) first = n % 2n === 1n;
  else if (shape === "row") first = true;
  else first = n <= k;
  return first ? "First" : "Second";
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) out.push(pickWinner(BigInt(data[3 * i + 1]), BigInt(data[3 * i + 2]), data[3 * i + 3]));
console.log(out.join("\n"));
