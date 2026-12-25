const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, v) {
  let i = h.length;
  h.push(v);
  while (i > 0 && h[(i - 1) >> 1] > v) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = v;
}

function pop(h) {
  const v = h.pop();
  if (h.length === 0) return;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1] < h[c]) c++;
    if (h[c] >= v) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = v;
}
// visits[i] = [l, r] of token i + 1. Return the minutes for every token.
function phoneMinutes(visits) {
  const n = visits.length;
  const moments = Int32Array.from(visits.flat()).sort();
  const order = visits.map((v, i) => i).sort((a, b) => visits[a][0] - visits[b][0]);
  const held = new Array(n).fill(0);
  const heap = [];
  let taken = 0;
  for (let k = 0; k + 1 < 2 * n; k++) {
    const now = moments[k];
    if (moments[k + 1] === now) continue;
    while (taken < n && visits[order[taken]][0] <= now) push(heap, order[taken++]);
    while (heap.length > 0 && visits[heap[0]][1] <= now) pop(heap);
    if (heap.length > 0) held[heap[0]] += moments[k + 1] - now;
  }
  return held;
}

const visits = [];
for (let i = 1; i < data.length; i += 2) visits.push([data[i], data[i + 1]]);
console.log(phoneMinutes(visits).join(" "));
