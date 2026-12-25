const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007n;
// a * b mod p without leaving the exact range of numbers
function times(a, b) {
  return ((a * (b >>> 16)) % 1000000007 * 65536 + a * (b & 65535)) % 1000000007;
}
function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = times(b, b))
    if (e % 2 === 1) r = times(r, b);
  return r;
}

function countPlans(n, k, s) {
  const fact = new Array(n + 1).fill(1);
  const inv = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) fact[i] = times(fact[i - 1], i);
  inv[n] = power(fact[n], 1000000005);
  for (let i = n; i > 0; i--) inv[i - 1] = times(inv[i], i);
  const choose = (a, b) => (b > a ? 0 : times(times(fact[a], inv[b]), inv[a - b]));
  let total = 0;
  for (let a = 0; a < k; a++) {
    const left = choose(s - 1, 2 * a + 1);
    const right = choose(n - s, 2 * (k - 1 - a) + 1);
    total = (total + times(left, right)) % 1000000007;
  }
  return total;
}

console.log(countPlans(data[0], data[1], data[2]));
