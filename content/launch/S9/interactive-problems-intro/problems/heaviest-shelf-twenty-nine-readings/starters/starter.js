const [N, P, A, B, S] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const TOP = 2000000000;
let asked = 0;

// The load of shelf i. At most 29 calls.
function ask(i) {
  if (++asked > 29 || i < 1 || i > N) {
    console.log("Too many questions");
    process.exit(0);
  }
  if (i === P) return TOP;
  if (i < P) return TOP - A * (P - i) - ((i * S) % A);
  return TOP - B * (i - P) - ((i * S) % B);
}

// Return [shelf, load] of the heaviest shelf.
function heaviestShelf(n) {
  // TODO: your code here
  return [0, 0];
}

// call heaviestShelf(N) and print
