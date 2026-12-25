const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// shifts[i] = [l, r]. Return the longest time with at least k packers.
function longestStretch(shifts, k) {
  const enter = Int32Array.from(shifts, (s) => s[0]).sort();
  const leave = Int32Array.from(shifts, (s) => s[1]).sort();
  const n = shifts.length;
  let best = 0, inside = 0, start = -1, i = 0, j = 0;
  while (j < n) {
    const minute = i < n && enter[i] < leave[j] ? enter[i] : leave[j];
    while (i < n && enter[i] === minute) inside++, i++;
    while (j < n && leave[j] === minute) inside--, j++;
    if (inside >= k && start < 0) start = minute;
    else if (inside < k && start >= 0) {
      best = Math.max(best, minute - start);
      start = -1;
    }
  }
  return best;
}

const [n, k] = data;
const shifts = [];
for (let i = 0; i < n; i++) shifts.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(longestStretch(shifts, k));
