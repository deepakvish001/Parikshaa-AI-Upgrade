const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest whole speed that finishes by minute H, or -1.
function minSpeed(H, d, p) {
  let low = 1, high = 1000000001;
  while (low < high) {
    const v = Math.floor((low + high) / 2);
    let t = 0;
    for (let i = 0; i < d.length; i++) {
      t = Math.ceil(t / p[i]) * p[i] + Math.ceil(d[i] / v);
      if (t > H) break;
    }
    if (t <= H) high = v;
    else low = v + 1;
  }
  return low <= 1000000000 ? low : -1;
}

const n = data[0];
console.log(String(minSpeed(data[1], data.slice(2, 2 + n), data.slice(2 + n))));
