const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the tag of shelf i, 1-indexed. Return the fewest swaps.
function fewestSwaps(n, s, p) {
  const seen = new Uint8Array(n + 1);
  const copies = new Int32Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    let length = 0;
    for (let at = start; !seen[at]; at = p[at]) {
      seen[at] = 1;
      length++;
    }
    copies[length]++;
  }
  let total = 0;
  let m = 0;
  for (let length = n; length >= 1; length--)
    for (let c = 0; c < copies[length] && total < s; c++) {
      total += length;
      m++;
    }
  const least = new Int32Array(s + 1).fill(n + 1);
  least[0] = 0;
  for (let length = 1; length <= s; length++) {
    let left = copies[length];
    for (let pack = 1; left > 0; pack *= 2) {
      const take = Math.min(pack, left);
      left -= take;
      const weight = take * length;
      for (let v = s; v >= weight; v--) {
        const other = least[v - weight] + take;
        if (other < least[v]) least[v] = other;
      }
    }
  }
  return least[s] <= m ? m - 1 : m;
}

const n = data[0];
console.log(fewestSwaps(n, data[1], [0, ...data.slice(2, n + 2)]));
