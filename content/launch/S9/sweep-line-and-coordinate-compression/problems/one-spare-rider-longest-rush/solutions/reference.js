const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const BIG = 1e15;

function windowsFromStarts(bad, d) {
  let best = 0;
  let j = 0;
  for (let i = 1; i < bad.length; i++) {
    const [start, , wall] = bad[i];
    if (wall) continue;
    const end = start + d;
    j = Math.max(j, i);
    while (!bad[j][2] && bad[j][1] <= end) j++;
    const stop = bad[j][2] ? bad[j][0] : Math.max(bad[j][0], end);
    best = Math.max(best, stop - bad[i - 1][1]);
  }
  return best;
}
// shifts[i] = [l, r]. Return the longest service time with one spare of d minutes.
function longestRun(shifts, k, d) {
  const starts = Int32Array.from(shifts, (s) => s[0]).sort();
  const ends = Int32Array.from(shifts, (s) => s[1]).sort();
  const n = shifts.length;
  const bad = [];
  let cover = 0;
  let a = 0;
  let b = 0;
  let last = -BIG;
  while (b < n) {
    const t = a < n ? Math.min(starts[a], ends[b]) : ends[b];
    if (cover < k) bad.push([last, t, cover < k - 1]);
    while (a < n && starts[a] === t) {
      cover++;
      a++;
    }
    while (b < n && ends[b] === t) {
      cover--;
      b++;
    }
    last = t;
  }
  bad.push([last, BIG, cover < k - 1]);
  let best = 0;
  for (let i = 1; i < bad.length; i++) best = Math.max(best, bad[i][0] - bad[i - 1][1]);
  const mirror = bad.map(([s, e, wall]) => [-e, -s, wall]).reverse();
  best = Math.max(best, windowsFromStarts(bad, d), windowsFromStarts(mirror, d));
  return best;
}

const [n, k, d] = data;
const shifts = [];
for (let i = 0; i < n; i++) shifts.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(String(longestRun(shifts, k, d)));
