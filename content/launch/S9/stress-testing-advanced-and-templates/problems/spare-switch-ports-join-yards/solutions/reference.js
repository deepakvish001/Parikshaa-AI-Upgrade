const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function findRoot(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// q[i] is the spare ports of junction i + 1, tracks is a list of [u, v]. Return the fewest groups.
function fewestGroups(n, q, tracks) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  for (const [u, v] of tracks) {
    const a = findRoot(parent, u), b = findRoot(parent, v);
    if (a !== b) parent[a] = b;
  }
  const ports = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) ports[findRoot(parent, i)] += q[i - 1];
  let groups = 0, useful = 0, total = 0;
  for (let i = 1; i <= n; i++) {
    if (findRoot(parent, i) !== i) continue;
    groups++;
    if (ports[i] > 0) {
      useful++;
      total += ports[i];
    }
  }
  return groups - Math.max(0, Math.min(useful - 1, Math.floor(total / 2)));
}

const n = data[0], m = data[1];
const q = data.slice(2, 2 + n);
const tracks = [];
for (let j = 0; j < m; j++) tracks.push([data[2 + n + 2 * j], data[3 + n + 2 * j]]);
console.log(fewestGroups(n, q, tracks));
