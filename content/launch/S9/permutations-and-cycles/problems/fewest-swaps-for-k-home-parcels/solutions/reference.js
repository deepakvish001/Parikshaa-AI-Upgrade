const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the right shelf of the parcel on shelf i, for i = 1..n.
function minSwaps(n, k, p) {
  const done = new Uint8Array(n + 1);
  const rings = new Int32Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (done[start]) continue;
    let length = 0;
    for (let at = start; !done[at]; at = p[at]) {
      done[at] = 1;
      length++;
    }
    rings[length]++;
  }
  let need = k - rings[1];
  let swaps = 0;
  for (let length = 2; length <= n; length++) {
    for (let r = 0; r < rings[length] && need > 0; r++) {
      swaps += need >= length ? length - 1 : need;
      need -= length;
    }
  }
  return swaps;
}

const [n, k] = data;
console.log(minSwaps(n, k, [0, ...data.slice(2)]));
