const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const N = data[0];
const D = data[1];
const WET = new Int32Array(N + 1); // WET[i] is the number of wet slots among 1..i
for (let i = 0; i < D; i++) WET[data[2 + i]] = 1;
for (let i = 1; i <= N; i++) WET[i] += WET[i - 1];
let LIMIT = 1;
for (let size = 1; size < N; size *= 2) LIMIT += Math.min(size, D);
let asked = 0;

// The number of wet slots from l to r.
function scan(l, r) {
  if (++asked > LIMIT || l < 1 || l > r || r > N) {
    console.log("Too many questions");
    process.exit(0);
  }
  return WET[r] - WET[l - 1];
}


// Return the wet slots in increasing order.
function wetSlots(n) {
  // TODO: your code here
  return [];
}

// call wetSlots(N) and print
