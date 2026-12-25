const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total for exactly k drills.
function bestTraining(v, d, k) {
  const a = v.map((value, i) => [d[i], value]).sort((x, y) => y[0] - x[0]);
  const best = new Array(k + 1).fill(-Infinity);
  best[0] = 0;
  let taken = 0;
  for (const [drop, value] of a) {
    taken = Math.min(k, taken + 1);
    for (let j = taken; j > 0; j--) {
      const score = best[j - 1] + value - drop * (j - 1);
      if (score > best[j]) best[j] = score;
    }
  }
  return best[k];
}

const v = [], d = [];
for (let i = 0; i < data[0]; i++) {
  v.push(data[2 + 2 * i]);
  d.push(data[3 + 2 * i]);
}
console.log(String(bestTraining(v, d, data[1])));
