const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

// (a * b) % MOD without losing precision
function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// Return, for each order, the number of divisors of lcm(a[l..r]) modulo 1000000007.
function ringWays(n, a, q, l, r) {
  const top = 100000;
  const spf = new Int32Array(top + 1);
  for (let p = 2; p * p <= top; p++) {
    if (spf[p]) continue;
    for (let m = p * p; m <= top; m += p) if (!spf[m]) spf[m] = p;
  }
  const powerOf = (base, exp) => {
    let result = 1;
    for (; exp > 0; exp = Math.floor(exp / 2), base = mulMod(base, base)) if (exp % 2) result = mulMod(result, base);
    return result;
  };
  const drop = [0];
  for (let k = 1; k < 20; k++) drop.push(mulMod(k, powerOf(k + 1, MOD - 2)));
  const tree = new Array(n + 1).fill(1);
  const multiply = (position, factor) => {
    for (let i = n + 1 - position; i <= n; i += i & -i) tree[i] = mulMod(tree[i], factor);
  };
  const waiting = Array.from({ length: n + 1 }, () => []);
  for (let k = 0; k < q; k++) waiting[r[k]].push(k);
  const latest = new Int32Array((top + 1) * 18);
  const answers = new Array(q).fill(1);
  for (let position = 1; position <= n; position++) {
    let rest = a[position - 1];
    let gain = 1;
    const removed = [];
    while (rest > 1) {
      const p = spf[rest] || rest;
      let e = 0;
      while (rest % p === 0) {
        rest /= p;
        e++;
        const seen = latest[p * 18 + e];
        if (seen) removed.push(seen, drop[e]);
        latest[p * 18 + e] = position;
      }
      gain *= e + 1;
    }
    multiply(position, gain);
    for (let i = 0; i < removed.length; i += 2) multiply(removed[i], removed[i + 1]);
    for (const index of waiting[position]) {
      let result = 1;
      for (let i = n + 1 - l[index]; i > 0; i &= i - 1) result = mulMod(result, tree[i]);
      answers[index] = result;
    }
  }
  return answers;
}

const n = data[0];
const q = data[1];
const a = data.slice(2, n + 2);
const l = [];
const r = [];
for (let i = 0, at = n + 2; i < q; i++, at += 2) {
  l.push(data[at]);
  r.push(data[at + 1]);
}
console.log(ringWays(n, a, q, l, r).join("\n"));
