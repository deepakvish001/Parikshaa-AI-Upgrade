const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n and k are BigInt. Return the winning first take as a BigInt, or 0n.
function bestTake(n, k) {
  return (n - 1n) % (k + 1n);
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) out.push(String(bestTake(BigInt(data[2 * i + 1]), BigInt(data[2 * i + 2]))));
console.log(out.join("\n"));
