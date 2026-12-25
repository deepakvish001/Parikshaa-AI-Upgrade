const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function goodStarts(n, a) {
  const total = new Array(2 * n + 1).fill(0);
  for (let i = 0; i < 2 * n; i++) total[i + 1] = total[i] + a[i % n];
  const low = new Array(2 * n + 1).fill(Infinity), stack = [2 * n], window = new Int32Array(2 * n + 1);
  let head = 0, tail = 0, good = 0;
  for (let s = 2 * n - 1; s >= 0; s--) {
    let smallest = a[s % n];
    while (stack.length && total[stack[stack.length - 1]] >= total[s]) smallest = Math.min(smallest, low[stack.pop()]);
    low[s] = smallest;
    const fail = stack.length ? stack[stack.length - 1] : 2 * n + 1;
    stack.push(s);
    while (tail > head && total[window[tail - 1]] >= total[s + 1]) tail--;
    window[tail++] = s + 1;
    if (s < n) {
      while (window[head] > s + n) head++;
      const lowest = total[window[head]] - total[s];
      if (fail > s + n || lowest >= smallest) good++;
    }
  }
  return good;
}

console.log(goodStarts(data[0], data.slice(1)));
