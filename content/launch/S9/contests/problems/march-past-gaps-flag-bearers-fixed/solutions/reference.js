const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Students are x[0..n-1] in line order; flag[i] is 1 for a flag bearer. Return 2*T, or -1.
function twiceShortestTime(n, d, x, flag) {
  let walker = -Infinity, fixed = -Infinity;
  let answer = 0;
  for (let i = 0; i < n; i++) {
    const b = x[i] - i * d;
    if (flag[i] === 1) {
      if (fixed > b) return -1;
      answer = Math.max(answer, 2 * (walker - b));
      fixed = b;
    } else {
      answer = Math.max(answer, walker - b, 2 * (fixed - b));
      walker = Math.max(walker, b);
    }
  }
  return answer;
}

const n = Number(data[0]), d = Number(data[1]);
const x = data.slice(2, 2 + n).map(Number);
const flag = Array.from(data[2 + n], Number);
console.log(String(twiceShortestTime(n, d, x, flag)));
