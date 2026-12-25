const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countSeatings(n, b, m, k) {
  const M = 1000000007;
  const mul = (x, y) => (((x * (y >>> 16)) % M) * 65536 + x * (y & 65535)) % M;
  const fact = new Array(b + 1).fill(1);
  const inv = new Array(b + 1).fill(1);
  for (let i = 1; i <= b; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[b];
  let e = M - 2;
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, base);
    base = mul(base, base);
    e >>= 1;
  }
  inv[b] = r;
  for (let i = b; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const rest = m - k;
  let total = 0;
  for (let i = 0; i <= rest; i++) {
    const term = mul(mul(mul(fact[rest], inv[i]), inv[rest - i]), fact[b - k - i]);
    total = (total + (i % 2 ? M - term : term)) % M;
  }
  const choose = mul(mul(fact[m], inv[k]), inv[rest]);
  return mul(mul(choose, total), inv[b - n]);
}

console.log(countSeatings(data[0], data[1], data[2], data[3]));
