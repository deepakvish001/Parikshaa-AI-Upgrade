const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rangoli i: minutes t[i], judge at d[i], c[i] per bought minute, at most h[i]
function leastCost(t, d, c, h) {
  const order = t.map((_, i) => i).sort((a, b) => d[a] - d[b]);
  const heap = [];
  const push = (item) => {
    let i = heap.length;
    heap.push(item);
    while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = item;
  };
  const drop = () => {
    const last = heap.pop();
    if (!heap.length) return;
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let j = 2 * i + 1;
      if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0]) j++;
      if (heap[j][0] >= last[0]) break;
      heap[i] = heap[j];
      i = j;
    }
    heap[i] = last;
  };
  let now = 0, cost = 0;
  for (const i of order) {
    now += t[i];
    push([c[i], h[i]]);
    while (now > d[i]) {
      if (!heap.length) return -1;
      const cut = Math.min(heap[0][1], now - d[i]);
      now -= cut;
      cost += cut * heap[0][0];
      heap[0][1] -= cut;
      if (heap[0][1] === 0) drop();
    }
  }
  return cost;
}

const t = [], d = [], c = [], h = [];
for (let i = 0; i < data[0]; i++) {
  t.push(data[1 + 4 * i]); d.push(data[2 + 4 * i]); c.push(data[3 + 4 * i]); h.push(data[4 + 4 * i]);
}
console.log(leastCost(t, d, c, h));
