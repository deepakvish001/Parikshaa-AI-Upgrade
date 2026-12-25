const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is given for i = 1..n. Return one answer for each k in ks.
function swapsNeeded(n, p, ks) {
  // TODO: your code here
  return new Array(ks.length).fill(0);
}

// read the input, solve, print
