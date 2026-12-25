const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

// Return the largest G that fits at least n - 1 posts.
function largestGap(x) {
  // TODO: your code here
  return 1;
}

// read the input, solve, print
