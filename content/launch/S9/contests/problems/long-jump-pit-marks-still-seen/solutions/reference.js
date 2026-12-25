const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x[i] is the first cell of the mark of jump i. Return the visible cells of every jump.
function visibleCells(n, w, x) {
  const order = x.map((_, i) => i).sort((a, b) => x[a] - x[b] || a - b);
  const before = new Int32Array(n).fill(-1);
  const after = new Int32Array(n).fill(-1);
  for (let k = 1; k < n; k++) {
    before[order[k]] = order[k - 1];
    after[order[k - 1]] = order[k];
  }
  const answer = new Array(n);
  for (let i = 0; i < n; i++) {
    let low = x[i];
    let high = x[i] + w;
    const p = before[i];
    const s = after[i];
    if (p >= 0) low = Math.max(low, x[p] + w);
    if (s >= 0) high = Math.min(high, x[s]);
    answer[i] = Math.max(0, high - low);
    if (p >= 0) after[p] = s;
    if (s >= 0) before[s] = p;
  }
  return answer;
}

console.log(visibleCells(data[0], data[1], data.slice(2)).join(" "));
