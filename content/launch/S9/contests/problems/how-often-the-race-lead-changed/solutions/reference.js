const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leadChanges(n, m, asha, bela) {
  let i = 0, j = 0, gap = 0, last = 0, changes = 0;
  let leftA = asha[0][0], leftB = bela[0][0];
  while (i < n && j < m) {
    const step = Math.min(leftA, leftB);
    gap += step * (asha[i][1] - bela[j][1]);
    if (gap !== 0) {
      const now = gap > 0 ? 1 : -1;
      if (last !== 0 && now !== last) changes++;
      last = now;
    }
    leftA -= step;
    leftB -= step;
    if (leftA === 0 && ++i < n) leftA = asha[i][0];
    if (leftB === 0 && ++j < m) leftB = bela[j][0];
  }
  return changes;
}

const n = data[0], m = data[1];
const pairs = [];
for (let k = 0; k < n + m; k++) pairs.push([data[2 + 2 * k], data[3 + 2 * k]]);
console.log(leadChanges(n, m, pairs.slice(0, n), pairs.slice(n)));
