const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalRefills(n, k, L, x) {
  if (k < 2) return 0;
  const M = 1000000007;
  const mul = (p, q) => (((p * (q >>> 16)) % M) * 65536 + p * (q & 65535)) % M;
  const fact = new Array(n + 1).fill(1);
  const inv = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[n];
  let e = M - 2;
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, base);
    base = mul(base, base);
    e >>= 1;
  }
  inv[n] = r;
  for (let i = n; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => (b > a ? 0 : mul(mul(fact[a], inv[b]), inv[a - b]));
  let total = 0;
  let far = 0;
  for (let j = 0; j < n; j++) {
    while (x[j] - x[far] > L) far++;
    const add = choose(n - 1 - j + far, k - 1) - choose(n - 1 - j, k - 1);
    total = (total + add + M) % M;
  }
  return total;
}

console.log(totalRefills(data[0], data[1], data[2], data.slice(3)));
