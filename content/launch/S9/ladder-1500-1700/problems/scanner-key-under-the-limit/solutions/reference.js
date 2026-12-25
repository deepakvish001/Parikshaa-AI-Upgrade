const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [key, total] for the best key from 0 to m.
function bestKey(n, m, a) {
  const gain = [];
  let base = 0;
  for (const v of a) base += v;
  for (let bit = 0; bit < 30; bit++) {
    let ones = 0;
    for (const v of a) ones += (v >> bit) & 1;
    gain.push((n - 2 * ones) * (1 << bit));
  }
  const value = (x) => gain.reduce((t, g, b) => ((x >> b) & 1 ? t + g : t), base);
  let key = m;
  let best = value(m);
  for (let drop = 0; drop < 30; drop++) {
    if (!((m >> drop) & 1)) continue;
    let x = (m >> (drop + 1)) << (drop + 1);
    for (let b = 0; b < drop; b++) if (gain[b] > 0) x |= 1 << b;
    const total = value(x);
    if (total > best || (total === best && x < key)) {
      key = x;
      best = total;
    }
  }
  return [key, best];
}

console.log(bestKey(data[0], data[1], data.slice(2)).join(" "));
