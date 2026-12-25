const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPairs(q) {
  const size = q.length;
  let other = new Float64Array(size);
  let count = 0;
  for (let width = 1; width < size; width *= 2) {
    for (let lo = 0; lo < size; lo += 2 * width) {
      const mid = Math.min(lo + width, size), hi = Math.min(lo + 2 * width, size);
      let i = lo, j = mid, out = lo;
      while (i < mid && j < hi) {
        if (q[i] < q[j]) {
          other[out++] = q[i++];
        } else {
          count += mid - i;
          other[out++] = q[j++];
        }
      }
      while (i < mid) other[out++] = q[i++];
      while (j < hi) other[out++] = q[j++];
    }
    [q, other] = [other, q];
  }
  return count;
}

function kthPace(n, k, d, t) {
  let lo = 0, hi = 1001;
  for (let step = 0; step < 32; step++) {
    const mid = (lo + hi) / 2;
    const q = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) q[i + 1] = q[i] + (t[i] - mid * d[i]);
    if (countPairs(q) >= k) hi = mid;
    else lo = mid;
  }
  return hi;
}

const n = data[0], k = data[1];
const d = [];
const t = [];
for (let i = 0; i < n; i++) {
  d.push(data[2 + 2 * i]);
  t.push(data[3 + 2 * i]);
}
console.log(kthPace(n, k, d, t).toFixed(6));
