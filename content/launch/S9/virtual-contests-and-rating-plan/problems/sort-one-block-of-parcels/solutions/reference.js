const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the weight at place i (0-based). Return the number of different rows.
function countRows(n, a) {
  const head = new Int32Array(n).fill(-1);
  const next = new Int32Array(n);
  const st = new Int32Array(n);
  const tree = new Int32Array(n + 1);
  let top = 0;
  for (let i = 0; i < n; i++) {
    while (top > 0 && a[st[top - 1]] > a[i]) {
      const gone = st[--top];
      next[gone] = head[i];
      head[i] = gone;
    }
    st[top++] = i;
  }
  top = 0;
  let total = 1;
  for (let r = 0; r < n; r++) {
    for (let left = head[r]; left >= 0; left = next[left])
      for (let k = left + 1; k <= n; k += k & -k) tree[k]++;
    while (top > 0 && a[st[top - 1]] <= a[r]) top--;
    for (let k = top === 0 ? 0 : st[top - 1] + 1; k > 0; k -= k & -k) total += tree[k];
    st[top++] = r;
  }
  return total;
}

const n = data[0];
console.log(String(countRows(n, data.slice(1, n + 1))));
