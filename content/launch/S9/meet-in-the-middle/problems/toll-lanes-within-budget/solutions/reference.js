const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a with addA on every value, followed by b with addB on every value
function join(a, addA, b, addB) {
  const out = new Float64Array(a.length + b.length);
  for (let k = 0; k < a.length; k++) out[k] = a[k] + addA;
  for (let k = 0; k < b.length; k++) out[a.length + k] = b[k] + addB;
  return out;
}
function countRoutes(h, w, g, B) {
  const steps = h + w - 2;
  const mid = Math.floor(steps / 2);
  const none = new Float64Array(0);
  let front = Array(h).fill(none);
  let back = Array(h).fill(none);
  front[0] = Float64Array.of(g[0][0]);
  for (let d = 1; d <= mid; d++) {
    const grown = Array(h).fill(none);
    for (let i = Math.max(0, d - w + 1); i <= Math.min(h - 1, d); i++) {
      grown[i] = join(front[i], g[i][d - i], i > 0 ? front[i - 1] : none, g[i][d - i]);
    }
    front = grown;
  }
  back[h - 1] = Float64Array.of(0);
  for (let d = steps - 1; d >= mid; d--) {
    const grown = Array(h).fill(none);
    for (let i = Math.max(0, d - w + 1); i <= Math.min(h - 1, d); i++) {
      const down = i + 1 < h;
      const right = d - i + 1 < w;
      grown[i] = join(down ? back[i + 1] : none, down ? g[i + 1][d - i] : 0, right ? back[i] : none, right ? g[i][d - i + 1] : 0);
    }
    back = grown;
  }
  let total = 0;
  for (let i = Math.max(0, mid - w + 1); i <= Math.min(h - 1, mid); i++) {
    front[i].sort();
    back[i].sort();
    let j = back[i].length;
    for (const c of front[i]) {
      while (j > 0 && c + back[i][j - 1] > B) j--;
      total += j;
    }
  }
  return total;
}

const [h, w, B] = data;
const g = [];
for (let i = 0; i < h; i++) g.push(data.slice(3 + i * w, 3 + (i + 1) * w));
console.log(countRoutes(h, w, g, B));
