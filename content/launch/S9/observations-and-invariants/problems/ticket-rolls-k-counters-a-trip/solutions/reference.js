const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the number of rolls at counter i. Return the number of trips, or -1.
function minTrips(a, k) {
  const n = a.length;
  let total = 0;
  let low = a[0];
  let high = a[0];
  for (const x of a) {
    total += x;
    low = Math.min(low, x);
    high = Math.max(high, x);
  }
  if (n === k) return low === high ? 0 : -1;
  const first = Math.max(high, Math.ceil((total - k * low) / (n - k)));
  for (let last = first; last < first + k; last++) {
    if ((n * last - total) % k === 0) return (n * last - total) / k;
  }
  return -1;
}

const out = [];
let at = 1;
for (let c = 0; c < data[0]; c++) {
  const n = data[at];
  const k = data[at + 1];
  out.push(minTrips(data.slice(at + 2, at + 2 + n), k));
  at += 2 + n;
}
console.log(out.join("\n"));
