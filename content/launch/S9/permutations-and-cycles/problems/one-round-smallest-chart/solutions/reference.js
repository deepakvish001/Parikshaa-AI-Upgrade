const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[1..n] is the chart (index 0 unused). Return the new chart, also 1-indexed.
function oneRound(n, p) {
  const lead = new Int32Array(n + 1);
  const open = new Int32Array(n + 1);
  const where = new Int32Array(n + 1);
  let rounds = 0;
  for (let start = 1; start <= n; start++) {
    if (lead[start]) continue;
    rounds++;
    for (let at = start; !lead[at]; at = p[at]) {
      lead[at] = start;
      open[start]++;
    }
  }
  for (let i = 1; i <= n; i++) where[p[i]] = i;
  let size = 1;
  while (size < n + 1) size *= 2;
  const node = new Int32Array(2 * size); // 0 nothing unused, -1 several rounds, else one round
  const find = (v) => {
    while (lead[v] !== v) {
      lead[v] = lead[lead[v]];
      v = lead[v];
    }
    return v;
  };
  const pull = (k) => {
    const a = node[2 * k];
    const b = node[2 * k + 1];
    if (!a) node[k] = b;
    else if (!b) node[k] = a;
    else if (a < 0 || b < 0 || find(a) !== find(b)) node[k] = -1;
    else node[k] = a;
  };
  const lowest = (k, mine) => {
    const label = node[k];
    if (!label || (label > 0 && find(label) === mine)) return 0;
    if (k >= size) return k - size;
    const found = lowest(2 * k, mine) || lowest(2 * k + 1, mine);
    if (!found) node[k] = mine;
    return found;
  };
  for (let v = 1; v <= n; v++) node[size + v] = lead[v];
  for (let k = size - 1; k >= 1; k--) pull(k);
  for (let i = 1; i <= n; i++) {
    const mine = find(i);
    if (rounds > 1) {
      const other = lowest(1, mine);
      if (other && (other < p[i] || open[mine] === 1)) {
        const j = where[other];
        p[j] = p[i];
        where[p[i]] = j;
        p[i] = other;
        const gone = find(other);
        lead[gone] = mine;
        open[mine] += open[gone];
        rounds--;
      }
    }
    open[mine]--;
    let k = size + p[i];
    node[k] = 0;
    for (k >>= 1; k; k >>= 1) pull(k);
  }
  return p;
}

const n = data[0];
console.log(oneRound(n, [0, ...data.slice(1, n + 1)]).slice(1).join(" "));
