const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a: the starting codes; t is a BigInt. Return the codes after t seconds.
function afterSeconds(n, t, a) {
  const size = 2 * n + 2;
  let ring = new Int32Array(size), after = new Int32Array(size);
  for (let i = 0; i < n; i++) ring[i + 1] = ring[size - 1 - i] = a[i];
  let jump = 1;
  while (t > 0n) {
    if (t & 1n) {
      for (let i = 0; i < size; i++) after[i] = ring[(i - jump + size) % size] ^ ring[(i + jump) % size];
      [ring, after] = [after, ring];
    }
    t >>= 1n;
    jump = (jump * 2) % size;
  }
  return Array.from(ring.subarray(1, n + 1));
}

const n = Number(data[0]);
console.log(afterSeconds(n, BigInt(data[1]), data.slice(2, 2 + n).map(Number)).join(" "));
