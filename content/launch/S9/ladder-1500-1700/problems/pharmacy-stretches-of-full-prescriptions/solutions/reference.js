const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of clean stretches.
function countStretches(n, k, w, a) {
  const have = new Array(k).fill(0);
  const seen = new Map([[have.join(), 1]]);
  let total = 0;
  for (const kind of a) {
    have[kind - 1]++;
    const full = Math.floor(have[0] / w[0]);
    const key = have.map((c, j) => c - full * w[j]).join();
    const times = seen.get(key) || 0;
    total += times;
    seen.set(key, times + 1);
  }
  return total;
}

const n = data[0];
const k = data[1];
console.log(String(countStretches(n, k, data.slice(2, 2 + k), data.slice(2 + k))));
