const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestCounters(c, s, e, g) {
  const n = s.length;
  const starts = s.map((_, i) => i).sort((a, b) => s[a] - s[b]);
  const ends = s.map((_, i) => i).sort((a, b) => e[a] - e[b]);
  const taken = new Uint8Array(n);
  const recent = Array.from({ length: n + 1 }, () => []);
  let freed = 0, washed = 0, common = 0, counters = 0;
  for (const i of starts) {
    while (freed < n && e[ends[freed]] <= s[i]) {
      recent[g[ends[freed]]].push(freed);
      freed++;
    }
    while (washed < n && e[ends[washed]] + c <= s[i]) {
      if (!taken[washed]) common++;
      washed++;
    }
    const own = recent[g[i]];
    if (own.length && own[own.length - 1] >= washed) taken[own.pop()] = 1;
    else if (common) common--;
    else counters++;
  }
  return counters;
}

const n = data[0];
const s = [], e = [], g = [];
for (let i = 0; i < n; i++) {
  s.push(data[2 + 3 * i]);
  e.push(data[3 + 3 * i]);
  g.push(data[4 + 3 * i]);
}
console.log(fewestCounters(data[1], s, e, g));
