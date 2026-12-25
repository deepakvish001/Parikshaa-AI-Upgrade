const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// booking i holds a spot on [s[i], e[i]); c[i] = 1 cannot be refused
function fewestRefused(k, s, e, c) {
  const push = (h, item) => {
    let i = h.length;
    h.push(item);
    while (i > 0 && h[(i - 1) >> 1][0] > item[0]) {
      h[i] = h[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    h[i] = item;
  };
  const pop = (h) => {
    const top = h[0], last = h.pop();
    if (h.length) {
      let i = 0;
      while (2 * i + 1 < h.length) {
        let j = 2 * i + 1;
        if (j + 1 < h.length && h[j + 1][0] < h[j][0]) j++;
        if (h[j][0] >= last[0]) break;
        h[i] = h[j];
        i = j;
      }
      h[i] = last;
    }
    return top;
  };
  const order = s.map((_, i) => i).sort((a, b) => s[a] - s[b]);
  const ends = [], optional = [];
  const gone = new Uint8Array(s.length);
  let active = 0, refused = 0;
  for (const i of order) {
    while (ends.length && ends[0][0] <= s[i]) if (!gone[pop(ends)[1]]) active--;
    push(ends, [e[i], i]);
    if (!c[i]) push(optional, [-e[i], i]);
    active++;
    if (active > k) {
      if (!optional.length || -optional[0][0] <= s[i]) return -1;
      gone[pop(optional)[1]] = 1;
      active--;
      refused++;
    }
  }
  return refused;
}

const s = [], e = [], c = [];
for (let i = 0; i < data[0]; i++) { s.push(data[2 + 3 * i]); e.push(data[3 + 3 * i]); c.push(data[4 + 3 * i]); }
console.log(fewestRefused(data[1], s, e, c));
