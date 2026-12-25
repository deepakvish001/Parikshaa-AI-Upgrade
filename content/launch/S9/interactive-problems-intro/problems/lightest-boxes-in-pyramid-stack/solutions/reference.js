const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const N = data[0];
const K = data[1];
const WEIGHT = [0, ...data.slice(2)];
let asked = 0;

// The weight of box i. At most 2k - 1 calls.
function ask(i) {
  if (++asked > 2 * K - 1 || i < 1 || i > N) {
    console.log("Too many questions");
    process.exit(0);
  }
  return WEIGHT[i];
}

function pushEntry(heap, e) {
  let at = heap.length;
  heap.push(e);
  while (at > 0 && heap[(at - 1) >> 1][0] > e[0]) {
    heap[at] = heap[(at - 1) >> 1];
    at = (at - 1) >> 1;
  }
  heap[at] = e;
}

function popEntry(heap) {
  const top = heap[0];
  const last = heap.pop();
  if (heap.length === 0) return top;
  let at = 0;
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1;
    if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++;
    if (heap[child][0] >= last[0]) break;
    heap[at] = heap[child];
    at = child;
  }
  heap[at] = last;
  return top;
}

// Return the weights of the k lightest boxes in increasing order.
function lightestBoxes(n, k) {
  const heap = [[ask(1), 1]];
  const taken = [];
  while (taken.length < k) {
    const [weight, box] = popEntry(heap);
    taken.push(weight);
    if (taken.length < k) {
      for (let child = 2 * box; child <= 2 * box + 1; child++) {
        if (child <= n) pushEntry(heap, [ask(child), child]);
      }
    }
  }
  return taken;
}

console.log(lightestBoxes(N, K).join(" "));
