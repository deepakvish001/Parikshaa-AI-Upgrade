const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// acts are [l[i], r[i]], breaks are [a[j], b[j]]; all ends are included
function fewestPhotos(l, r, a, b) {
  const raw = a.map((x, j) => [x, b[j]]).sort((p, q) => p[0] - q[0]);
  const breaks = [];
  for (const [start, stop] of raw) {
    const top = breaks[breaks.length - 1];
    if (top && start <= top[1] + 1) top[1] = Math.max(top[1], stop);
    else breaks.push([start, stop]);
  }
  const order = r.map((_, i) => i).sort((x, y) => r[x] - r[y]);
  let photos = 0, last = 0;
  for (const i of order) {
    const begin = l[i];
    let t = r[i];
    if (begin <= last) continue;
    let lo = 0, hi = breaks.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (breaks[mid][0] <= t) lo = mid + 1;
      else hi = mid;
    }
    if (lo > 0 && breaks[lo - 1][1] >= t) t = breaks[lo - 1][0] - 1;
    if (t < begin) return -1;
    photos++;
    last = t;
  }
  return photos;
}

const n = data[0], m = data[1];
const l = [], r = [], a = [], b = [];
for (let i = 0; i < n; i++) { l.push(data[2 + 2 * i]); r.push(data[3 + 2 * i]); }
for (let j = 0; j < m; j++) { a.push(data[2 + 2 * n + 2 * j]); b.push(data[3 + 2 * n + 2 * j]); }
console.log(fewestPhotos(l, r, a, b));
