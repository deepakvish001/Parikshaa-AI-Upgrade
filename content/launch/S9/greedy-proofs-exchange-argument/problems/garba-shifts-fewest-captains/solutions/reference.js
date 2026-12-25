const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// volunteer i is on duty on [l[i], r[i]], both ends included
function fewestCaptains(l, r) {
  const n = l.length;
  const byStart = l.map((_, i) => i).sort((a, b) => l[a] - l[b]);
  const order = r.map((_, i) => i).sort((a, b) => r[a] - r[b]);
  let at = 0, far = 0, reach = 0, captains = 0;
  for (const j of order) {
    if (l[j] <= reach) continue;
    while (at < n && l[byStart[at]] <= r[j]) {
      far = Math.max(far, r[byStart[at]]);
      at++;
    }
    reach = far;
    captains++;
  }
  return captains;
}

const l = [], r = [];
for (let i = 0; i < data[0]; i++) { l.push(data[1 + 2 * i]); r.push(data[2 + 2 * i]); }
console.log(fewestCaptains(l, r));
