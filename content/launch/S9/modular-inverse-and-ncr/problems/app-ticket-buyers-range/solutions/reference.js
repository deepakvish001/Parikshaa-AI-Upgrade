const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

// a * b mod MOD without losing digits
function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function power(base, e) {
  let out = 1;
  while (e > 0) {
    if (e & 1) out = mulMod(out, base);
    base = mulMod(base, base);
    e >>= 1;
  }
  return out;
}

// Return for every question the probability that the app users are in [lo[k], hi[k]], mod 1000000007.
function chances(n, a, b, lo, hi) {
  const x = mulMod(a % MOD, power(b % MOD, MOD - 2));
  const y = (1 - x + MOD) % MOD;
  const fact = new Array(n + 1).fill(1), inv = new Array(n + 1).fill(1);
  const xs = new Array(n + 1).fill(1), ys = new Array(n + 1).fill(1);
  const before = new Array(n + 2).fill(0);
  for (let i = 1; i <= n; i++) fact[i] = mulMod(fact[i - 1], i);
  inv[n] = power(fact[n], MOD - 2);
  for (let i = n; i > 0; i--) inv[i - 1] = mulMod(inv[i], i);
  for (let i = 1; i <= n; i++) {
    xs[i] = mulMod(xs[i - 1], x);
    ys[i] = mulMod(ys[i - 1], y);
  }
  for (let i = 0; i <= n; i++) {
    const ways = mulMod(mulMod(fact[n], inv[i]), inv[n - i]);
    const term = mulMod(mulMod(ways, xs[i]), ys[n - i]);
    before[i + 1] = (before[i] + term) % MOD;
  }
  return lo.map((l, k) => (before[hi[k] + 1] - before[l] + MOD) % MOD);
}

const [n, a, b, q] = data;
const lo = [], hi = [];
for (let k = 0; k < q; k++) {
  lo.push(data[4 + 2 * k]);
  hi.push(data[5 + 2 * k]);
}
console.log(chances(n, a, b, lo, hi).join("\n"));
