const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const N = data[0];
const K = data[1];
const WEIGHT = [0, ...data.slice(2)];
let asked = 0;

// The weight of box i. At most 2k - 1 calls.
function ask(i) {
  if (++asked > 2 * K - 1 || i < 1 || i > N) {
    console.log("Too many questions");
    process.exit(0);
  }
  return WEIGHT[i];
}


// Return the weights of the k lightest boxes in increasing order.
function lightestBoxes(n, k) {
  // TODO: your code here
  return [];
}

// call lightestBoxes(N, K) and print
