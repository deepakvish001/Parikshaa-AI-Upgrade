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
function search(adj, start) {
  const dist = new Array(adj.length).fill(Infinity);
  dist[start] = 0;
  const heap = [];
  heapPush(heap, 0, start);
  while (heap.length > 0) {
    const [d, x] = heapPop(heap);
    if (d > dist[x]) continue;
    for (const [w, y] of adj[x]) {
      if (d + w < dist[y]) {
        dist[y] = d + w;
        heapPush(heap, d + w, y);
      }
    }
  }
  return dist;
}
// roads[j] is [u, v, w]. Return the smallest time from 1 to n, or -1.
function fastestRun(n, roads) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    adj[u].push([w, v]);
    adj[v].push([w, u]);
  }
  const head = search(adj, 1);
  const tail = search(adj, n);
  let best = head[n];
  for (let x = 1; x <= n; x++) {
    adj[x].sort((p, q) => p[0] - q[0]);
    let inMin = Infinity, outMin = Infinity;
    for (const [w, y] of adj[x]) {
      inMin = Math.min(inMin, head[y]);
      outMin = Math.min(outMin, tail[y]);
      best = Math.min(best, w + Math.min(inMin + tail[y], head[y] + outMin));
    }
  }
  return best < Infinity ? best : -1;
}

const n = data[0], m = data[1];
const roads = [];
for (let j = 0; j < m; j++) roads.push(data.slice(2 + 3 * j, 5 + 3 * j));
console.log(String(fastestRun(n, roads)));
