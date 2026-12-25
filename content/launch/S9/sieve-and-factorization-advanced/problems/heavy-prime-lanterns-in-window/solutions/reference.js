const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of heavy x with L <= x <= R.
function heavyCount(L, R) {
  let limit = 1;
  while ((limit + 1) * (limit + 1) <= R) limit++;
  const size = R - L + 1;
  const rest = new Float64Array(size);
  const largest = new Float64Array(size);
  for (let i = 0; i < size; i++) rest[i] = L + i;
  const composite = new Uint8Array(limit + 1);
  for (let p = 2; p <= limit; p++) {
    if (composite[p]) continue;
    for (let m = p * p; m <= limit; m += p) composite[m] = 1;
    for (let i = (p - (L % p)) % p; i < size; i += p) {
      largest[i] = p;
      while (rest[i] % p === 0) rest[i] /= p;
    }
  }
  let total = 0;
  for (let i = 0; i < size; i++) {
    const top = rest[i] > 1 ? rest[i] : largest[i];
    if (top * top > L + i) total++;
  }
  return total;
}

console.log(heavyCount(data[0], data[1]));
