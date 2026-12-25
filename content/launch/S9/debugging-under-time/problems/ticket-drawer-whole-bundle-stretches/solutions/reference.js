const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Count the stretches of length >= L whose sum is divisible by m.
function bundleStretches(n, L, m, a) {
  const rem = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) rem[i + 1] = (((rem[i] + a[i]) % m) + m) % m;
  const seen = new Map();
  let total = 0;
  for (let j = L; j <= n; j++) {
    const old = rem[j - L];
    seen.set(old, (seen.get(old) || 0) + 1);
    total += seen.get(rem[j]) || 0;
  }
  return total;
}

const [n, L, m] = data;
console.log(String(bundleStretches(n, L, m, data.slice(3, 3 + n))));
