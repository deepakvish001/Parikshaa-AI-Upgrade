const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestCheer(w, s, v) {
  const top = Math.max(...s) + Math.max(...w);
  const order = w.map((_, i) => i).sort((a, b) => w[a] + s[a] - w[b] - s[b]);
  const open = new Float64Array(top + 1).fill(-1e12);
  const braced = new Float64Array(top + 1).fill(-1e12);
  open[0] = 0;
  for (const i of order) {
    const span = Math.min(s[i], top - w[i]);
    for (let x = top; x >= 0; x--) {
      let best = Math.max(braced[x], open[x] + v[i]);
      const from = x - w[i];
      if (from >= 0 && from <= span) {
        best = Math.max(best, braced[from] + v[i]);
        open[x] = Math.max(open[x], open[from] + v[i]);
      }
      braced[x] = best;
    }
  }
  return braced.reduce((a, b) => Math.max(a, b), 0);
}

const w = [], s = [], v = [];
for (let i = 0; i < data[0]; i++) {
  w.push(data[1 + 3 * i]);
  s.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
}
console.log(bestCheer(w, s, v));
