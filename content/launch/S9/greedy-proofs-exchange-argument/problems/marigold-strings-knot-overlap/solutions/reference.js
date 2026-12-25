const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// the frame is [0, L]; piece i covers [l[i], r[i]]; a knot needs k shared length
function fewestPieces(L, k, l, r) {
  const pieces = [];
  for (let i = 0; i < l.length; i++) pieces.push([l[i], r[i]]);
  pieces.sort((a, b) => a[0] - b[0]);
  let at = 0, best = 0, reach = 0, used = 0;
  while (reach < L) {
    const limit = used ? reach - k : 0;
    while (at < pieces.length && pieces[at][0] <= limit) {
      best = Math.max(best, pieces[at][1]);
      at++;
    }
    if (best <= reach) return -1;
    reach = best;
    used++;
  }
  return used;
}

const n = data[0];
const l = [], r = [];
for (let i = 0; i < n; i++) { l.push(data[3 + 2 * i]); r.push(data[4 + 2 * i]); }
console.log(fewestPieces(data[1], data[2], l, r));
