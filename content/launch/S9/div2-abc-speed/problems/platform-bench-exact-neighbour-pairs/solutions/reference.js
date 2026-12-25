const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a string of n characters "0"/"1" with k ones and p neighbour pairs, or "-1".
function seatPlan(n, k, p) {
  if (k === 0) return p === 0 ? "0".repeat(n) : "-1";
  if (p > k - 1 || k + (k - p - 1) > n) return "-1";
  const seats = "1".repeat(p + 1) + "01".repeat(k - p - 1);
  return seats + "0".repeat(n - seats.length);
}

const [n, k, p] = data;
console.log(seatPlan(n, k, p));
