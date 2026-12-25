const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of walks until the queues never decrease from left to right.
function countWalks(a) {
  const totals = [], sizes = [];
  for (const x of a) {
    let total = x, size = 1;
    while (totals.length && Math.ceil(totals[totals.length - 1] / sizes[sizes.length - 1]) > Math.floor(total / size)) {
      total += totals.pop();
      size += sizes.pop();
    }
    totals.push(total);
    sizes.push(size);
  }
  let walks = 0, pos = 0;
  for (let k = 0; k < totals.length; k++) {
    const size = sizes[k], q = Math.floor(totals[k] / size), extra = totals[k] % size;
    walks += q * ((size * (2 * pos + size + 1)) / 2);
    walks += (extra * (2 * (pos + size) - extra + 1)) / 2;
    pos += size;
  }
  for (let i = 0; i < a.length; i++) walks -= (i + 1) * a[i];
  return walks;
}

console.log(String(countWalks(data.slice(1))));
