const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function winningMoves(a, k) {
  let total = 0;
  for (const x of a) total ^= x % (k + 1);
  if (total === 0) return 0;
  let ways = 0;
  for (const x of a) {
    const now = x % (k + 1);
    const want = now ^ total;
    if (want < now || (want <= k && x > k)) ways++;
  }
  return ways;
}

const [n, k] = data;
console.log(winningMoves(data.slice(2, 2 + n), k));
