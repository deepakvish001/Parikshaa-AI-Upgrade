const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Donor i stays from l[i] to r[i]; the shift lasts T minutes. Return the best total.
function bestShift(n, T, l, r) {
  const up = new Float64Array(2 * n);
  const down = new Float64Array(2 * n);
  for (let i = 0; i < n; i++) {
    up[2 * i] = l[i] - T;
    up[2 * i + 1] = r[i];
    down[2 * i] = r[i] - T;
    down[2 * i + 1] = l[i];
  }
  up.sort();
  down.sort();
  let value = 0, slope = 0, best = 0, last = Math.min(up[0], down[0]);
  let i = 0, j = 0;
  while (i < 2 * n || j < 2 * n) {
    const takeDown = i === 2 * n || (j < 2 * n && down[j] <= up[i]);
    const at = takeDown ? down[j++] : up[i++];
    value += slope * (at - last);
    best = Math.max(best, value);
    slope += takeDown ? -1 : 1;
    last = at;
  }
  return best;
}

const n = data[0], T = data[1];
const l = [], r = [];
for (let i = 0; i < n; i++) {
  l.push(data[2 * i + 2]);
  r.push(data[2 * i + 3]);
}
console.log(String(bestShift(n, T, l, r)));
