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
  // TODO: your code here
  return 0;
}

// call heavyParcel(N) and print
