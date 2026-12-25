const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [start, length] of the best run, or [-1, -1].
function shortestRun(n, need, a) {
  const kinds = [];
  for (let b = 0; b < 20; b++) if ((need >> b) & 1) kinds.push(b);
  const have = new Int32Array(20);
  let start = -1;
  let length = n + 1;
  let left = 0;
  for (let right = 0; right < n; right++) {
    for (const b of kinds) have[b] += (a[right] >> b) & 1;
    while (kinds.every((b) => have[b] >= 2)) {
      if (right - left + 1 < length) {
        start = left + 1;
        length = right - left + 1;
      }
      for (const b of kinds) have[b] -= (a[left] >> b) & 1;
      left++;
    }
  }
  return start < 0 ? [-1, -1] : [start, length];
}

console.log(shortestRun(data[0], data[1], data.slice(2)).join(" "));
