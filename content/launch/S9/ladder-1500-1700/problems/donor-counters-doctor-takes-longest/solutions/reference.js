const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Cut t into at most k groups; a group costs its sum minus its largest value.
function busiestCounter(n, k, t) {
  let sum = 0, biggest = 0;
  for (const x of t) {
    sum += x;
    biggest = Math.max(biggest, x);
  }
  let low = 0, high = sum - biggest;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let groups = 1, total = 0, top = 0;
    for (const x of t) {
      total += x;
      if (x > top) top = x;
      if (total - top > mid) {
        groups++;
        total = x;
        top = x;
      }
    }
    if (groups <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(String(busiestCounter(data[0], data[1], data.slice(2, 2 + data[0]))));
