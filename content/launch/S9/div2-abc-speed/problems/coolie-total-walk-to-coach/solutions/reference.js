const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// n bags, at most k in one trip, coach d metres away. Return the total metres (a BigInt, it can be huge).
function walkedMetres(n, k, d) {
  const trips = Math.floor((n + k - 1) / k);
  return BigInt(2 * trips - 1) * BigInt(d);
}

const [n, k, d] = data;
console.log(String(walkedMetres(n, k, d)));
