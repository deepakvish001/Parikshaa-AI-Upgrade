const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries is a list of [a, b, c, d]. Return twice the first meeting minute, or -1, for each.
function meetings(n, edges, queries) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const par = new Int32Array(n + 1), dep = new Int32Array(n + 1), head = new Int32Array(n + 1).fill(1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    for (const y of near[x]) {
      if (y !== par[x]) {
        par[y] = x;
        dep[y] = dep[x] + 1;
        order.push(y);
      }
    }
  }
  const weight = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1);
  for (let i = n - 1; i > 0; i--) {
    const x = order[i], p = par[x];
    weight[p] += weight[x];
    if (!heavy[p] || weight[x] > weight[heavy[p]]) heavy[p] = x;
  }
  for (let i = 1; i < n; i++) {
    const x = order[i];
    head[x] = heavy[par[x]] === x ? head[par[x]] : x;
  }
  const lowest = (u, v) => {
    while (head[u] !== head[v]) {
      if (dep[head[u]] < dep[head[v]]) [u, v] = [v, u];
      u = par[head[u]];
    }
    return dep[u] < dep[v] ? u : v;
  };
  const apart = (u, v) => dep[u] + dep[v] - 2 * dep[lowest(u, v)];
  const projection = (a, b, c) => [lowest(a, c), lowest(b, c)].reduce((best, x) => (dep[x] > dep[best] ? x : best), lowest(a, b));
  return queries.map(([a, b, c, d]) => {
    const x = projection(a, b, c), y = projection(a, b, d);
    if (apart(c, x) + apart(x, d) !== apart(c, d)) return -1;
    const p = apart(a, x), q = apart(c, x), r = apart(a, y);
    if (p <= r) return p === q ? 2 * p : -1;
    return p - q >= 0 && p - q <= 2 * (p - r) ? p + q : -1;
  });
}

const n = data[0], q = data[1];
const edges = [], queries = [];
let at = 2;
for (let j = 0; j < n - 1; j++, at += 2) edges.push([data[at], data[at + 1]]);
for (let i = 0; i < q; i++, at += 4) queries.push(data.slice(at, at + 4));
console.log(meetings(n, edges, queries).join("\n"));
