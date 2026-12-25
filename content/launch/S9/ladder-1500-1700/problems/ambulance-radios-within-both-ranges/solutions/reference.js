const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of linked pairs.
function countLinks(n, c, s) {
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => s[y] - s[x]);
  const below = new Int32Array(1 << 21);
  let total = 0;
  for (const i of order) {
    const code = c[i];
    const limit = s[i];
    let node = 1;
    for (let bit = 19; bit >= 0; bit--) {
      const mine = (code >> bit) & 1;
      if ((limit >> bit) & 1) {
        total += below[2 * node + mine];
        node = 2 * node + (mine ^ 1);
      } else {
        node = 2 * node + mine;
      }
    }
    total += below[node];
    for (node = (1 << 20) | code; node; node >>= 1) below[node]++;
  }
  return total;
}

const n = data[0];
console.log(String(countLinks(n, data.slice(1, n + 1), data.slice(n + 1))));
