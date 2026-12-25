const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the runs as a flat array l1, r1, l2, r2, ...
function settleMarks(x, c) {
  const stack = [];
  for (let i = 0; i < x.length; i++) {
    let count = c[i], total = c[i] * x[i], left, gap, right;
    while (true) {
      const rest = total - (count * (count - 1)) / 2;
      gap = rest % count;
      if (gap < 0) gap += count;
      left = (rest - gap) / count;
      right = left + count - 1 + (gap ? 1 : 0);
      if (!stack.length || stack[stack.length - 1][1] < left) break;
      const top = stack.pop();
      count += top[2];
      total += top[3];
    }
    stack.push([left, right, count, total, gap]);
  }
  const out = [];
  const add = (a, z) => {
    if (out.length && out[out.length - 1] === a - 1) out[out.length - 1] = z;
    else out.push(a, z);
  };
  for (const [left, right, , , gap] of stack) {
    if (gap) {
      add(left, right - gap - 1);
      add(right - gap + 1, right);
    } else add(left, right);
  }
  return out;
}

const n = data[0];
const x = [], c = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 2 * i]);
  c.push(data[2 + 2 * i]);
}
const runs = settleMarks(x, c);
const lines = [runs.length / 2];
for (let i = 0; i < runs.length; i += 2) lines.push(runs[i] + " " + runs[i + 1]);
console.log(lines.join("\n"));
