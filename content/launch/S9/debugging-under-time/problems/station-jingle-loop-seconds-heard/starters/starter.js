const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// len is an array of BigInt, ask is an array of [l, r, j] (l and r BigInt, j a number). Return q BigInt answers.
function loopSeconds(n, len, q, ask) {
  // TODO: your code here
  return new Array(q).fill(0n);
}

// read the input, solve, print
