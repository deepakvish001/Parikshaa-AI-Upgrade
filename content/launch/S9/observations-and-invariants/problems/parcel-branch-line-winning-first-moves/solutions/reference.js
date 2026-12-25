const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[v] is the next station of v (v = 2..n), a[v] its parcels; index 0 is unused. Return the count.
function winningMoves(n, p, a) {
  const odd = new Uint8Array(n + 1);
  let mix = 0;
  for (let v = 2; v <= n; v++) {
    odd[v] = 1 - odd[p[v]];
    if (odd[v]) mix ^= a[v];
  }
  let moves = 0;
  for (let v = 2; v <= n; v++) {
    const send = odd[v] ? a[v] - (a[v] ^ mix) : (a[p[v]] ^ mix) - a[p[v]];
    if (send >= 1 && send <= a[v]) moves++;
  }
  return moves;
}

const n = data[0];
const p = [0, 0, ...data.slice(1, n)];
const a = [0, ...data.slice(n, 2 * n)];
console.log(winningMoves(n, p, a));
