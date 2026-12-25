const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function picks(v, g, from, to) {
  const size = 1 << (to - from);
  const mark = new Int32Array(size);
  const space = new Float64Array(size);
  for (let i = from, have = 1; i < to; i++, have *= 2)
    for (let j = 0; j < have; j++) {
      mark[have + j] = mark[j] ^ g[i];
      space[have + j] = space[j] + v[i];
    }
  return [mark, space];
}

// Return the number of accepted picks.
function countPicks(n, C, T, v, g) {
  const half = n >> 1;
  const [rightMark, rightSpace] = picks(v, g, half, n);
  const group = new Map();
  for (let i = 0; i < rightMark.length; i++) {
    const list = group.get(rightMark[i]);
    if (list === undefined) group.set(rightMark[i], [rightSpace[i]]);
    else list.push(rightSpace[i]);
  }
  for (const [x, list] of group) group.set(x, Float64Array.from(list).sort());
  const [mark, space] = picks(v, g, 0, half);
  let total = 0;
  for (let i = 0; i < mark.length; i++) {
    const list = group.get(T ^ mark[i]);
    if (list === undefined) continue;
    const room = C - space[i];
    let lo = 0;
    let hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (list[mid] <= room) lo = mid + 1;
      else hi = mid;
    }
    total += lo;
  }
  return total;
}

const n = data[0];
console.log(String(countPicks(n, data[1], data[2], data.slice(3, 3 + n), data.slice(3 + n))));
