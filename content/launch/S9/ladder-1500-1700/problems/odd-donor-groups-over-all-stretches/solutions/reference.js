const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalOdd(n, g) {
  let size = 0;
  for (const x of g) size = Math.max(size, x + 1);
  const last = new Int32Array(size), isOdd = new Uint8Array(size);
  const odd = new Array(size).fill(0);
  for (let i = 1; i <= n; i++) {
    const x = g[i - 1];
    if (isOdd[x]) odd[x] += i - last[x];
    isOdd[x] ^= 1;
    last[x] = i;
  }
  let total = 0;
  for (let x = 1; x < size; x++) {
    if (isOdd[x]) odd[x] += n + 1 - last[x];
    total += odd[x] * (n + 1 - odd[x]);
  }
  return total;
}

const n = data[0];
console.log(String(totalOdd(n, data.slice(1))));
