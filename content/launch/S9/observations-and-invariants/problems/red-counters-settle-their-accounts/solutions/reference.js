const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [number of picks, then the final balances].
function settle(balance) {
  const size = balance.length + 1;
  const total = new Float64Array(size);
  for (let i = 1; i < size; i++) total[i] = total[i - 1] + balance[i - 1];
  const order = Float64Array.from(total).sort();
  const tree = new Int32Array(size + 1);
  let picks = 0;
  for (let seen = 0; seen < size; seen++) {
    let low = 0, high = size;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (order[mid] <= total[seen]) low = mid + 1;
      else high = mid;
    }
    let below = 0;
    for (let i = low; i > 0; i &= i - 1) below += tree[i];
    picks += seen - below;
    for (let i = low; i <= size; i += i & -i) tree[i]++;
  }
  const out = [picks];
  for (let i = 0; i + 1 < size; i++) out.push(order[i + 1] - order[i]);
  return out;
}

console.log(settle(data.slice(1)).join(" "));
