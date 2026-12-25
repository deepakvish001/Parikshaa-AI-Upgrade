const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Count pairs from different coaches whose berth numbers differ by exactly d.
function friendPairs(n, d, coach, berth) {
  const everyone = new Map();
  const same = new Map();
  let total = 0;
  for (let i = 0; i < n; i++) {
    const v = berth[i];
    for (const u of new Set([v - d, v + d])) {
      total += (everyone.get(u) || 0) - (same.get(coach[i] + " " + u) || 0);
    }
    everyone.set(v, (everyone.get(v) || 0) + 1);
    const key = coach[i] + " " + v;
    same.set(key, (same.get(key) || 0) + 1);
  }
  return total;
}

const n = data[0];
const d = data[1];
const coach = [];
const berth = [];
for (let i = 0; i < n; i++) {
  coach.push(data[2 + 2 * i]);
  berth.push(data[3 + 2 * i]);
}
console.log(String(friendPairs(n, d, coach, berth)));
