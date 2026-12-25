const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostBlood(a, b, k) {
  const people = a.map((x, i) => [b[i], x]).sort((p, q) => q[0] - p[0]);
  const best = new Array(k + 1).fill(-1e18);
  best[0] = 0;
  for (const [loss, gain] of people) {
    for (let t = k; t > 0; t--) best[t] = Math.max(best[t], best[t - 1] + gain - loss * (t - 1));
  }
  return best[k];
}

const [n, k] = data;
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(String(mostBlood(a, b, k)));
