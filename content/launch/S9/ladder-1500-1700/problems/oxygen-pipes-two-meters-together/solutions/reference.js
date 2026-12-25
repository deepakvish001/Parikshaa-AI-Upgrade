const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function stuckGroups(a, b, pipes) {
  const n = a.length;
  const near = Array.from({ length: n }, () => []);
  for (const [u, v] of pipes) {
    near[u - 1].push(v - 1);
    near[v - 1].push(u - 1);
  }
  const colour = new Int8Array(n);
  let stuck = 0;
  for (let start = 0; start < n; start++) {
    if (colour[start]) continue;
    colour[start] = 1;
    const stack = [start];
    let same = 0;
    let total = 0;
    let odd = false;
    while (stack.length) {
      const u = stack.pop();
      same += colour[u] * (b[u] - a[u]);
      total += b[u] - a[u];
      for (const v of near[u]) {
        if (colour[v] === 0) {
          colour[v] = -colour[u];
          stack.push(v);
        } else if (colour[v] === colour[u]) {
          odd = true;
        }
      }
    }
    if (odd ? total % 2 !== 0 : same !== 0) stuck++;
  }
  return stuck;
}

const n = data[0];
const m = data[1];
const pipes = [];
for (let i = 0; i < m; i++) pipes.push([data[2 + 2 * n + 2 * i], data[3 + 2 * n + 2 * i]]);
console.log(stuckGroups(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), pipes));
