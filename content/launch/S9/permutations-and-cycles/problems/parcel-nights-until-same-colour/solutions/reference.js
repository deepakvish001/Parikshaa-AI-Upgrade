const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] and c[i] are given for i = 1..n. Return the n answers.
function returnTimes(n, p, c) {
  const answer = new Array(n).fill(0);
  const seen = new Int32Array(n + 1);
  const done = new Uint8Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (done[start]) continue;
    const ring = [];
    for (let at = start; !done[at]; at = p[at]) {
      done[at] = 1;
      ring.push(at);
    }
    const size = ring.length;
    for (let i = 2 * size - 1; i >= 0; i--) {
      const shelf = ring[i % size];
      if (i < size) answer[shelf - 1] = seen[c[shelf]] - i;
      seen[c[shelf]] = i;
    }
  }
  return answer;
}

const n = data[0];
const p = [0, ...data.slice(1, n + 1)];
const c = [0, ...data.slice(n + 1, 2 * n + 1)];
console.log(returnTimes(n, p, c).join(" "));
