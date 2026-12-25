const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Patient i is awake from l[i] to r[i]; rounds are at x, x+P, ... Return [met, count of x].
function bestOffset(n, P, l, r) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
