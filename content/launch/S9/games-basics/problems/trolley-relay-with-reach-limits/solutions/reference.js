const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lo and hi hold shelves 1..n at index 0..n-1. Return [winning shelves, first push].
function trolleyGame(lo, hi) {
  const n = lo.length;
  const near = new Int32Array(2 * n + 2).fill(n + 1);
  let wins = 0, first = -1;
  for (let i = n; i >= 1; i--) {
    const target = near[i + lo[i - 1]];
    const winning = target <= n && target <= i + hi[i - 1];
    near[i] = winning ? near[i + 1] : i;
    if (winning) wins++;
    if (i === 1 && winning) first = target;
  }
  return [wins, first];
}

const n = data[0];
const lo = [], hi = [];
for (let i = 0; i < n; i++) {
  lo.push(data[2 * i + 1]);
  hi.push(data[2 * i + 2]);
}
console.log(trolleyGame(lo, hi).join(" "));
