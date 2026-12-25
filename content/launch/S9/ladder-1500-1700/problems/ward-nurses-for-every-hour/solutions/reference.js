const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class MaxHeap {
  constructor() {
    this.a = [];
  }
  push(x) {
    const a = this.a;
    let i = a.length;
    a.push(x);
    while (i > 0 && a[(i - 1) >> 1] < x) {
      a[i] = a[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    a[i] = x;
  }
  pop() {
    const a = this.a;
    const top = a[0];
    const x = a.pop();
    if (a.length === 0) return top;
    let i = 0;
    while (2 * i + 1 < a.length) {
      let c = 2 * i + 1;
      if (c + 1 < a.length && a[c + 1] > a[c]) c++;
      if (a[c] <= x) break;
      a[i] = a[c];
      i = c;
    }
    a[i] = x;
    return top;
  }
}

function fewestNurses(need, blocks) {
  const m = need.length;
  const starts = Array.from({ length: m + 2 }, () => []);
  for (const [l, r] of blocks) starts[l].push(r);
  const leaving = new Array(m + 2).fill(0);
  const waiting = new MaxHeap();
  let on = 0;
  let called = 0;
  for (let h = 1; h <= m; h++) {
    for (const r of starts[h]) waiting.push(r);
    on -= leaving[h];
    while (on < need[h - 1]) {
      if (waiting.a.length === 0 || waiting.a[0] < h) return -1;
      const end = waiting.pop();
      leaving[end + 1]++;
      on++;
      called++;
    }
  }
  return called;
}

const m = data[0];
const n = data[1];
const blocks = [];
for (let i = 0; i < n; i++) blocks.push([data[2 + m + 2 * i], data[3 + m + 2 * i]]);
console.log(fewestNurses(data.slice(2, 2 + m), blocks));
