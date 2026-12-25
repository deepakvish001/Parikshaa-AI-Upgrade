const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a: the card numbers around the ring. Return the largest total.
function bestScore(n, k, a) {
  let g = n, b = k;
  while (b !== 0) [g, b] = [b, g % b];
  let total = 0;
  const lost = [0, 0];
  for (const x of a) total += Math.abs(x);
  for (let r = 0; r < g; r++) {
    let odd = 0, smallest = Infinity;
    for (let i = r; i < n; i += g) {
      if (a[i] < 0) odd ^= 1;
      smallest = Math.min(smallest, Math.abs(a[i]));
    }
    lost[1 - odd] += 2 * smallest;
  }
  if ((k / g) % 2 === 0) return total - lost[0];
  return total - Math.min(lost[0], lost[1]);
}

const n = data[0];
const k = data[1];
console.log(String(bestScore(n, k, data.slice(2, 2 + n))));
