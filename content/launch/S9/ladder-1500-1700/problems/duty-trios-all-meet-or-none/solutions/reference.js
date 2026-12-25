const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function below(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function fairTrios(n, l, r) {
  const starts = Int32Array.from(l).sort(), ends = Int32Array.from(r).sort();
  let mixed = 0;
  for (let i = 0; i < n; i++) {
    const before = below(ends, l[i]);
    const after = n - below(starts, r[i] + 1);
    const d = n - 1 - before - after;
    mixed += d * (n - 1 - d);
  }
  return (n * (n - 1) * (n - 2)) / 6 - mixed / 2;
}

const n = data[0];
const l = [], r = [];
for (let i = 0; i < n; i++) {
  l.push(data[1 + 2 * i]);
  r.push(data[2 + 2 * i]);
}
console.log(String(fairTrios(n, l, r)));
