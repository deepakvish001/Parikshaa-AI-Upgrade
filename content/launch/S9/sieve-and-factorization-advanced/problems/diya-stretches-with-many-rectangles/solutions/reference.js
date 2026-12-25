const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of stretches whose product has at least k divisors.
function countGrand(n, k, a) {
  let top = 0;
  for (const v of a) top = Math.max(top, v);
  const spf = new Int32Array(top + 1);
  for (let p = 2; p * p <= top; p++) {
    if (spf[p]) continue;
    for (let m = p * p; m <= top; m += p) if (!spf[m]) spf[m] = p;
  }
  const power = new Int32Array(top + 1);
  let divisors = 1;
  let total = 0;
  let left = 0;
  const change = (x, sign) => {
    while (x > 1) {
      const p = spf[x] || x;
      let e = 0;
      while (x % p === 0) {
        x /= p;
        e++;
      }
      const old = power[p];
      divisors = (divisors / (old + 1)) * (old + sign * e + 1);
      power[p] = old + sign * e;
    }
  };
  for (let right = 0; right < n; right++) {
    change(a[right], 1);
    while (left <= right && divisors >= k) change(a[left++], -1);
    total += left;
  }
  return total;
}

const n = data[0];
console.log(String(countGrand(n, data[1], data.slice(2, n + 2))));
