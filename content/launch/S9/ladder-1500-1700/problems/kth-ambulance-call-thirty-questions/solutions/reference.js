const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const register = Int32Array.from(data.slice(3, 3 + data[0])).sort();
let asked = 0;

function below(value) {
  let lo = 0;
  let hi = register.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (register[mid] < value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function ask(lo, hi) {
  if (++asked > 30) {
    console.log("Too many questions");
    process.exit(0);
  }
  return below(hi + 1) - below(lo);
}

// Return the badge number of the ambulance called k-th.
function findBadge(n, y, k) {
  let low = 0;
  for (let bit = 29; bit >= 0; bit--) {
    const first = (y >> bit) & 1;
    const start = low + (first << bit);
    const count = ask(start, start + ((1 << bit) - 1));
    if (k <= count) {
      low = start;
    } else {
      k -= count;
      low += (1 - first) << bit;
    }
  }
  return low;
}

console.log(String(findBadge(data[0], data[1], data[2])));
