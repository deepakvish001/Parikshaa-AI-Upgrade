const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return, for each visitor, the stalls in [l, r] sharing exactly one prime with x.
function countOne(n, a, q, l, r, x) {
  // TODO: your code here
  return new Array(q).fill(0);
}

// read the input, solve, print
