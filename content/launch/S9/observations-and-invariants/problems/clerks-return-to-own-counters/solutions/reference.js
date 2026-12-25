const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i - 1] is the clerk at counter i. Return [swaps, rotations].
function restoreCounters(p) {
  const n = p.length;
  const seen = new Array(n).fill(false);
  let odd = 0, even = 0;
  for (let start = 0; start < n; start++) {
    if (seen[start]) continue;
    let length = 0;
    for (let at = start; !seen[at]; at = p[at] - 1) {
      seen[at] = true;
      length++;
    }
    if (length % 2) odd++;
    else even++;
  }
  const swaps = even % 2;
  return [swaps, (n - odd - 2 * swaps) / 2];
}

console.log(restoreCounters(data.slice(1)).join(" "));
