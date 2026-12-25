const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function quietSecond(n, T, l, r) {
  const starts = Int32Array.from(l).sort();
  const ends = Int32Array.from(r).sort();
  let best = n + 1, when = 0, begun = 0, done = 0;
  for (let i = -1; i < n; i++) {
    const second = i < 0 ? 1 : ends[i] + 1;
    if (second > T) break;
    while (begun < n && starts[begun] <= second) begun++;
    while (done < n && ends[done] < second) done++;
    if (begun - done < best) {
      best = begun - done;
      when = second;
    }
  }
  return [when, best];
}

const n = data[0], T = data[1];
const l = [];
const r = [];
for (let i = 0; i < n; i++) {
  l.push(data[2 + 2 * i]);
  r.push(data[3 + 2 * i]);
}
console.log(quietSecond(n, T, l, r).join(" "));
