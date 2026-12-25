const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// every set of the items as one number: weight * 64 + how many items, in sorted order
function sortedKeys(items) {
  let keys = new Float64Array(1);
  for (const x of items) {
    const add = x * 64 + 1;
    const size = keys.length;
    const merged = new Float64Array(size * 2);
    let a = 0, b = 0;
    for (let k = 0; k < merged.length; k++) {
      if (b >= size || (a < size && keys[a] <= keys[b] + add)) merged[k] = keys[a++];
      else merged[k] = keys[b++] + add;
    }
    keys = merged;
  }
  return keys;
}
function fewestParcels(n, w, t) {
  const half = Math.floor(n / 2);
  const left = sortedKeys(w.slice(0, half));
  const right = sortedKeys(w.slice(half));
  let best = -1;
  let i = left.length;
  for (const key of right) {
    const need = (t - Math.floor(key / 64)) * 64;
    while (i > 0 && left[i - 1] >= need) i--;
    if (i < left.length && left[i] - need < 64) {
      const used = left[i] - need + (key % 64);
      if (best < 0 || used < best) best = used;
    }
  }
  return best;
}

const n = data[0];
console.log(fewestParcels(n, data.slice(2, 2 + n), data[1]));
