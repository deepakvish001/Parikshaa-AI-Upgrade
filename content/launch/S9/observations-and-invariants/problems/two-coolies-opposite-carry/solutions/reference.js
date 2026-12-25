const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i], b[i] are the bags of coach i now and wanted. Return the cost, or -1.
function soloCarries(a, b) {
  const n = a.length;
  let total = 0;
  let shift = 0;
  for (let i = 0; i < n; i++) {
    total += b[i] - a[i];
    shift = (((shift + i * (b[i] - a[i])) % n) + n) % n;
  }
  if (total !== 0) return -1;
  return Math.min(shift, n - shift);
}

const n = data[0];
console.log(soloCarries(data.slice(1, n + 1), data.slice(n + 1)));
