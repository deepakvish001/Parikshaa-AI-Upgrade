const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x, y: sprint and jump points. Return the expected number of calls modulo 998244353.
function expectedCalls(n, x, y) {
  const MOD = 998244353;
  const TOP = 1000000;
  const inv = [0, 1];
  for (let i = 2; i <= n; i++) inv.push(Number((BigInt(MOD - Math.floor(MOD / i)) * BigInt(inv[MOD % i])) % BigInt(MOD)));
  const tree = new Int32Array(TOP + 1);
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => x[b] - x[a]);
  let total = 0;
  for (let start = 0, end = 0; start < n; start = end) {
    for (; end < n && x[order[end]] === x[order[start]]; end++)
      for (let at = TOP + 1 - y[order[end]]; at <= TOP; at += at & -at) tree[at]++;
    for (let j = start; j < end; j++) {
      let d = 0;
      for (let at = TOP + 1 - y[order[j]]; at > 0; at &= at - 1) d += tree[at];
      total += inv[d];
    }
  }
  return total % MOD;
}

const n = data[0];
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 * i + 1]);
  y.push(data[2 * i + 2]);
}
console.log(expectedCalls(n, x, y));
