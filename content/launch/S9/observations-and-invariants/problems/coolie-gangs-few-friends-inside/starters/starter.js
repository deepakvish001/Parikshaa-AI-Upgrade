const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds pairs [u, v] with coolies counted from 1. Return the n gangs, each from 1 to k.
function makeGangs(n, k, edges) {
  // TODO: your code here
  return new Array(n).fill(1);
}

// read the input, solve, print
