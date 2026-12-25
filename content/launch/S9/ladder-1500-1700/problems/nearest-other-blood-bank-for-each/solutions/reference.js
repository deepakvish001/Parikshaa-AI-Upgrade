const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function heapPush(heap, d, x) {
  let i = heap.length;
  heap.push([d, x]);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p][0] <= d) break;
    heap[i] = heap[p];
    i = p;
  }
  heap[i] = [d, x];
}

function heapPop(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
    if (heap[c][0] >= last[0]) break;
    heap[i] = heap[c];
    i = c;
  }
  heap[i] = last;
  return top;
}
// roads[j] is [u, v, w]; bank holds k crossings. Return the k nearest-partner times.
function nearestPartner(n, roads, bank) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    adj[u].push([v, w]);
    adj[v].push([u, w]);
  }
  const dist = new Array(n + 1).fill(Infinity);
  const owner = new Array(n + 1).fill(-1);
  const heap = [];
  bank.forEach((b, i) => {
    dist[b] = 0;
    owner[b] = i;
    heapPush(heap, 0, b);
  });
  while (heap.length > 0) {
    const [d, x] = heapPop(heap);
    if (d > dist[x]) continue;
    for (const [y, w] of adj[x]) {
      if (d + w < dist[y]) {
        dist[y] = d + w;
        owner[y] = owner[x];
        heapPush(heap, d + w, y);
      }
    }
  }
  const best = new Array(bank.length).fill(-1);
  for (const [u, v, w] of roads) {
    const a = owner[u], b = owner[v];
    if (a !== b) {
      const total = dist[u] + w + dist[v];
      if (best[a] < 0 || total < best[a]) best[a] = total;
      if (best[b] < 0 || total < best[b]) best[b] = total;
    }
  }
  return best;
}

const n = data[0], m = data[1];
const roads = [];
for (let j = 0; j < m; j++) roads.push(data.slice(3 + 3 * j, 6 + 3 * j));
console.log(nearestPartner(n, roads, data.slice(3 + 3 * m)).join(" "));
