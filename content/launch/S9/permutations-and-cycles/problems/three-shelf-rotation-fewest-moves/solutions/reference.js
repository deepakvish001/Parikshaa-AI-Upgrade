const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the home of the parcel on shelf i, 1-indexed. Return the turns or -1.
function fewestTurns(n, p) {
  const seen = new Uint8Array(n + 1);
  let odd = 0;
  let even = 0;
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    let length = 0;
    for (let at = start; !seen[at]; at = p[at]) {
      seen[at] = 1;
      length++;
    }
    if (length % 2) odd++;
    else even++;
  }
  if (even % 2) return -1;
  return (n - odd) / 2;
}

const n = data[0];
console.log(fewestTurns(n, [0, ...data.slice(1, n + 1)]));
