const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// sheets[i] = [x, y]. Return the area under at least k sheets, as a BigInt.
function sheetArea(sheets, k) {
  sheets.sort((a, b) => b[0] - a[0]);
  const heap = [];
  let area = 0n;
  for (let i = 0; i < sheets.length; i++) {
    const v = sheets[i][1];
    if (heap.length < k) {
      let at = heap.length;
      heap.push(v);
      while (at > 0 && heap[(at - 1) >> 1] > v) {
        heap[at] = heap[(at - 1) >> 1];
        at = (at - 1) >> 1;
      }
      heap[at] = v;
    } else if (v > heap[0]) {
      let at = 0;
      while (2 * at + 1 < heap.length) {
        let child = 2 * at + 1;
        if (child + 1 < heap.length && heap[child + 1] < heap[child]) child++;
        if (heap[child] >= v) break;
        heap[at] = heap[child];
        at = child;
      }
      heap[at] = v;
    }
    const left = i + 1 < sheets.length ? sheets[i + 1][0] : 0;
    if (heap.length === k) area += BigInt(sheets[i][0] - left) * BigInt(heap[0]);
  }
  return area;
}

const n = data[0];
const sheets = [];
for (let i = 0; i < n; i++) sheets.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(String(sheetArea(sheets, data[1])));
