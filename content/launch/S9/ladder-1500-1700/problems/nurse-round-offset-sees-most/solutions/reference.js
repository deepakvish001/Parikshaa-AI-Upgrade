const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Patient i is awake from l[i] to r[i]; rounds are at x, x+P, ... Return [met, count of x].
function bestOffset(n, P, l, r) {
  const starts = [], stops = [];
  let always = 0;
  for (let i = 0; i < n; i++) {
    if (r[i] - l[i] + 1 >= P) {
      always++;
      continue;
    }
    const a = l[i] % P, b = r[i] % P;
    if (a <= b) {
      starts.push(a);
      stops.push(b + 1);
    } else {
      starts.push(0, a);
      stops.push(b + 1, P);
    }
  }
  const up = Int32Array.from(starts).sort();
  const down = Int32Array.from(stops).sort();
  const size = up.length;
  let best = -1, ways = 0;
  let cur = always, last = 0, i = 0, j = 0;
  while (i < size || j < size || last < P) {
    let at = P, change = 0;
    if (j < size && (i >= size || down[j] <= up[i])) {
      at = down[j++];
      change = -1;
    } else if (i < size) {
      at = up[i++];
      change = 1;
    }
    if (at > last) {
      if (cur > best) {
        best = cur;
        ways = at - last;
      } else if (cur === best) {
        ways += at - last;
      }
      last = at;
    }
    cur += change;
  }
  return [best, ways];
}

const n = data[0], P = data[1];
const l = [], r = [];
for (let i = 0; i < n; i++) {
  l.push(data[2 * i + 2]);
  r.push(data[2 * i + 3]);
}
console.log(bestOffset(n, P, l, r).join(" "));
