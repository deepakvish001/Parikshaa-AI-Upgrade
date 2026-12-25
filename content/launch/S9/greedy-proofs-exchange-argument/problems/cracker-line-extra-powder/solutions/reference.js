const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cracker i is at x[i] with reach r[i]. Return the smallest B.
function extraPowder(m, x, r) {
  const order = x.map((_, i) => i).sort((a, b) => x[a] - x[b]);
  const gaps = [];
  let reach = x[order[0]] + r[order[0]];
  for (let k = 1; k < order.length; k++) {
    const i = order[k];
    if (x[i] > reach) gaps.push(x[i] - reach);
    reach = Math.max(reach, x[i] + r[i]);
  }
  gaps.sort((a, b) => b - a);
  return gaps.length >= m ? gaps[m - 1] : 0;
}

const n = data[0], m = data[1];
const x = [], r = [];
for (let i = 0; i < n; i++) { x.push(data[2 + 2 * i]); r.push(data[3 + 2 * i]); }
console.log(extraPowder(m, x, r));
