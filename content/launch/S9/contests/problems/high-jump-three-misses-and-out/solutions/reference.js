const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h is the plan in order, r the reaches. Return how many heights each athlete clears.
function heightsCleared(n, h, q, r) {
  const tall = h.map((_, i) => i).sort((x, y) => h[y] - h[x]);
  const ask = r.map((_, j) => j).sort((x, y) => r[y] - r[x]);
  const none = n + 1;
  let a = none;
  let b = none;
  let c = none;
  let added = 0;
  const answer = new Array(q);
  for (const j of ask) {
    while (added < n && h[tall[added]] > r[j]) {
      const at = tall[added++] + 1;
      if (at < a) {
        c = b;
        b = a;
        a = at;
      } else if (at < b) {
        c = b;
        b = at;
      } else if (at < c) {
        c = at;
      }
    }
    answer[j] = c < none ? c - 3 : n - (a < none) - (b < none);
  }
  return answer;
}

const n = data[0];
const q = data[1];
console.log(heightsCleared(n, data.slice(2, n + 2), q, data.slice(n + 2)).join(" "));
