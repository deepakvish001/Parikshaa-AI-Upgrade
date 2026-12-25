const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] is the door (1..n) of the parcel on shelf i+1. Return [total, s].
function bestTurn(n, d) {
  const cnt = new Int32Array(n);
  const pre = new Int32Array(2 * n + 1);
  for (let i = 0; i < n; i++) cnt[(((d[i] - 1 - i) % n) + n) % n]++;
  for (let k = 0; k < 2 * n; k++) pre[k + 1] = pre[k] + cnt[k % n];
  const half = Math.floor(n / 2);
  const far = Math.floor((n + 1) / 2) + 1;
  let total = 0;
  for (let x = 0; x < n; x++) total += cnt[x] * Math.min(x, n - x);
  let best = total;
  let turn = 0;
  for (let s = 1; s < n; s++) {
    const p = s - 1;
    const cheaper = pre[p + half + 1] - pre[p + 1];
    let dearer = cnt[p];
    if (far < n) dearer += pre[p + n] - pre[p + far];
    total += dearer - cheaper;
    if (total < best) {
      best = total;
      turn = s;
    }
  }
  return [best, turn];
}

const n = data[0];
console.log(bestTurn(n, data.slice(1, n + 1)).join(" "));
