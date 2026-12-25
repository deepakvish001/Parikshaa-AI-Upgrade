const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function simplest(a, b, c, d, lowIn, highIn) {
  const t = Math.floor(a / b) + (lowIn && a % b === 0 ? 0 : 1);
  if (t * d < c || (highIn && t * d === c)) return [t, 1];
  const whole = t - 1;
  const [x, y] = simplest(d, c - whole * d, b, a - whole * b, highIn, lowIn);
  return [whole * x + y, x];
}
// Return [n, m].
function fewestTrials(k, p) {
  if (p === 0) return [1, 0];
  const whole = 2 * 10 ** k;
  const [m, n] = simplest(2 * p - 1, whole, 2 * p + 1, whole, true, false);
  return [n, m];
}

const out = [];
for (let t = 0; t < data[0]; t++) out.push(fewestTrials(data[1 + 2 * t], data[2 + 2 * t]).join(" "));
console.log(out.join("\n"));
