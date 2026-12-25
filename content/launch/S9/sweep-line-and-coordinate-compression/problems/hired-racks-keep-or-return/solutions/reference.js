const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parcels[i] = [l, r]. Return the smallest total cost, as a BigInt.
function cheapestRacks(parcels, R, F) {
  const n = parcels.length;
  const starts = Int32Array.from(parcels, (p) => p[0]).sort();
  const ends = Int32Array.from(parcels, (p) => p[1]).sort();
  let used = 0;
  for (const [l, r] of parcels) used += r - l;
  let total = BigInt(used) * BigInt(R);
  const idle = [];
  let a = 0;
  let b = 0;
  while (b < n) {
    const day = a < n ? Math.min(starts[a], ends[b]) : ends[b];
    let need = 0;
    while (a < n && starts[a] === day) {
      need++;
      a++;
    }
    while (b < n && ends[b] === day) {
      need--;
      b++;
    }
    if (need < 0) idle.push([day, -need]);
    while (need > 0 && idle.length > 0) {
      const last = idle[idle.length - 1];
      const take = Math.min(need, last[1]);
      total += BigInt(take) * BigInt(Math.min((day - last[0]) * R, F));
      need -= take;
      last[1] -= take;
      if (last[1] === 0) idle.pop();
    }
    if (need > 0) total += BigInt(need) * BigInt(F);
  }
  return total;
}

const [n, R, F] = data;
const parcels = [];
for (let i = 0; i < n; i++) parcels.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(String(cheapestRacks(parcels, R, F)));
