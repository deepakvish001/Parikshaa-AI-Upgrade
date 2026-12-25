const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Dot i is at (x[i], y[i]), for i = 0..n-1. Return the fewest dots to add.
function dotsToAdd(n, x, y) {
  const rows = new Map();
  for (let i = 0; i < n; i++) {
    if (!rows.has(y[i])) rows.set(y[i], []);
    rows.get(y[i]).push(x[i]);
  }
  let total = 0;
  for (const row of rows.values()) total += row.length * row.length;
  const sums = new Int32Array(total);
  let at = 0;
  for (const row of rows.values()) {
    for (const a of row) for (const b of row) sums[at++] = a + b;
  }
  sums.sort();
  let best = 0, run = 0;
  for (let i = 0; i < total; i++) {
    run = i > 0 && sums[i] === sums[i - 1] ? run + 1 : 1;
    if (run > best) best = run;
  }
  return n - best;
}

const n = data[0];
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(dotsToAdd(n, x, y));
