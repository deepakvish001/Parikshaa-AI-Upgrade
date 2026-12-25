const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function joinShifted(a, b, add) {
  const out = new Float64Array(a.length + b.length);
  let i = 0, j = 0;
  for (let p = 0; p < out.length; p++) {
    if (j >= b.length || (i < a.length && a[i] <= b[j] + add)) out[p] = a[i++];
    else out[p] = b[j++] + add;
  }
  return out;
}

// sorted sums of one half: index 0 has an even count of parcels, index 1 an odd count
function paritySums(items) {
  let sums = [Float64Array.of(0), new Float64Array(0)];
  for (const x of items) sums = [joinShifted(sums[0], sums[1], x), joinShifted(sums[1], sums[0], x)];
  return sums;
}
function kthLoad(n, k, w) {
  const half = Math.floor(n / 2);
  const left = paritySums(w.slice(0, half));
  const right = paritySums(w.slice(half));
  let lo = 0;
  let hi = w.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let count = 0;
    for (let parity = 0; parity < 2; parity++) {
      const other = right[parity];
      let j = other.length;
      for (const s of left[parity]) {
        while (j > 0 && s + other[j - 1] > mid) j--;
        count += j;
      }
    }
    if (count >= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const [n, k] = data;
console.log(kthLoad(n, k, data.slice(2, 2 + n)));
