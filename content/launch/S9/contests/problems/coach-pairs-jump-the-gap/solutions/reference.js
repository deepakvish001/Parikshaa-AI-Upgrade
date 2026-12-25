const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of good stretches.
function countStretches(s, t) {
  const n = s.length, m = t.length, z = [], y = [];
  for (let i = 0; i < n; i++) if (s[i] === "0") z.push(i);
  for (let i = 0; i < m; i++) if (t[i] === "0") y.push(i);
  const k = y.length, c = z.length;
  let total = 0;
  if (k === 0) {
    let run = 0;
    for (const ch of s) {
      run = ch === "1" ? run + 1 : 0;
      if (run >= m) total++;
    }
    return total;
  }
  const w = k - 1, want = [], fail = new Array(k).fill(0), good = [];
  for (let i = 0; i < w; i++) want.push((y[i + 1] - y[i]) & 1);
  for (let i = 1, q = 0; i < w; i++) {
    while (q && want[i] !== want[q]) q = fail[q - 1];
    if (want[i] === want[q]) q++;
    fail[i] = q;
  }
  for (let i = 0, q = 0; w && i + 1 < c; i++) {
    const bit = (z[i + 1] - z[i]) & 1;
    while (q && (q === w || want[q] !== bit)) q = fail[q - 1];
    if (want[q] === bit) q++;
    if (q === w) good.push(i - k + 2);
  }
  if (k === 1) for (let j = 0; j < c; j++) good.push(j);
  for (const j of good) {
    const before = j > 0 ? z[j - 1] : -1;
    const after = j + k < c ? z[j + k] : n;
    const low = Math.max(before + 1, z[j + k - 1] - m + 1);
    const high = Math.min(z[j], after - m);
    const first = low + ((low - z[j] + y[0]) & 1);
    if (first <= high) total += (high - first) / 2 - (((high - first) % 2) / 2) + 1;
  }
  return total;
}

console.log(String(countStretches(data[0], data[1])));
