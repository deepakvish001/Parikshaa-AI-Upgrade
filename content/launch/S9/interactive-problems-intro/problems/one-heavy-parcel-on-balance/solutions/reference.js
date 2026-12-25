const [N, P] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let LIMIT = 0;
for (let power = 1; power < N + 1; power *= 3) LIMIT++;
let asked = 0;

// 1 if parcels a..a+m-1 are heavier than b..b+m-1, -1 if lighter, 0 if equal.
function weigh(a, b, m) {
  if (++asked > LIMIT) {
    console.log("Too many weighings");
    process.exit(0);
  }
  if (m < 1 || Math.min(a, b) < 1 || Math.max(a, b) + m - 1 > N || Math.abs(a - b) < m) {
    console.log("Bad weighing");
    process.exit(0);
  }
  if (a <= P && P < a + m) return 1;
  if (b <= P && P < b + m) return -1;
  return 0;
}

// Return the number of the heavy parcel, or 0 if there is none.
function heavyParcel(n) {
  let lo = 1;
  let hi = n;
  let none = 1;
  while (hi - lo + 1 + none > 1) {
    const total = hi - lo + 1 + none;
    if (total === 2 && none) {
      return weigh(lo, lo > 1 ? 1 : 2, 1) === 1 ? lo : 0;
    }
    let third = 1;
    while (3 * third < total) third *= 3;
    const m = Math.floor((total - third + 1) / 2);
    const result = weigh(lo, lo + m, m);
    if (result === 1) {
      hi = lo + m - 1;
      none = 0;
    } else if (result === -1) {
      lo += m;
      hi = lo + m - 1;
      none = 0;
    } else {
      lo += 2 * m;
    }
  }
  return none ? 0 : lo;
}

console.log(heavyParcel(N));
