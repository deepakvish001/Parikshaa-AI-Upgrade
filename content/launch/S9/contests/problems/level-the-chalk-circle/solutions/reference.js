const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestAdded(n, a) {
  let total = 0;
  for (const x of a) total += x;
  if (total % n) return n - (total % n);
  const goal = total / n;
  let weighted = 0;
  for (let i = 1; i <= n; i++) weighted = (weighted + i * ((a[i - 1] - goal) % n)) % n;
  return weighted === 0 ? 0 : n;
}

console.log(fewestAdded(data[0], data.slice(1)));
