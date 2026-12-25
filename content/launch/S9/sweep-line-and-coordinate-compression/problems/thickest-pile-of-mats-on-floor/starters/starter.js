const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// mats[i] = [x1, y1, x2, y2]. Return [thickness, area]; the area is a BigInt.
function thickest(mats) {
  // TODO: your code here
  return [0, 0n];
}

// read the input, solve, print
