const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] belongs to station i + 1; built lists stations with a booth. Return the fewest new booths.
function fewestBooths(n, d, built, edges) {
  const far = 1000000000;
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    for (const y of near[x]) {
      if (y !== parent[x]) {
        parent[y] = x;
        order.push(y);
      }
    }
  }
  const need = [0, ...d];
  const have = new Array(n + 1).fill(far);
  for (const b of built) have[b] = 0;
  let booths = 0;
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    if (have[v] <= need[v]) {
      need[v] = far;
    } else if (need[v] === 0) {
      booths++;
      have[v] = 0;
      need[v] = far;
    }
    const p = parent[v];
    if (p) {
      need[p] = Math.min(need[p], need[v] - 1);
      have[p] = Math.min(have[p], have[v] + 1);
    }
  }
  return booths + (need[1] <= n ? 1 : 0);
}

const n = data[0], e = data[1];
const d = data.slice(2, 2 + n);
const built = data.slice(2 + n, 2 + n + e);
const edges = [];
for (let j = 0, at = 2 + n + e; j < n - 1; j++, at += 2) edges.push([data[at], data[at + 1]]);
console.log(fewestBooths(n, d, built, edges));
