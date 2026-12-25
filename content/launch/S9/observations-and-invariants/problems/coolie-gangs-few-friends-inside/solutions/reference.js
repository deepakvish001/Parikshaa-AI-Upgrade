const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds pairs [u, v] with coolies counted from 1. Return the n gangs, each from 1 to k.
function makeGangs(n, k, edges) {
  const friends = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    friends[u - 1].push(v - 1);
    friends[v - 1].push(u - 1);
  }
  const gang = new Array(n).fill(0);
  const same = friends.map((f) => f.length);
  const todo = [];
  for (let i = 0; i < n; i++) todo.push(i);
  while (todo.length) {
    const v = todo.pop();
    const d = friends[v].length;
    if (same[v] <= Math.floor(d / k)) continue;
    const tally = new Array(Math.min(k, d + 1)).fill(0);
    for (const u of friends[v]) if (gang[u] < tally.length) tally[gang[u]]++;
    const old = gang[v];
    let now = 0;
    for (let g = 1; g < tally.length; g++) if (tally[g] < tally[now]) now = g;
    gang[v] = now;
    same[v] = tally[now];
    for (const u of friends[v]) {
      if (gang[u] === old) same[u]--;
      else if (gang[u] === now) {
        same[u]++;
        if (same[u] > Math.floor(friends[u].length / k)) todo.push(u);
      }
    }
  }
  return gang.map((g) => g + 1);
}

const [n, m, k] = data;
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(makeGangs(n, k, edges).join(" "));
