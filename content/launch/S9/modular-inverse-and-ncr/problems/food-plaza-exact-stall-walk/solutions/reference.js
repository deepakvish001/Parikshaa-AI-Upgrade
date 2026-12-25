const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countWalks(A, B, x1, y1, x2, y2, t) {
  const M = 1000000007;
  const mul = (p, q) => (((p * (q >>> 16)) % M) * 65536 + p * (q & 65535)) % M;
  const size = A + B;
  const fact = new Array(size + 1).fill(1);
  const inv = new Array(size + 1).fill(1);
  for (let i = 1; i <= size; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[size];
  let e = M - 2;
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, base);
    base = mul(base, base);
    e >>= 1;
  }
  inv[size] = r;
  for (let i = size; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const ways = (dx, dy) => mul(mul(fact[dx + dy], inv[dx]), inv[dy]);
  let total = 0;
  let met = 0;
  const left = y2 - y1 + 1;
  const below = x2 - x1 + 1;
  for (let k = 0; k < left + below; k++) {
    const ex = k < left ? x1 : x1 + (k - left);
    const ey = k < left ? y1 + k : y1;
    const before = k < left ? ways(x1 - 1, ey) : ways(ex, y1 - 1);
    if (t === 0) {
      met = (met + mul(before, ways(A - ex, B - ey))) % M;
      continue;
    }
    let found = 0;
    const u = ex + t - 1 - (y2 - ey);
    if (ex <= u && u <= x2) found = (found + mul(ways(u - ex, y2 - ey), ways(A - u, B - y2 - 1))) % M;
    const v = ey + t - 1 - (x2 - ex);
    if (ey <= v && v <= y2) found = (found + mul(ways(x2 - ex, v - ey), ways(A - x2 - 1, B - v))) % M;
    total = (total + mul(before, found)) % M;
  }
  if (t === 0) return (ways(A, B) - met + M) % M;
  return total;
}

console.log(countWalks(...data));
