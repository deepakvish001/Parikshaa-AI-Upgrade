const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h is the plan in order, r the reaches. Return how many heights each athlete clears.
function heightsCleared(n, h, q, r) {
  // TODO: your code here
  return new Array(q).fill(0);
}

// read the input, solve, print
