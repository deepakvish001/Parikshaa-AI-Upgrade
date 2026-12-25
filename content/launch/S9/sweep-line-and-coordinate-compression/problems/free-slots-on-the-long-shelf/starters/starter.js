const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parcels[i] = [l, r], queries[j] = [a, b]. Return the answers.
function freeSlots(parcels, queries) {
  // TODO: your code here
  return new Array(queries.length).fill(0);
}

// read the input, solve, print
