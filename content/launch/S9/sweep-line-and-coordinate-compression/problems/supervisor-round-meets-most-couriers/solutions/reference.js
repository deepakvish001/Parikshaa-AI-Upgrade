const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// couriers[i] = [l, r]. Return [couriers met, starting minute].
function bestRound(couriers, d) {
  const from = Int32Array.from(couriers, (c) => Math.max(0, c[0] - d + 1)).sort();
  const to = Int32Array.from(couriers, (c) => c[1]).sort();
  const n = couriers.length;
  let best = 0, start = 0, inside = 0;
  for (let i = 0, j = 0; i < n; ) {
    const enter = from[i] < to[j];
    const minute = enter ? from[i++] : to[j++];
    inside += enter ? 1 : -1;
    if (inside > best) {
      best = inside;
      start = minute;
    }
  }
  return [best, start];
}

const [n, d] = data;
const couriers = [];
for (let i = 0; i < n; i++) couriers.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(bestRound(couriers, d).join(" "));
