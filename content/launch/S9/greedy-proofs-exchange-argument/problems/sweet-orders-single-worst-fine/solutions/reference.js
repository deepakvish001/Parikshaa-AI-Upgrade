const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// order i: minutes t[i], promised minute d[i], fine per late minute w[i]
function smallestWorstFine(t, d, w) {
  const n = t.length;
  let top = 0, sum = 0;
  for (let i = 0; i < n; i++) { top = Math.max(top, w[i]); sum += t[i]; }
  let lo = 0, hi = top * sum;
  const limits = new Float64Array(n);
  const order = Array.from({ length: n }, (_, i) => i);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    for (let i = 0; i < n; i++) limits[i] = d[i] + Math.floor(mid / w[i]);
    order.sort((a, b) => limits[a] - limits[b]);
    let now = 0, ok = true;
    for (let k = 0; k < n && ok; k++) {
      now += t[order[k]];
      ok = now <= limits[order[k]];
    }
    if (ok) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const t = [], d = [], w = [];
for (let i = 0; i < data[0]; i++) { t.push(data[1 + 3 * i]); d.push(data[2 + 3 * i]); w.push(data[3 + 3 * i]); }
console.log(smallestWorstFine(t, d, w));
