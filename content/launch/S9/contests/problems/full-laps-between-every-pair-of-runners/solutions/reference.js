const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalLaps(n, L, d) {
  const s = Int32Array.from(d).sort();
  const order = Int32Array.from(new Set(s.map((x) => x % L))).sort();
  const size = order.length;
  const tree = new Int32Array(size + 1);
  let total = 0n;
  let lapsBefore = 0;
  for (let seen = 0; seen < n; seen++) {
    const rest = s[seen] % L;
    const laps = (s[seen] - rest) / L;
    let lo = 0, hi = size - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (order[mid] < rest) lo = mid + 1;
      else hi = mid;
    }
    let atMost = 0;
    for (let i = lo + 1; i > 0; i &= i - 1) atMost += tree[i];
    total += BigInt(seen * laps - lapsBefore - (seen - atMost));
    lapsBefore += laps;
    for (let i = lo + 1; i <= size; i += i & -i) tree[i]++;
  }
  return total;
}

console.log(String(totalLaps(data[0], data[1], data.slice(2))));
