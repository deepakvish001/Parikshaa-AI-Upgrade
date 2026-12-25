const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// visits[i] = [l, r] of token i + 1. Return the minutes for every token.
function phoneMinutes(visits) {
  // TODO: your code here
  return new Array(visits.length).fill(0);
}

// read the input, solve, print
