const [N, ...DOORS] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let asked = 0;

// Distance from door x to the closest courier. At most 4 calls.
function nearest(x) {
  if (++asked > 4 || x < 1 || x > N) {
    console.log("Too many questions");
    process.exit(0);
  }
  return Math.min(...DOORS.map((d) => Math.abs(x - d)));
}

// Return the three doors in increasing order.
function findCouriers(n) {
  const a = 1 + nearest(1);
  const c = n - nearest(n);
  const mid = Math.floor((a + c) / 2);
  const d = nearest(mid);
  let b;
  if (d === 0) b = mid;
  else if (mid - d > a && (mid + d >= c || nearest(mid - d) === 0)) b = mid - d;
  else b = mid + d;
  return [a, b, c];
}

console.log(findCouriers(N).join(" "));
