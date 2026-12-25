const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function heapPush(heap, key) {
  let at = heap.length;
  heap.push(key);
  while (at > 0 && heap[(at - 1) >> 1] > key) {
    heap[at] = heap[(at - 1) >> 1];
    at = (at - 1) >> 1;
  }
  heap[at] = key;
}

function heapPop(heap) {
  const top = heap[0];
  const key = heap.pop();
  if (heap.length === 0) return top;
  let at = 0;
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1;
    if (child + 1 < heap.length && heap[child + 1] < heap[child]) child++;
    if (heap[child] >= key) break;
    heap[at] = heap[child];
    at = child;
  }
  heap[at] = key;
  return top;
}
// a[i] is the code of athlete i from the front. Return the codes of the smallest line.
function smallestOrder(n, a) {
  const last = new Array(20).fill(-1);
  const waiting = new Int32Array(n);
  const later = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) {
    for (let bit = 0; bit < 20; bit++) {
      if (!((a[i] >> bit) & 1)) continue;
      const j = last[bit];
      if (j >= 0) {
        later[j].push(i);
        waiting[i]++;
      }
      last[bit] = i;
    }
  }
  const ready = [];
  for (let i = 0; i < n; i++) if (waiting[i] === 0) heapPush(ready, a[i] * n + i);
  const order = [];
  while (ready.length > 0) {
    const i = heapPop(ready) % n;
    order.push(a[i]);
    for (const k of later[i]) if (--waiting[k] === 0) heapPush(ready, a[k] * n + k);
  }
  return order;
}

const n = data[0];
console.log(smallestOrder(n, data.slice(1)).join(" "));
