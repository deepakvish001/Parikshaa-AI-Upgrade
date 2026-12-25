const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the weights, or null if impossible.
function kitWeights(c, b) {
  const n = b.length;
  let others = -n * c;
  for (const x of b) others += x;
  if (others % (n - 1) !== 0) return null;
  const total = others / (n - 1);
  const a = [];
  for (const x of b) {
    const weight = total - (x - c);
    if (weight < 1) return null;
    a.push(weight);
  }
  return a;
}

const a = kitWeights(data[1], data.slice(2));
console.log(a === null ? "-1" : a.join(" "));
