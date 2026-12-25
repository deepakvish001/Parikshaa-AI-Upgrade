const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function below(sorted, x, orEqual) {
  let low = 0, high = sorted.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (sorted[mid] < x || (orEqual && sorted[mid] === x)) low = mid + 1;
    else high = mid;
  }
  return low;
}

function kthAverage(n, L, k, score) {
  const prefix = new Float64Array(n + 1);
  const fen = new Int32Array(n + 2);
  let low = 0, high = 1001;
  while (high - low > 1e-7) {
    const mid = (low + high) / 2;
    let total = 0;
    for (let i = 0; i < n; i++) {
      total += score[i];
      prefix[i + 1] = total - mid * (i + 1);
    }
    const sorted = prefix.slice().sort();
    fen.fill(0);
    let many = 0;
    for (let j = L; j <= n; j++) {
      for (let p = below(sorted, prefix[j - L], false) + 1; p <= n + 1; p += p & -p) fen[p]++;
      for (let p = below(sorted, prefix[j], true); p > 0; p &= p - 1) many += fen[p];
    }
    if (many >= k) low = mid;
    else high = mid;
  }
  return low;
}

const [n, L, k] = data;
console.log(kthAverage(n, L, k, data.slice(3, 3 + n)).toFixed(6));
