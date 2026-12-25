const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fits(order, money, x) {
  const heap = [];
  let time = 0;
  let spent = 0;
  const add = (item) => {
    let i = heap.length;
    heap.push(item);
    while (i > 0 && heap[(i - 1) >> 1][0] > item[0]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = item;
  };
  const drop = () => {
    const item = heap.pop();
    if (heap.length === 0) return;
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let k = 2 * i + 1;
      if (k + 1 < heap.length && heap[k + 1][0] < heap[k][0]) k++;
      if (heap[k][0] >= item[0]) break;
      heap[i] = heap[k];
      i = k;
    }
    heap[i] = item;
  };
  for (const [d, p, q, c] of order) {
    time += p;
    add([c, p - q]);
    while (time > d + x) {
      if (heap.length === 0) return false;
      const top = heap[0];
      const cut = Math.min(top[1], time - d - x);
      time -= cut;
      spent += cut * top[0];
      top[1] -= cut;
      if (top[1] === 0) drop();
    }
    if (spent > money) return false;
  }
  return true;
}

function smallestDelay(tests, money) {
  const order = [...tests].sort((a, b) => a[0] - b[0]);
  let low = 0;
  let high = 0;
  for (const t of tests) high += t[1];
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (fits(order, money, mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

const [n, money] = data;
const tests = [];
for (let i = 0; i < n; i++) tests.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(String(smallestDelay(tests, money)));
