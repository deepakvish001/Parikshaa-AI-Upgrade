const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// all codes after one more station; undo walks the station backwards
function step(codes, add, mix, undo) {
  const mask = (1 << 30) - 1;
  const size = codes.length;
  const out = new Int32Array(size * 2);
  for (let k = 0; k < size; k++) {
    out[k] = (undo ? codes[k] - add : codes[k] + add) & mask;
    out[size + k] = codes[k] ^ mix;
  }
  return out;
}
function countSettings(n, s, t, a, b) {
  const half = Math.floor(n / 2);
  let front = Int32Array.of(s);
  for (let i = 0; i < half; i++) front = step(front, a[i], b[i], false);
  let back = Int32Array.of(t);
  for (let i = n - 1; i >= half; i--) back = step(back, a[i], b[i], true);
  front.sort();
  back.sort();
  let total = 0;
  let i = 0;
  for (let k = 0; k < back.length; ) {
    const y = back[k];
    let same = 0;
    let found = 0;
    while (k < back.length && back[k] === y) { k++; same++; }
    while (i < front.length && front[i] < y) i++;
    while (i < front.length && front[i] === y) { i++; found++; }
    total += same * found;
  }
  return total;
}

const [n, s, t] = data;
console.log(countSettings(n, s, t, data.slice(3, 3 + n), data.slice(3 + n, 3 + 2 * n)));
