const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function findRoot(parent, u) {
  while (parent[u] !== u) u = parent[u] = parent[parent[u]];
  return u;
}
// Athlete i has w[i] points and accepts prize a[i] or b[i] (1..m). Return the best total.
function bestPoints(n, m, w, a, b) {
  const order = Array.from({ length: n }, (_, i) => i).sort((p, q) => w[q] - w[p]);
  const parent = Int32Array.from({ length: m + 1 }, (_, u) => u);
  const full = new Uint8Array(m + 1);
  let total = 0;
  for (const i of order) {
    const u = findRoot(parent, a[i]);
    const v = findRoot(parent, b[i]);
    if (u === v && !full[u]) {
      full[u] = 1;
      total += w[i];
    } else if (u !== v && !(full[u] && full[v])) {
      parent[u] = v;
      full[v] = full[u] | full[v];
      total += w[i];
    }
  }
  return total;
}

const n = data[0], m = data[1];
const w = [], a = [], b = [];
for (let i = 0; i < n; i++) {
  w.push(data[2 + 3 * i]);
  a.push(data[3 + 3 * i]);
  b.push(data[4 + 3 * i]);
}
console.log(String(bestPoints(n, m, w, a, b)));
