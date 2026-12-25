const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function neighbourPairs(n, p) {
  const cycle = new Int32Array(n).fill(-1), step = new Int32Array(n), size = [];
  for (let first = 0; first < n; first++) {
    if (cycle[first] >= 0) continue;
    let at = first, length = 0;
    while (cycle[at] < 0) {
      cycle[at] = size.length;
      step[at] = length++;
      at = p[at] - 1;
    }
    size.push(length);
  }
  const classes = new Set();
  let total = 0;
  for (let x = 0; x + 1 < n; x++) {
    let u = x, v = x + 1;
    if (cycle[u] > cycle[v]) [u, v] = [v, u];
    const a = cycle[u], b = cycle[v];
    let d, pairs;
    if (a === b) {
      const length = size[a];
      d = (((step[v] - step[u]) % length) + length) % length;
      d = Math.min(d, length - d);
      pairs = 2 * d === length ? length / 2 : length;
    } else {
      let g = size[a], h = size[b];
      while (h) [g, h] = [h, g % h];
      d = (((step[v] - step[u]) % g) + g) % g;
      pairs = (size[a] / g) * size[b];
    }
    const key = (a * 100000 + b) * 100000 + d;
    if (!classes.has(key)) {
      classes.add(key);
      total += pairs;
    }
  }
  return total;
}

console.log(neighbourPairs(data[0], data.slice(1)));
