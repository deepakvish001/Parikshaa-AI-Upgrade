const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countRuns(n, a) {
  let limit = 2;
  for (const x of a) limit = Math.max(limit, x + 1);
  const spf = new Int32Array(limit);
  const last = new Int32Array(limit).fill(-1);
  for (let p = 2; p < limit; p++)
    if (!spf[p])
      for (let m = p; m < limit; m += p)
        if (!spf[m]) spf[m] = p;
  let start = 0;
  let total = 0;
  for (let i = 0; i < n; i++) {
    let x = a[i];
    while (x > 1) {
      const p = spf[x];
      while (x % p === 0) x /= p;
      if (last[p] >= start) start = last[p] + 1;
      last[p] = i;
    }
    total += i - start + 1;
  }
  return total;
}

const n = data[0];
console.log(String(countRuns(n, data.slice(1))));
