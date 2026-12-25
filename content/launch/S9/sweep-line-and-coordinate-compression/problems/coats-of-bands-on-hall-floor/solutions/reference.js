const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lengths(size, ends) {
  const m = ends.length;
  const starts = Int32Array.from(ends, (e) => e[0]).sort();
  const stops = Int32Array.from(ends, (e) => e[1]).sort();
  const length = new Array(m + 1).fill(0);
  let cover = 0;
  let last = 0;
  for (let a = 0, b = 0; b < m; ) {
    const opens = a < m && starts[a] < stops[b];
    const at = opens ? starts[a++] : stops[b++];
    length[cover] += at - last;
    cover += opens ? 1 : -1;
    last = at;
  }
  length[0] += size - last;
  return length;
}
// bands[i] = [t, a, b]. Return the area with at least k coats, as a BigInt.
function coatArea(W, H, k, bands) {
  const v = [];
  const h = [];
  for (const [t, a, b] of bands) (t === 1 ? v : h).push([a, b]);
  const across = lengths(W, v);
  const down = lengths(H, h);
  const atLeast = new Array(down.length + 1).fill(0);
  for (let j = down.length - 1; j >= 0; j--) atLeast[j] = atLeast[j + 1] + down[j];
  let area = 0n;
  for (let i = 0; i < across.length; i++) {
    const need = Math.max(0, k - i);
    if (need < down.length && across[i] > 0) area += BigInt(across[i]) * BigInt(atLeast[need]);
  }
  return area;
}

const [W, H, k, n] = data;
const bands = [];
for (let i = 0; i < n; i++) bands.push(data.slice(4 + 3 * i, 7 + 3 * i));
console.log(String(coatArea(W, H, k, bands)));
