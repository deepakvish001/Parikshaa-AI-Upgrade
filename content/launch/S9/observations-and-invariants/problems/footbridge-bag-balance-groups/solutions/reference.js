const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// platform i has balance b[i] (b[0] is unused), bridge j joins u[j] and v[j]. Return the count.
function stuckGroups(n, b, u, v) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let j = 0; j < u.length; j++) {
    near[u[j]].push(v[j]);
    near[v[j]].push(u[j]);
  }
  const colour = new Int8Array(n + 1);
  let stuck = 0;
  for (let start = 1; start <= n; start++) {
    if (colour[start]) continue;
    colour[start] = 1;
    const todo = [start];
    let two = true;
    let diff = 0;
    while (todo.length) {
      const x = todo.pop();
      diff += colour[x] * b[x];
      for (const y of near[x]) {
        if (!colour[y]) {
          colour[y] = -colour[x];
          todo.push(y);
        } else if (colour[y] === colour[x]) {
          two = false;
        }
      }
    }
    if (two ? diff !== 0 : diff % 2 !== 0) stuck++;
  }
  return stuck;
}

const [n, m] = data;
const b = [0, ...data.slice(2, 2 + n)];
const u = [], v = [];
for (let j = 0; j < m; j++) {
  u.push(data[2 + n + 2 * j]);
  v.push(data[3 + n + 2 * j]);
}
console.log(stuckGroups(n, b, u, v));
