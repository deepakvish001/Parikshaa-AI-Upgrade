const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastFloor(parent, s) {
  const n = s.length - 1;
  const kids = Array.from({ length: n + 1 }, () => []);
  const peak = new Array(n + 1).fill(0);
  for (let v = n; v >= 1; v--) {
    kids[v].sort((a, b) => peak[b] - s[b] - (peak[a] - s[a]));
    let held = 0, high = 0;
    for (const c of kids[v]) {
      high = Math.max(high, held + peak[c]);
      held += s[c];
    }
    peak[v] = Math.max(high, held + s[v]);
    if (v > 1) kids[parent[v]].push(v);
  }
  return peak[1];
}

const n = data[0];
console.log(leastFloor([0, 0, ...data.slice(n + 1)], [0, ...data.slice(1, n + 1)]));
