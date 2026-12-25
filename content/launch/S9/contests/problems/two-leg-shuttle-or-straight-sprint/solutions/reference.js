const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a, b and c are BigInt. Return "TWO", "ONE" or "SAME".
function longerPath(a, b, c) {
  const k = c - a - b;
  if (k < 0n) return "TWO";
  const left = 4n * a * b, right = k * k;
  if (left > right) return "TWO";
  if (left < right) return "ONE";
  return "SAME";
}

const out = [];
for (let t = 0; t < Number(data[0]); t++) {
  out.push(longerPath(BigInt(data[1 + 3 * t]), BigInt(data[2 + 3 * t]), BigInt(data[3 + 3 * t])));
}
console.log(out.join("\n"));
