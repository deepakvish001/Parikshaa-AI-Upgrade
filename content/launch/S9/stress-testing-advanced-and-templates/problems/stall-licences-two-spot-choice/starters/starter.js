const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function findRoot(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// each vendor is [u, v, f]. Return the largest total fee.
function bestFees(n, vendors) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
