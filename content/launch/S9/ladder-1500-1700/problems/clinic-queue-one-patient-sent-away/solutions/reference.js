const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Patient i arrives at a[i] and needs d[i] minutes. Return [minute, patient from 1].
function earliestClose(n, a, d) {
  const value = new Array(n);
  const after = new Array(n + 1).fill(0);
  let rest = 0;
  for (let i = n - 1; i >= 0; i--) {
    rest += d[i];
    value[i] = a[i] + rest;
    after[i] = Math.max(after[i + 1], value[i]);
  }
  let best = Infinity, before = -Infinity, who = 0;
  for (let j = 0; j < n; j++) {
    const close = Math.max(before - d[j], after[j + 1]);
    if (close < best) {
      best = close;
      who = j + 1;
    }
    before = Math.max(before, value[j]);
  }
  return [best, who];
}

const n = data[0];
const a = [], d = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 * i + 1]);
  d.push(data[2 * i + 2]);
}
console.log(earliestClose(n, a, d).join(" "));
