const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a string with 'Y' or 'N' for every target.
function canStop(p, x, targets) {
  let g = 0;
  for (const post of p) {
    let a = g;
    let b = Math.abs(post - p[0]);
    while (b) [a, b] = [b, a % b];
    g = a;
  }
  g *= 2;
  const other = 2 * p[0] - x;
  return targets.map((y) => ((g ? (y - x) % g === 0 || (y - other) % g === 0 : y === x || y === other) ? "Y" : "N")).join("");
}

const n = data[0];
console.log(canStop(data.slice(3, 3 + n), data[2], data.slice(3 + n)));
