const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] and f[i] are given for i = 1..n. Return the n totals.
function totalFees(n, k, p, f) {
  const answer = new Array(n).fill(0);
  const done = new Uint8Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (done[start]) continue;
    const ring = [];
    for (let at = start; !done[at]; at = p[at]) {
      done[at] = 1;
      ring.push(at);
    }
    const size = ring.length;
    const pre = [0];
    for (let i = 0; i < 2 * size; i++) pre.push(pre[i] + f[ring[i % size]]);
    const rounds = Math.floor(k / size);
    const rest = k % size;
    for (let i = 0; i < size; i++) {
      answer[ring[i] - 1] = rounds * pre[size] + pre[i + 1 + rest] - pre[i + 1];
    }
  }
  return answer;
}

const [n, k] = data;
console.log(totalFees(n, k, [0, ...data.slice(2, n + 2)], [0, ...data.slice(n + 2, 2 * n + 2)]).join(" "));
