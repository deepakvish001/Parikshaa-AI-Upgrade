const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b) {
    const r = a % b;
    a = b;
    b = r;
  }
  return a;
}

function countChoices(n, k, a, b, c) {
  const group = (values) => {
    const counts = new Map();
    for (const x of values) {
      const g = common(x, k);
      counts.set(g, (counts.get(g) || 0) + 1);
    }
    return [...counts];
  };
  const ca = group(a), cb = group(b), cc = group(c);
  const multiples = new Map();
  for (let p = 1; p * p <= k; p++) {
    if (k % p) continue;
    for (const h of [p, k / p]) {
      let sum = 0;
      for (const [g, m] of cc) if (g % h === 0) sum += m;
      multiples.set(h, sum);
    }
  }
  let total = 0;
  for (const [g1, m1] of ca) {
    for (const [g2, m2] of cb) {
      const have = g1 * common(g2, k / g1);
      total += m1 * m2 * multiples.get(k / have);
    }
  }
  return total;
}

const n = data[0], k = data[1];
console.log(String(countChoices(n, k, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), data.slice(2 + 2 * n))));
