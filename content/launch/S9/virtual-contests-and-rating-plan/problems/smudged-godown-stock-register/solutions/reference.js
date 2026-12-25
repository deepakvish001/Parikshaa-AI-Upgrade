const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// seen[i] is the entry after scan i+1, or -1. Return the largest sum, or -1.
function totalStock(n, seen) {
  const top = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    let ceiling = top[i - 1] + 1;
    if (seen[i - 1] !== -1) ceiling = Math.min(ceiling, seen[i - 1]);
    top[i] = ceiling;
  }
  for (let i = n - 1; i > 0; i--) top[i] = Math.min(top[i], top[i + 1] + 1);
  let total = 0;
  for (let i = 1; i <= n; i++) {
    if (Math.abs(top[i] - top[i - 1]) !== 1) return -1;
    if (seen[i - 1] !== -1 && seen[i - 1] !== top[i]) return -1;
    total += top[i];
  }
  return total;
}

function main() {
  console.log(String(totalStock(data[0], data.slice(1))));
}
main();
