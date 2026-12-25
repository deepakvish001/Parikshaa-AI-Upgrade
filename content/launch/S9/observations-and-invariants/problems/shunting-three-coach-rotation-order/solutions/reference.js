const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// coach[i] is the number on the i-th coach from the front. Return the smallest order.
function smallestOrder(coach) {
  const n = coach.length;
  if (n < 3) return coach.slice();
  const order = coach.slice().sort((a, b) => a - b);
  const place = new Map(order.map((v, i) => [v, i]));
  if (place.size < n) return order;
  const seen = new Array(n).fill(false);
  let cycles = 0;
  for (let start = 0; start < n; start++) {
    if (seen[start]) continue;
    cycles++;
    for (let at = start; !seen[at]; ) {
      seen[at] = true;
      at = place.get(coach[at]);
    }
  }
  if ((n - cycles) % 2 === 1) [order[n - 2], order[n - 1]] = [order[n - 1], order[n - 2]];
  return order;
}

console.log(smallestOrder(data.slice(1)).join(" "));
