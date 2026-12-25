const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x[i] is the first cell of the mark of jump i. Return the visible cells of every jump.
function visibleCells(n, w, x) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
