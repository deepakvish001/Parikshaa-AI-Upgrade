const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return how many t in [lo, hi] have (s + a*t) % m == x.
function visits(m, a, s, x, lo, hi) {
  let r0 = m, r1 = a, c0 = 0, c1 = 1;
  while (r1 !== 0) {
    const q = Math.floor(r0 / r1), r = r0 - q * r1, c = c0 - q * c1;
    r0 = r1;
    r1 = r;
    c0 = c1;
    c1 = c;
  }
  const g = r0, need = (x - s + m) % m;
  if (need % g !== 0) return 0;
  const step = m / g;
  const inverse = ((c0 % step) + step) % step;
  // the product can pass 2^53
  const first = Number((BigInt(need / g) * BigInt(inverse)) % BigInt(step));
  const upto = (n) => (n < first ? 0 : Math.floor((n - first) / step) + 1);
  return upto(hi) - upto(lo - 1);
}

const out = [];
for (let j = 0; j < data[0]; j++) {
  const [m, a, s, x, lo, hi] = data.slice(1 + 6 * j, 7 + 6 * j);
  out.push(visits(m, a, s, x, lo, hi));
}
console.log(out.join("\n"));
