const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tracks is an array of [u, v, w] with yards from 1. Return the smallest loaded kilometres as a BigInt.
function loadedKm(n, k, extra, tracks) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of tracks) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const up = new Int32Array(n + 1);
  const cost = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    for (const [y, w] of near[x]) {
      if (y !== up[x]) {
        up[y] = x;
        cost[y] = w;
        order.push(y);
      }
    }
  }
  const side = [0, ...extra];
  let total = 0n;
  for (let i = n - 1; i > 0; i--) {
    const x = order[i];
    const trips = Math.floor((Math.abs(side[x]) + k - 1) / k);
    total += BigInt(trips * cost[x]);
    side[up[x]] += side[x];
  }
  return total;
}

const n = data[0];
const k = data[1];
const extra = data.slice(2, 2 + n);
const tracks = [];
for (let i = 0; i < n - 1; i++) tracks.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(String(loadedKm(n, k, extra, tracks)));
