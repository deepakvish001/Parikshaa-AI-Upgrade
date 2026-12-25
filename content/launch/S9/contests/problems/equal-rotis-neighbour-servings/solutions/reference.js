const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestServings(n, rotis) {
  let s = 0, least = 0, total = 0, oddPairs = 0, top = 0;
  for (const x of rotis) top = Math.max(top, x);
  for (let i = 1; i < n; i++) {
    s = rotis[i - 1] - s;
    total += s;
    if (i % 2 === 1) {
      oddPairs++;
      least = Math.max(least, s);
    } else if (s > 0) {
      return -1;
    }
  }
  const last = rotis[n - 1] - s;
  let level;
  if (n % 2 === 0) {
    if (last !== 0) return -1;
    level = Math.max(least, top);
  } else {
    level = last;
    if (level < least || level < top) return -1;
  }
  return oddPairs * level - total;
}

const n = data[0];
console.log(String(fewestServings(n, data.slice(1, n + 1))));
