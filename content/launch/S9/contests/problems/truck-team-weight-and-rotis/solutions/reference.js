const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// every group of the pahalwans in [low, high) as [weight, rotis, strength], in increasing order of weight
function groups(low, high, weight, rotis, strength) {
  let out = [[0, 0, 0]];
  for (let i = low; i < high; i++) {
    const merged = new Array(out.length * 2);
    let a = 0, b = 0;
    for (let k = 0; k < merged.length; k++) {
      if (b >= out.length || (a < out.length && out[a][0] <= out[b][0] + weight[i])) {
        merged[k] = out[a++];
      } else {
        const g = out[b++];
        merged[k] = [g[0] + weight[i], g[1] + rotis[i], g[2] + strength[i]];
      }
    }
    out = merged;
  }
  return out;
}

function below(keys, limit) {
  let low = 0, high = keys.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (keys[mid] <= limit) low = mid + 1;
    else high = mid;
  }
  return low;
}

function bestStrength(n, W, R, weight, rotis, strength) {
  const half = Math.floor(n / 2);
  const left = groups(0, half, weight, rotis, strength);
  const right = groups(half, n, weight, rotis, strength);
  const size = right.length;
  const keys = Float64Array.from(right, (g) => g[1]).sort();
  const tree = new Float64Array(size + 1);
  let added = 0, best = 0;
  for (let k = left.length - 1; k >= 0; k--) {
    const [w, r, s] = left[k];
    if (w > W || r > R) continue;
    while (added < size && right[added][0] <= W - w) {
      for (let i = below(keys, right[added][1] - 1) + 1; i <= size; i += i & -i) if (tree[i] < right[added][2]) tree[i] = right[added][2];
      added++;
    }
    let extra = 0;
    for (let i = below(keys, R - r); i > 0; i &= i - 1) if (tree[i] > extra) extra = tree[i];
    if (s + extra > best) best = s + extra;
  }
  return best;
}

const [n, W, R] = data;
const weight = [], rotis = [], strength = [];
for (let i = 0; i < n; i++) {
  weight.push(data[3 + 3 * i]);
  rotis.push(data[4 + 3 * i]);
  strength.push(data[5 + 3 * i]);
}
console.log(String(bestStrength(n, W, R, weight, rotis, strength)));
