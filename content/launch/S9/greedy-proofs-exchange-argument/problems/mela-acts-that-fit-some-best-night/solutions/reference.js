const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function upTo(values, x) {
  let low = 0, high = values.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (values[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
}

function bestProgrammes(s, e) {
  const ids = s.map((_, i) => i);
  const ends = [], starts = [];
  let last = -1, first = Infinity;
  for (const i of ids.slice().sort((a, b) => e[a] - e[b]))
    if (s[i] >= last) ends.push((last = e[i]));
  for (const i of ids.slice().sort((a, b) => s[b] - s[a]))
    if (e[i] <= first) {
      first = s[i];
      starts.push(-first);
    }
  const size = ends.length;
  const holders = new Array(size + 1).fill(0);
  let some = 0;
  for (const i of ids) {
    const before = upTo(ends, s[i]);
    const after = upTo(starts, -e[i]);
    if (before + 1 + after === size) {
      some++;
      holders[before + 1]++;
    }
  }
  return [size, some, holders.filter((x) => x === 1).length];
}

const s = [], e = [];
for (let i = 0; i < data[0]; i++) {
  s.push(data[1 + 2 * i]);
  e.push(data[2 + 2 * i]);
}
console.log(bestProgrammes(s, e).join(" "));
