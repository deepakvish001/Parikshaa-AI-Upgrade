const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007n;

function power(base, e) {
  let result = 1n;
  for (; e > 0n; e >>= 1n, base = (base * base) % MOD) if (e & 1n) result = (result * base) % MOD;
  return result;
}

function countOrders(n, wins) {
  const fact = new Array(n + 1).fill(1n);
  const inverse = new Array(n + 1).fill(1n);
  const ways = new Array(n + 2).fill(0n);
  for (let i = 1; i <= n; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  inverse[n] = power(fact[n], MOD - 2n);
  for (let i = n; i > 0; i--) inverse[i - 1] = (inverse[i] * BigInt(i)) % MOD;
  ways[n + 1] = 1n;
  let reach = 1n, forced = n + 1;
  for (let p = n; p >= 1; p--) {
    const w = wins[p - 1];
    if (w === -1) {
      ways[p] = reach;
    } else {
      const q = p > 1 ? p + w : w + 2;
      if (p < q && q <= forced) ways[p] = (((ways[q] * fact[q - 2]) % MOD) * inverse[p - 1]) % MOD;
    }
    if (w > 0) {
      reach = ways[p];
      forced = p;
    } else {
      reach = (reach * BigInt(p - 1) + ways[p]) % MOD;
    }
  }
  return ways[1];
}

const n = data[0];
console.log(String(countOrders(n, data.slice(1, n + 1))));
