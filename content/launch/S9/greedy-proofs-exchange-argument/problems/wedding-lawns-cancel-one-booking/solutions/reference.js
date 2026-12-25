const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cancelOne(s, e) {
  const n = s.length;
  const events = new Float64Array(2 * n);
  for (let i = 0; i < n; i++) {
    events[2 * i] = 2 * s[i] + 1;
    events[2 * i + 1] = 2 * e[i];
  }
  events.sort();
  let running = 0, peak = 0, first = 0, last = 0;
  for (let k = 0; k < 2 * n; k++) {
    const step = events[k] % 2 === 1 ? 1 : -1;
    running += step;
    if (running > peak) {
      peak = running;
      first = Math.floor(events[k] / 2);
      last = Math.floor(events[k + 1] / 2);
    } else if (running === peak && step === 1) {
      last = Math.floor(events[k + 1] / 2);
    }
  }
  let covering = 0;
  for (let i = 0; i < n; i++) if (s[i] <= first && e[i] >= last) covering++;
  return covering ? [peak - 1, covering] : [peak, n];
}

const s = [], e = [];
for (let i = 0; i < data[0]; i++) {
  s.push(data[1 + 2 * i]);
  e.push(data[2 + 2 * i]);
}
console.log(cancelOne(s, e).join(" "));
