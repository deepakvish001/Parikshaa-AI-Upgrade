const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minEffort(moves, p) {
  const n = moves.length;
  let total = 0;
  for (let b = 0; b < 30; b++) {
    let c = 0;
    for (const x of moves) c += (x >> b) & 1;
    if (c > 0) total += Math.min(n - c, p);
  }
  return total;
}

console.log(minEffort(data.slice(2), data[1]));
