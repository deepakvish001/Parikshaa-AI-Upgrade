const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function solvePair(d1, len1, d2, len2) {
  let g = len1, rest = len2, x0 = 1, x1 = 0;
  while (rest) {
    const k = Math.floor(g / rest);
    [g, rest] = [rest, g - k * rest];
    [x0, x1] = [x1, x0 - k * x1];
  }
  if ((d2 - d1) % g) return -1;
  const step = len2 / g;
  let k = ((((d2 - d1) / g) % step) * (x0 % step)) % step;
  if (k < 0) k += step;
  return d1 + len1 * k;
}

// p is 1-indexed; asks[j] is [a, x, b, y]. Return the nights.
function meetingNights(n, p, asks) {
  const cycle = new Int32Array(n + 1);
  const place = new Int32Array(n + 1);
  const size = [0];
  for (let start = 1; start <= n; start++) {
    if (cycle[start]) continue;
    const number = size.length;
    let length = 0;
    for (let at = start; !cycle[at]; at = p[at]) {
      cycle[at] = number;
      place[at] = length;
      length++;
    }
    size.push(length);
  }
  return asks.map(([a, x, b, y]) => {
    if (cycle[a] !== cycle[x] || cycle[b] !== cycle[y]) return -1;
    const len1 = size[cycle[a]];
    const len2 = size[cycle[b]];
    return solvePair((place[x] - place[a] + len1) % len1, len1, (place[y] - place[b] + len2) % len2, len2);
  });
}

const [n, q] = data;
const p = [0, ...data.slice(2, n + 2)];
const asks = [];
for (let j = 0; j < q; j++) asks.push(data.slice(n + 2 + 4 * j, n + 6 + 4 * j));
console.log(meetingNights(n, p, asks).join("\n"));
