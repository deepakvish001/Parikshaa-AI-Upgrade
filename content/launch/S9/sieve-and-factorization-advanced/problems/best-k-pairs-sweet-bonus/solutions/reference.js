const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the sum of the k largest gcd(a[i], a[j]) over pairs i < j.
function topSum(n, k, a) {
  let top = 0;
  for (const v of a) top = Math.max(top, v);
  const freq = new Int32Array(top + 1);
  for (const x of a) freq[x]++;
  const exact = new Float64Array(top + 1);
  let total = 0;
  for (let d = top; d >= 1; d--) {
    let c = 0;
    for (let m = d; m <= top; m += d) c += freq[m];
    let pairs = (c * (c - 1)) / 2;
    for (let m = 2 * d; m <= top; m += d) pairs -= exact[m];
    exact[d] = pairs;
    const take = Math.min(k, pairs);
    total += take * d;
    k -= take;
  }
  return total;
}

const n = data[0];
console.log(String(topSum(n, data[1], data.slice(2, n + 2))));
