const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is given for i = 1..n (0 = smudged). Return 1 or 0 for each m.
function canFinish(n, p, ms) {
  // TODO: your code here
  return new Array(ms.length).fill(0);
}

// read the input, solve, print
