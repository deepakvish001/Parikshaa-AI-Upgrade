const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return an array of k berth numbers, or null.
function pickBerths(n, k, s, b) {
  const low = b - 1, high = n - b;
  for (let t = Math.max(0, k - low); t <= Math.min(k, high); t++) {
    const a = k - t;
    const least = (a * (a + 1)) / 2 + t * b + (t * (t + 1)) / 2;
    const most = a * (b - 1) - (a * (a - 1)) / 2 + t * n - (t * (t - 1)) / 2;
    if (least <= s && s <= most) {
      let extra = s - least;
      const chosen = [];
      for (const [start, size, room] of [[b, t, high - t], [0, a, low - a]]) {
        for (let j = size; j >= 1; j--) {
          const lift = Math.min(extra, room);
          extra -= lift;
          chosen.push(start + j + lift);
        }
      }
      return chosen.sort((x, y) => x - y);
    }
  }
  return null;
}

const chosen = pickBerths(data[0], data[1], data[2], data[3]);
console.log(chosen === null ? "-1" : chosen.join(" "));
