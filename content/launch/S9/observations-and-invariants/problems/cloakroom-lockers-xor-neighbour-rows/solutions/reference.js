const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the code of the i-th locker. Return the number of reachable rows modulo 1000000007.
function countRows(a) {
  const mod = 1000000007n;
  const times = new Int32Array(1 << 20);
  let prefix = 0;
  let ways = 1n, repeats = 1n;
  for (let i = 0; i + 1 < a.length; i++) {
    prefix ^= a[i];
    const now = ++times[prefix];
    ways = (ways * BigInt(i + 1)) % mod;
    repeats = (repeats * BigInt(now)) % mod;
  }
  let result = ways, base = repeats, e = mod - 2n;
  while (e > 0n) {
    if (e & 1n) result = (result * base) % mod;
    base = (base * base) % mod;
    e >>= 1n;
  }
  return String(result);
}

console.log(countRows(data.slice(1)));
