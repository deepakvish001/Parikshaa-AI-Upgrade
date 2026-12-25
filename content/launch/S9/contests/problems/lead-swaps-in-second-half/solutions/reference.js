const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function maxSwaps(p, q, a, b) {
  const u = a - p;
  const v = b - p;
  let odd = Math.min(v, u + 1);
  if (odd % 2 === 0) odd--;
  let even = Math.min(u, v + 1);
  if (even % 2 !== 0) even--;
  return Math.max(0, odd, even);
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(maxSwaps(...data.slice(1 + 4 * i, 5 + 4 * i)));
console.log(out.join("\n"));
