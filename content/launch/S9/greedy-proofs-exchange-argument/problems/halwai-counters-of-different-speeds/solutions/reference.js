const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastWaiting(v, t) {
  const m = v.length;
  const speed = Float64Array.from(v).sort();
  const price = Float64Array.from(speed);
  const orders = Float64Array.from(t).sort();
  let total = 0;
  for (let k = orders.length - 1; k >= 0; k--) {
    total += price[0] * orders[k];
    const p = price[0] + speed[0], s = speed[0];
    let at = 0;
    while (2 * at + 1 < m) {
      let child = 2 * at + 1;
      if (child + 1 < m && price[child + 1] < price[child]) child++;
      if (price[child] >= p) break;
      price[at] = price[child];
      speed[at] = speed[child];
      at = child;
    }
    price[at] = p;
    speed[at] = s;
  }
  return total;
}

const m = data[0];
console.log(leastWaiting(data.slice(2, 2 + m), data.slice(2 + m)));
