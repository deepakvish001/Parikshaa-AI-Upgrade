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
  // TODO: your code here
  return 0;
}

console.log(String(findBadge(data[0], data[1], data[2])));
