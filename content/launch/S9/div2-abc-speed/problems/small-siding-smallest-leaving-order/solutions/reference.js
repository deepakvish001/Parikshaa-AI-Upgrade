const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest order.
function leavingOrder(c, a) {
  const n = a.length;
  const stack = [], out = [], window = new Int32Array(n);
  let i = 0, seen = 0, head = 0, tail = 0;
  while (out.length < n) {
    const end = Math.min(n, i + c - stack.length);
    while (seen < end) {
      while (tail > head && a[window[tail - 1]] > a[seen]) tail--;
      window[tail++] = seen++;
    }
    while (tail > head && window[head] < i) head++;
    if (stack.length > 0 && (tail === head || stack[stack.length - 1] < a[window[head]])) {
      out.push(stack.pop());
    } else {
      const j = window[head++];
      for (; i < j; i++) stack.push(a[i]);
      out.push(a[j]);
      i = j + 1;
    }
  }
  return out;
}

console.log(leavingOrder(data[1], data.slice(2)).join(" "));
