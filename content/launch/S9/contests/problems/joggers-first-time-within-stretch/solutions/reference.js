const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function gatherTime(n, L, pos, speed) {
  let t = 0;
  while (true) {
    let front = -Infinity, back = Infinity, lead = 0, tail = 0;
    for (let i = 0; i < n; i++) {
      const x = pos[i] + speed[i] * t;
      if (x > front) { front = x; lead = speed[i]; }
      if (x < back) { back = x; tail = speed[i]; }
    }
    const width = front - back;
    if (width <= L + 1e-6) return t;
    const slope = lead - tail;
    if (slope >= 0) return -1;
    t += (width - L) / -slope;
  }
}

const [n, L] = data;
const pos = new Float64Array(n), speed = new Float64Array(n);
for (let i = 0; i < n; i++) {
  pos[i] = data[2 + 2 * i];
  speed[i] = data[3 + 2 * i];
}
const t = gatherTime(n, L, pos, speed);
console.log(t < 0 ? "-1" : t.toFixed(9));
