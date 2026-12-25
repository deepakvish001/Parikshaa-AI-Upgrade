const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalLongest(n, S) {
  const M = 1000000007;
  const mul = (x, y) => (((x * (y >>> 16)) % M) * 65536 + x * (y & 65535)) % M;
  const size = n + S;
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
  const rest = new Int32Array(S + 1);
  for (let r = 0; r <= S; r++) rest[r] = mul(mul(fact[r + n - 1], inv[r]), inv[n - 1]);
  let total = 0;
  for (let j = 1; j <= Math.min(n, S); j++) {
    const ways = mul(mul(fact[n], inv[j]), inv[n - j]);
    let inside = 0;
    for (let r = S - j; r >= 0; r -= j) inside = (inside + rest[r]) % M;
    total = (total + mul(j % 2 ? ways : M - ways, inside)) % M;
  }
  return total;
}

console.log(totalLongest(data[0], data[1]));
