const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minSwaps(n, b, c) {
  const done = new Uint8Array(n);
  const closed = new Int32Array(n + 1);
  let cycles = 0, total = 0, most = 0, low = c[0], high = c[0];
  for (let start = 0; start < n; start++) {
    low = Math.min(low, c[start]);
    high = Math.max(high, c[start]);
    if (done[start]) continue;
    let size = 0, oneClub = true;
    for (let lane = start; !done[lane]; lane = b[lane] - 1) {
      done[lane] = 1;
      size++;
      if (c[lane] !== c[start]) oneClub = false;
    }
    cycles++;
    if (size > 1 && oneClub) {
      total++;
      most = Math.max(most, ++closed[c[start]]);
    }
  }
  if (total === 0) return n - cycles;
  if (low === high) return -1;
  return n - cycles + 2 * Math.max(most, Math.ceil(total / 2));
}

const n = data[0];
console.log(minSwaps(n, data.slice(1, n + 1), data.slice(n + 1)));
