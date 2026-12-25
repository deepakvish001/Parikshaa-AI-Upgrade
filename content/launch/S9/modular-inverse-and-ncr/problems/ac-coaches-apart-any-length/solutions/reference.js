const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;
const TOP = 200005;

// a * b mod MOD without losing digits
function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// One plan per index. Return the list of counts modulo 1000000007.
function layouts(l, r, k, d) {
  const fact = new Array(TOP).fill(1);
  for (let i = 1; i < TOP; i++) fact[i] = mulMod(fact[i - 1], i);
  const inv = new Array(TOP).fill(1);
  let base = fact[TOP - 1], e = MOD - 2, out = 1;
  while (e > 0) {
    if (e & 1) out = mulMod(out, base);
    base = mulMod(base, base);
    e >>= 1;
  }
  inv[TOP - 1] = out;
  for (let i = TOP - 1; i > 0; i--) inv[i - 1] = mulMod(inv[i], i);
  const choose = (x, y) => (x < 0 || y > x ? 0 : mulMod(mulMod(fact[x], inv[y]), inv[x - y]));
  const answers = [];
  for (let j = 0; j < l.length; j++) {
    const shift = (k[j] - 1) * d[j];
    const low = l[j] - shift, high = r[j] - shift;
    answers.push((choose(high + 1, k[j] + 1) - choose(low, k[j] + 1) + MOD) % MOD);
  }
  return answers;
}

const q = data[0];
const l = [], r = [], k = [], d = [];
for (let j = 0; j < q; j++) {
  l.push(data[1 + 4 * j]);
  r.push(data[2 + 4 * j]);
  k.push(data[3 + 4 * j]);
  d.push(data[4 + 4 * j]);
}
console.log(layouts(l, r, k, d).join("\n"));
