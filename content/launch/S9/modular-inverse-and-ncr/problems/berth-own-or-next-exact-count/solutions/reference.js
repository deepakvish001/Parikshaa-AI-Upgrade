const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countClose(n, k) {
  const M = 1000000007;
  const mul = (x, y) => (((x * (y >>> 16)) % M) * 65536 + x * (y & 65535)) % M;
  const size = 2 * n;
  const fact = new Array(size + 1).fill(1);
  const inv = new Array(size + 1).fill(1);
  for (let i = 1; i <= size; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[size];
  let e = M - 2;
  let p = 1;
  while (e > 0) {
    if (e & 1) p = mul(p, base);
    base = mul(base, base);
    e >>= 1;
  }
  inv[size] = p;
  for (let i = size; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  let total = 0;
  for (let j = k; j <= n; j++) {
    const chains = mul(mul(fact[2 * n - j], inv[j]), inv[2 * n - 2 * j]);
    const pick = mul(mul(fact[j], inv[k]), inv[j - k]);
    const term = mul(mul(chains, fact[n - j]), pick);
    total = (total + ((j - k) % 2 ? M - term : term)) % M;
  }
  return total;
}

console.log(countClose(data[0], data[1]));
