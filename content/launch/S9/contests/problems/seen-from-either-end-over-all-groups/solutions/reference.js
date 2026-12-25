const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function seenTotal(n, h) {
  const MOD = 998244353;
  let top = 0;
  for (const x of h) top = Math.max(top, x);
  const left = new Int32Array(n), right = new Int32Array(n);
  for (let side = 0; side < 2; side++) {
    const tree = new Int32Array(top + 1);
    for (let seen = 0; seen < n; seen++) {
      const at = side === 0 ? seen : n - 1 - seen;
      let smaller = 0;
      for (let i = h[at] - 1; i > 0; i &= i - 1) smaller += tree[i];
      (side === 0 ? left : right)[at] = seen - smaller;
      for (let i = h[at]; i <= top; i += i & -i) tree[i]++;
    }
  }
  const power = [1];
  for (let i = 1; i < n; i++) power.push((power[i - 1] * 2) % MOD);
  let total = 0;
  for (let i = 0; i < n; i++) {
    const add = power[n - 1 - left[i]] + power[n - 1 - right[i]] - power[n - 1 - left[i] - right[i]];
    total = (total + add + MOD) % MOD;
  }
  return total;
}

console.log(seenTotal(data[0], data.slice(1)));
