const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

// a * b mod MOD without losing digits
function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function inverseOf(base) {
  let e = MOD - 2, out = 1;
  while (e > 0) {
    if (e & 1) out = mulMod(out, base);
    base = mulMod(base, base);
    e >>= 1;
  }
  return out;
}

// Platform i is crossed with probability a[i]/b[i]. Return the expected minutes of each question, mod 1000000007.
function walkTimes(n, a, b, left, right) {
  const total = new Array(n + 1).fill(0);
  let step = 0;
  for (let i = 0; i < n; i++) {
    const top = (b[i] + mulMod(b[i] - a[i], step)) % MOD;
    step = mulMod(top, inverseOf(a[i]));
    total[i + 1] = (total[i] + step) % MOD;
  }
  return left.map((l, k) => (total[right[k]] - total[l] + MOD) % MOD);
}

const n = data[0], q = data[1];
const a = [], b = [], left = [], right = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
for (let k = 0; k < q; k++) {
  left.push(data[2 + 2 * n + 2 * k]);
  right.push(data[3 + 2 * n + 2 * k]);
}
console.log(walkTimes(n, a, b, left, right).join("\n"));
