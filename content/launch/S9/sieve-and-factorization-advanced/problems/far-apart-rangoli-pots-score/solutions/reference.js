const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest gcd(a[i], a[j]) * (j - i) over pairs i < j.
function bestScore(n, a) {
  let top = 0;
  for (const v of a) top = Math.max(top, v);
  const first = new Int32Array(top + 1).fill(n);
  const last = new Int32Array(top + 1).fill(-1);
  for (let i = 0; i < n; i++) {
    if (first[a[i]] === n) first[a[i]] = i;
    last[a[i]] = i;
  }
  let best = 0;
  for (let d = 1; d <= top; d++) {
    let low = n;
    let high = -1;
    for (let m = d; m <= top; m += d) {
      if (first[m] < low) low = first[m];
      if (last[m] > high) high = last[m];
    }
    best = Math.max(best, d * (high - low));
  }
  return best;
}

const n = data[0];
console.log(bestScore(n, data.slice(1, n + 1)));
