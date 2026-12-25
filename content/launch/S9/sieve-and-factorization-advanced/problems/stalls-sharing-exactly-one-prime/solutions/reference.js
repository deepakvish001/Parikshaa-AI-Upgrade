const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return, for each visitor, the stalls in [l, r] sharing exactly one prime with x.
function countOne(n, a, q, l, r, x) {
  const top = 100000;
  const spf = new Int32Array(top + 1);
  for (let p = 2; p * p <= top; p++) {
    if (spf[p]) continue;
    for (let m = p * p; m <= top; m += p) if (!spf[m]) spf[m] = p;
  }
  const cache = new Map();
  const terms = (value) => {
    let found = cache.get(value);
    if (found) return found;
    const all = [[1, 0]];
    let rest = value;
    while (rest > 1) {
      const p = spf[rest] || rest;
      while (rest % p === 0) rest /= p;
      const size = all.length;
      for (let i = 0; i < size; i++) all.push([all[i][0] * p, all[i][1] + 1]);
    }
    found = all.slice(1).map(([d, j]) => [d, j % 2 ? j : -j]);
    cache.set(value, found);
    return found;
  };
  const where = new Array(top + 1);
  for (let i = 0; i < n; i++) {
    for (const [d] of terms(a[i])) {
      if (!where[d]) where[d] = [];
      where[d].push(i + 1);
    }
  }
  const below = (spots, bound) => {
    let low = 0;
    let high = spots.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (spots[mid] < bound) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  const answers = new Array(q);
  for (let k = 0; k < q; k++) {
    let total = 0;
    for (const [d, weight] of terms(x[k])) {
      const spots = where[d];
      if (spots) total += weight * (below(spots, r[k] + 1) - below(spots, l[k]));
    }
    answers[k] = total;
  }
  return answers;
}

const n = data[0];
const q = data[1];
const a = data.slice(2, n + 2);
const l = [];
const r = [];
const x = [];
for (let i = 0, at = n + 2; i < q; i++, at += 3) {
  l.push(data[at]);
  r.push(data[at + 1]);
  x.push(data[at + 2]);
}
console.log(countOne(n, a, q, l, r, x).join("\n"));
