const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Cut c into blocks of at least L distinct numbers. Return the count mod 1000000007.
function countPackings(n, L, c) {
  const MOD = 1000000007;
  const ways = new Array(n + 1).fill(0);
  const prefix = new Array(n + 2).fill(0);
  ways[0] = 1;
  prefix[1] = 1;
  const seen = new Int32Array(1000001);
  let low = 0;
  for (let i = 1; i <= n; i++) {
    const x = c[i - 1];
    low = Math.max(low, seen[x]);
    seen[x] = i;
    const high = i - L;
    if (high >= low) ways[i] = (prefix[high + 1] - prefix[low] + MOD) % MOD;
    prefix[i + 1] = (prefix[i] + ways[i]) % MOD;
  }
  return ways[n];
}

console.log(String(countPackings(data[0], data[1], data.slice(2, 2 + data[0]))));
