const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastBill(t, d, x, y) {
  const rows = t.map((_, i) => [d[i], t[i], x[i], y[i]]).sort((p, q) => p[0] - q[0]);
  const top = Math.max(...d);
  let best = new Array(top + 1).fill(Infinity);
  best[0] = 0;
  let total = 0;
  for (const [due, mins, onA, onB] of rows) {
    const after = new Array(top + 1).fill(Infinity);
    for (let a = 0; a <= Math.min(total, top); a++) {
      if (best[a] === Infinity) continue;
      if (a + mins <= due) after[a + mins] = Math.min(after[a + mins], best[a] + onA);
      if (total - a + mins <= due) after[a] = Math.min(after[a], best[a] + onB);
    }
    best = after;
    total += mins;
  }
  const answer = Math.min(...best);
  return answer === Infinity ? -1 : answer;
}

const t = [], d = [], x = [], y = [];
for (let i = 0; i < data[0]; i++) {
  t.push(data[1 + 4 * i]);
  d.push(data[2 + 4 * i]);
  x.push(data[3 + 4 * i]);
  y.push(data[4 + 4 * i]);
}
console.log(leastBill(t, d, x, y));
