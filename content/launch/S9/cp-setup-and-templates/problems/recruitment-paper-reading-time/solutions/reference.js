const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] minutes to solve question i, p[i] its marks. Return the most marks.
function bestMarks(T, r, a, p) {
  const table = new Array(T + 1).fill(0);
  let best = 0;
  for (let k = 1; k <= a.length; k++) {
    const need = a[k - 1];
    for (let c = T; c >= need; c--) table[c] = Math.max(table[c], table[c - need] + p[k - 1]);
    const room = T - r * k;
    if (room >= 0) best = Math.max(best, table[room]);
  }
  return best;
}

let at = 1;
const out = [];
for (let q = 0; q < data[0]; q++) {
  const n = data[at], T = data[at + 1], r = data[at + 2];
  at += 3;
  const a = [], p = [];
  for (let i = 0; i < n; i++, at += 2) {
    a.push(data[at]);
    p.push(data[at + 1]);
  }
  out.push(bestMarks(T, r, a, p));
}
console.log(out.join("\n"));
