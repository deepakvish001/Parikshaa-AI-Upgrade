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
  if (n === 1) return [1, ask(1)];
  const read = (x) => (x <= n ? ask(x) : -x);
  const fib = [0, 1];
  while (fib[fib.length - 1] < n + 1) fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
  let k = fib.length - 1;
  let lo = 0;
  let x = fib[k - 2];
  let y = fib[k - 1];
  let atX = read(x);
  let atY = read(y);
  while (k > 4) {
    k--;
    if (atX < atY) {
      lo = x;
      x = y;
      atX = atY;
      y = lo + fib[k - 1];
      atY = read(y);
    } else {
      y = x;
      atY = atX;
      x = lo + fib[k - 2];
      atX = read(x);
    }
  }
  return atX > atY ? [x, atX] : [y, atY];
}

console.log(heaviestShelf(N).join(" "));
