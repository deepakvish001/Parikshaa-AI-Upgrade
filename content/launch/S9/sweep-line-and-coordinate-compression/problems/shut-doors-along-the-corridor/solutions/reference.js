const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// doors[i] = [p, a, b] by position. Return the arrival minute of every start.
function arrivals(L, doors, starts) {
  const all = Int32Array.from([...starts, ...doors.map(([p, , b]) => b - p)]).sort();
  let size = 0;
  for (const v of all) if (size === 0 || all[size - 1] !== v) all[size++] = v;
  const at = (v) => {
    let low = 0;
    let high = size;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (all[mid] < v) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  const stamp = new Int32Array(2 * size);
  const value = new Int32Array(2 * size);
  const read = (i) => {
    let newest = 0;
    let result = all[i];
    for (let node = i + size; node > 0; node >>= 1) {
      if (stamp[node] > newest) {
        newest = stamp[node];
        result = value[node];
      }
    }
    return result;
  };
  let step = 0;
  for (let i = doors.length - 1; i >= 0; i--) {
    const [p, a, b] = doors[i];
    let l = at(a - p) + size;
    let high = at(b - p);
    let r = high + size;
    const target = read(high);
    step++;
    for (; l < r; l >>= 1, r >>= 1) {
      if (l & 1) {
        stamp[l] = step;
        value[l++] = target;
      }
      if (r & 1) {
        stamp[--r] = step;
        value[r] = target;
      }
    }
  }
  return starts.map((s) => read(at(s)) + L);
}

const [L, n, q] = data;
const doors = [];
for (let i = 0; i < n; i++) doors.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(arrivals(L, doors, data.slice(3 + 3 * n, 3 + 3 * n + q)).join(" "));
