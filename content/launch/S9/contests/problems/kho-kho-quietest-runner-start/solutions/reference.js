const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each watch is [l, r, s, e]. Return [fewest tags, smallest delay].
function quietStart(watches, D) {
  const n = watches.length;
  const starts = Int32Array.from(watches, (w) => w[2] - w[1]).sort();
  const frees = Int32Array.from(watches, (w) => w[3] - w[0] + 1).sort();
  let i = 0, done = 0, best = n + 1, delay = 0;
  for (let j = -1; j < n; j++) {
    const d = j < 0 ? 0 : frees[j];
    if (d < 0 || d > D) continue;
    while (i < n && starts[i] <= d) i++;
    while (done < n && frees[done] <= d) done++;
    const tags = i - done;
    if (tags < best) {
      best = tags;
      delay = d;
    }
  }
  return [best, delay];
}

const watches = [];
for (let k = 0; k < data[0]; k++) watches.push(data.slice(2 + 4 * k, 6 + 4 * k));
console.log(quietStart(watches, data[1]).join(" "));
