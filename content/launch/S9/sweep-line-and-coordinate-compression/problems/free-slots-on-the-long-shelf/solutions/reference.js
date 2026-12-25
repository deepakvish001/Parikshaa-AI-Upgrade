const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parcels[i] = [l, r], queries[j] = [a, b]. Return the answers.
function freeSlots(parcels, queries) {
  parcels.sort((x, y) => x[0] - y[0]);
  const starts = [], ends = [], before = [];
  let total = 0;
  for (const [l, r] of parcels) {
    const k = starts.length - 1;
    if (k >= 0 && l <= ends[k] + 1) {
      total += Math.max(0, r - ends[k]);
      ends[k] = Math.max(ends[k], r);
    } else {
      starts.push(l);
      ends.push(r);
      before.push(total);
      total += r - l + 1;
    }
  }
  const covered = (x) => {
    let lo = 0, hi = starts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    const i = lo - 1;
    return i < 0 ? 0 : before[i] + Math.min(x, ends[i]) - starts[i] + 1;
  };
  return queries.map(([a, b]) => b - a + 1 - (covered(b) - covered(a - 1)));
}

const n = data[0];
const parcels = [], queries = [];
for (let i = 2; i < data.length; i += 2) (parcels.length < n ? parcels : queries).push([data[i], data[i + 1]]);
console.log(freeSlots(parcels, queries).join("\n"));
