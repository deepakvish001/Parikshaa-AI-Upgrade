const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// blocks is an array of [s, e]. Return [number of starts, earliest start or -1].
function freightStarts(n, t, d, blocks) {
  blocks.sort((a, b) => a[0] - b[0]);
  blocks.push([t + 1, t + 1]);
  let freeAt = 1;
  let total = 0;
  let first = -1;
  for (const [s, e] of blocks) {
    const gap = s - freeAt;
    if (gap >= d) {
      total += gap - d + 1;
      if (first === -1) first = freeAt;
    }
    freeAt = Math.max(freeAt, e + 1);
  }
  return [total, first];
}

const [n, t, d] = data;
const blocks = [];
for (let i = 0; i < n; i++) blocks.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(freightStarts(n, t, d, blocks).join(" "));
