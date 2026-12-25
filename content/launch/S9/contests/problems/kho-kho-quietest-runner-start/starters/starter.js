const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each watch is [l, r, s, e]. Return [fewest tags, smallest delay].
function quietStart(watches, D) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
