const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the label (0 = empty shelf) and w[i] the weight, for i = 1..n.
function leastEffort(n, p, w) {
  const used = new Uint8Array(n + 1);
  const done = new Uint8Array(n + 1);
  for (let i = 1; i <= n; i++) used[p[i]] = 1;
  let goal = 1;
  while (used[goal]) goal++;
  let total = 0;
  let at = goal;
  done[at] = 1;
  while (p[at] !== 0) {
    total += w[at];
    at = p[at];
    done[at] = 1;
  }
  for (let start = 1; start <= n; start++) {
    if (done[start] || p[start] === start) continue;
    let light = 1e9;
    for (at = start; !done[at]; at = p[at]) {
      done[at] = 1;
      total += w[at];
      light = Math.min(light, w[at]);
    }
    total += light;
  }
  return total;
}

const n = data[0];
console.log(String(leastEffort(n, [0, ...data.slice(1, n + 1)], [0, ...data.slice(n + 1, 2 * n + 1)])));
