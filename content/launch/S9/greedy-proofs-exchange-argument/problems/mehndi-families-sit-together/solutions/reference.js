const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// guest i: family f[i], minutes t[i], points per minute w[i]. Return the smallest total.
function leastGrumble(f, t, w) {
  const family = new Map();
  f.forEach((g, i) => {
    if (!family.has(g)) family.set(g, []);
    family.get(g).push(i);
  });
  const blocks = [];
  for (const members of family.values()) {
    members.sort((a, b) => t[a] * w[b] - t[b] * w[a]);
    let minutes = 0, points = 0;
    for (const i of members) { minutes += t[i]; points += w[i]; }
    blocks.push({ minutes, points, members });
  }
  blocks.sort((a, b) => a.minutes * b.points - b.minutes * a.points);
  let now = 0, total = 0;
  for (const block of blocks) {
    for (const i of block.members) {
      now += t[i];
      total += w[i] * now;
    }
  }
  return total;
}

const f = [], t = [], w = [];
for (let i = 0; i < data[0]; i++) { f.push(data[1 + 3 * i]); t.push(data[2 + 3 * i]); w.push(data[3 + 3 * i]); }
console.log(leastGrumble(f, t, w));
