const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestFloat(a, b) {
  const group = (i) => (b[i] >= 0 ? 0 : 1);
  const key = (i) => (b[i] >= 0 ? a[i] : -(a[i] + b[i]));
  const order = a.map((_, i) => i).sort((x, y) => group(x) - group(y) || key(x) - key(y));
  let change = 0, start = 0;
  for (const i of order) {
    start = Math.max(start, a[i] - change);
    change += b[i];
  }
  return start;
}

const a = [], b = [];
for (let i = 0; i < data[0]; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
console.log(smallestFloat(a, b));
