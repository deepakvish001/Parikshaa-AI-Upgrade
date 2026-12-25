const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function possible(W, c, d, t, leave, best) {
  const n = t.length;
  let head = 0, tail = 0;
  leave[0] = -d;
  for (let j = 1; j <= n; j++) {
    const i = j - 1;
    leave[j] = Infinity;
    if (leave[i] !== Infinity && leave[i] + d <= t[i] + W) {
      while (tail > head && leave[best[tail - 1]] >= leave[i]) tail--;
      best[tail++] = i;
    }
    while (tail > head && (best[head] < j - c || t[j - 1] - t[best[head]] > W)) head++;
    if (tail > head) leave[j] = Math.max(leave[best[head]] + d, t[j - 1]);
  }
  return leave[n] !== Infinity;
}

// Return the smallest possible longest wait.
function smallestWait(c, d, t) {
  const leave = new Float64Array(t.length + 1), best = new Int32Array(t.length + 1);
  let low = 0, high = t.length * d;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (possible(mid, c, d, t, leave, best)) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(String(smallestWait(data[1], data[2], data.slice(3))));
