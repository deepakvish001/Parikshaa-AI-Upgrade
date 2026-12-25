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
  // TODO: your code here
  return [0, 0, 0];
}

// call findCouriers(N) and print
