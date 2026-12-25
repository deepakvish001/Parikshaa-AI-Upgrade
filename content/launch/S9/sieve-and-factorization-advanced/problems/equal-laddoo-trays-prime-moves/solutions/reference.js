const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the laddoo counts. Return the fewest moves.
function minMoves(n, a) {
  let top = 1;
  for (const x of a) top = Math.max(top, x);
  const spf = new Int32Array(top + 1);
  for (let p = 2; p <= top; p++) {
    if (spf[p]) continue;
    for (let m = p; m <= top; m += p) {
      if (!spf[m]) spf[m] = p;
    }
  }
  const powers = new Map();
  for (let x of a) {
    while (x > 1) {
      const p = spf[x];
      let e = 0;
      while (x % p === 0) {
        x /= p;
        e++;
      }
      if (!powers.has(p)) powers.set(p, new Int32Array(21));
      powers.get(p)[e]++;
    }
  }
  let moves = 0;
  for (const row of powers.values()) {
    let used = 0;
    for (let e = 1; e <= 20; e++) used += row[e];
    row[0] = n - used;
    let middle = 0;
    let seen = row[0];
    while (seen <= n / 2) seen += row[++middle];
    for (let e = 0; e <= 20; e++) moves += row[e] * Math.abs(e - middle);
  }
  return moves;
}

console.log(String(minMoves(data[0], data.slice(1))));
