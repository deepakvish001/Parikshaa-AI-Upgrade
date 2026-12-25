const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest sum of finishing minutes, or -1.
function totalFinish(a, b) {
  if (Math.abs(a.length - b.length) > 1) return -1;
  a.sort((x, y) => x - y);
  b.sort((x, y) => x - y);
  const sum = (v) => v.reduce((s, x) => s + x, 0);
  if (b.length > a.length || (b.length === a.length && sum(b) < sum(a))) [a, b] = [b, a];
  let clock = 0, total = 0;
  for (let i = 0; i < a.length + b.length; i++) {
    clock += i % 2 === 0 ? a[i >> 1] : b[i >> 1];
    total += clock;
  }
  return total;
}

console.log(String(totalFinish(data.slice(2, 2 + data[0]), data.slice(2 + data[0]))));
