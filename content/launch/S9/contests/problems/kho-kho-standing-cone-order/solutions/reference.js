const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function standingCones(flips, asks) {
  const blocks = flips.length;
  const points = new Int32Array(2 * blocks);
  for (let i = 0; i < blocks; i++) {
    points[2 * i] = flips[i][0];
    points[2 * i + 1] = flips[i][1] + 1;
  }
  points.sort();
  const total = new Array(blocks + 1).fill(0);
  for (let i = 0; i < blocks; i++) total[i + 1] = total[i] + points[2 * i + 1] - points[2 * i];
  return asks.map((k) => {
    let lo = 0, hi = blocks;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (total[mid + 1] >= k) hi = mid;
      else lo = mid + 1;
    }
    return lo < blocks ? points[2 * lo] + k - total[lo] - 1 : -1;
  });
}

const flips = [];
for (let i = 0; i < data[0]; i++) flips.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(standingCones(flips, data.slice(2 + 2 * data[0])).join(" "));
