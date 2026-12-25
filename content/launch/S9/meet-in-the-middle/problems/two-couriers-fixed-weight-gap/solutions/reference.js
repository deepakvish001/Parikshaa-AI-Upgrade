const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// merges two lists sorted by (difference, total); a list is [differences, totals]
function join(a, b) {
  const m = a[0].length, k = b[0].length;
  const gaps = new Float64Array(m + k), totals = new Float64Array(m + k);
  let i = 0, j = 0;
  for (let p = 0; p < m + k; p++) {
    const first = j >= k || (i < m && (a[0][i] < b[0][j] || (a[0][i] === b[0][j] && a[1][i] <= b[1][j])));
    gaps[p] = first ? a[0][i] : b[0][j];
    totals[p] = first ? a[1][i++] : b[1][j++];
  }
  return [gaps, totals];
}

function shares(items) {
  let list = [Float64Array.of(0), Float64Array.of(0)];
  for (const x of items) {
    const more = list[1].map((t) => t + x);
    list = join(join([list[0].map((g) => g - x), more], list), [list[0].map((g) => g + x), more]);
  }
  return list;
}
function heaviestShare(n, w, d) {
  const half = Math.floor(n / 2);
  const left = shares(w.slice(0, half));
  const right = shares(w.slice(half));
  let best = -1;
  let j = right[0].length - 1;
  for (let i = 0; i < left[0].length; i++) {
    const need = d - left[0][i];
    while (j >= 0 && right[0][j] > need) j--;
    if (j >= 0 && right[0][j] === need) best = Math.max(best, left[1][i] + right[1][j]);
  }
  return best;
}

const n = data[0];
console.log(heaviestShare(n, data.slice(2, 2 + n), data[1]));
