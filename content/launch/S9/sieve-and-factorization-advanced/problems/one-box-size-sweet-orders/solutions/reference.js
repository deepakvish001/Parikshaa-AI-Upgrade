const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the orders. Return [box size, total cost as a BigInt].
function bestBox(n, c, a) {
  let top = 1;
  for (const v of a) top = Math.max(top, v);
  const above = new Int32Array(top + 1);
  for (const v of a) above[v - 1]++;
  for (let x = top - 1; x >= 0; x--) above[x] += above[x + 1];
  let best = null;
  let near = Infinity;
  let pick = 0;
  for (let k = 1; k <= top; k++) {
    let boxes = 0;
    for (let x = 0; x < top; x += k) boxes += above[x];
    const rough = boxes * (c + k);
    if (rough > near * (1 + 1e-9)) continue;
    const cost = BigInt(boxes) * BigInt(c + k);
    if (best === null || cost < best) {
      best = cost;
      near = rough;
      pick = k;
    }
  }
  return [pick, best];
}

const n = data[0];
const c = data[1];
const answer = bestBox(n, c, data.slice(2));
console.log(String(answer[0]) + " " + String(answer[1]));
