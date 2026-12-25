const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest number of carts.
function fewestCarts(W, w, sealed) {
  const p = Int32Array.from(w.filter((_, i) => !sealed[i])).sort();
  const q = Int32Array.from(w.filter((_, i) => sealed[i])).sort();
  let np = p.length, nq = q.length, pl = 0, ql = 0, carts = 0;
  while (pl < np || ql < nq) {
    carts++;
    if (ql < nq && (pl >= np || q[nq - 1] >= p[np - 1])) {
      const x = q[--nq];
      if (pl < np && x + p[pl] <= W) pl++;
    } else {
      const x = p[--np];
      if (ql < nq && x + q[ql] <= W) ql++;
      else if (pl < np && x + p[pl] <= W) pl++;
    }
  }
  return carts;
}

const n = data[0];
console.log(fewestCarts(data[1], data.slice(2, 2 + n), data.slice(2 + n)));
