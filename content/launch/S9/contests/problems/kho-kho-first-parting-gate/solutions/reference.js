const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function walkGates(a, lo, hi, gate) {
  if (hi - lo < 2 || gate === 30) return 0n;
  let mid = lo;
  for (let i = lo; i < hi; i++) {
    if (!((a[i] >> gate) & 1)) {
      const t = a[i];
      a[i] = a[mid];
      a[mid++] = t;
    }
  }
  let here = 0n;
  if (mid > lo && hi > mid) here = BigInt((mid - lo) * (hi - mid)) << BigInt(gate);
  return here + walkGates(a, lo, mid, gate + 1) + walkGates(a, mid, hi, gate + 1);
}

function splitScore(codes) {
  return walkGates(Int32Array.from(codes), 0, codes.length, 0);
}

console.log(String(splitScore(data.slice(1))));
