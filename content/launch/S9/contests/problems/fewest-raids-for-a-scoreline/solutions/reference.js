const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minRaids(x, y, k) {
  const a = Math.ceil(x / k);
  const b = Math.ceil(y / k);
  return Math.max(2 * a - 1, 2 * b, 0);
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(minRaids(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]));
console.log(out.join("\n"));
