const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countQueues(a, b, s, c) {
  if (s + a - b < 0 || s + a - b > c) return 0;
  const M = 1000000007;
  const mul = (x, y) => (((x * (y >>> 16)) % M) * 65536 + x * (y & 65535)) % M;
  const n = a + b;
  const fact = new Array(n + 1).fill(1);
  const inv = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[n];
  let e = M - 2;
  let p = 1;
  while (e > 0) {
    if (e & 1) p = mul(p, base);
    base = mul(base, base);
    e >>= 1;
  }
  inv[n] = p;
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const step = c + 2;
  let total = 0;
  for (let side = 0; side < 2; side++) {
    const first = side === 0 ? a : b - s - 1;
    for (let r = ((first % step) + step) % step; r <= n; r += step) {
      const term = mul(mul(fact[n], inv[r]), inv[n - r]);
      total = (total + (side === 0 ? term : M - term)) % M;
    }
  }
  return total;
}

console.log(countQueues(data[0], data[1], data[2], data[3]));
