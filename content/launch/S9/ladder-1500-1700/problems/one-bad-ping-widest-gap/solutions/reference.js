const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

function widestGap(n, t) {
  const after = new Array(n + 1).fill(0);
  for (let i = n - 1; i > 0; i--) after[i] = common(after[i + 1], Math.abs(t[i] - t[0]));
  let first = 0;
  for (let i = 2; i < n; i++) first = common(first, Math.abs(t[i] - t[1]));
  if (first === 0) return 0;
  let best = first, before = 0;
  for (let i = 1; i < n; i++) {
    const g = common(before, after[i + 1]);
    if (g === 0) return 0;
    best = Math.max(best, g);
    before = common(before, Math.abs(t[i] - t[0]));
  }
  return best;
}

const n = data[0];
console.log(widestGap(n, data.slice(1)));
