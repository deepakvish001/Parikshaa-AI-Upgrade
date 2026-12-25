const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function winningMoves(n, a) {
  const marks = a.map((x) => {
    let p = 0;
    for (; x; x &= x - 1) p++;
    return p;
  });
  let total = 0;
  for (const p of marks) total ^= p % 3;
  if (total === 0) return 0;
  let ways = 0;
  for (const p of marks) {
    const want = (p % 3) ^ total;
    if (p >= 1 && (p - 1) % 3 === want) ways += p;
    else if (p >= 2 && (p - 2) % 3 === want) ways += (p * (p - 1)) / 2;
  }
  return ways;
}

console.log(winningMoves(data[0], data.slice(1)));
