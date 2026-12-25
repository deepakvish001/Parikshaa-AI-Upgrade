const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the height of shelf i+1. Return the shelf of each asked parcel number.
function shelfOf(a, asks) {
  const n = a.length;
  const order = a.map((v, i) => i).sort((x, y) => a[x] - a[y] || x - y);
  const need = new Array(n).fill(0);
  for (let m = 1; m < n; m++) need[m] = need[m - 1] + m * (a[order[m]] - a[order[m - 1]]);
  const jobs = asks.map((t, j) => {
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (need[mid] < t) lo = mid + 1;
      else hi = mid;
    }
    return [lo, (t - need[lo - 1] - 1) % lo, j];
  });
  jobs.sort((x, y) => x[0] - y[0]);
  const tree = new Int32Array(n + 1);
  const answer = new Array(asks.length);
  let top = 1, added = 0;
  while (top * 2 <= n) top *= 2;
  for (const [m, turn, j] of jobs) {
    for (; added < m; added++)
      for (let at = order[added] + 1; at <= n; at += at & -at) tree[at]++;
    let at = 0, left = turn + 1;
    for (let step = top; step > 0; step >>= 1)
      if (at + step <= n && tree[at + step] < left) {
        at += step;
        left -= tree[at];
      }
    answer[j] = at + 1;
  }
  return answer;
}

function main() {
  const n = data[0];
  console.log(shelfOf(data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
}
main();
