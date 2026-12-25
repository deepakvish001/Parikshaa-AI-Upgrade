const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// change i turns over the tile (r[i], c[i]). Return a string of 'Y' and 'N', one a change.
function cleanableAfter(h, w, r, c) {
  const row = new Uint8Array(h + 1);
  const col = new Uint8Array(w + 1);
  let odd = 0;
  const out = [];
  for (let i = 0; i < r.length; i++) {
    row[r[i]] ^= 1;
    odd += row[r[i]] ? 1 : -1;
    col[c[i]] ^= 1;
    odd += col[c[i]] ? 1 : -1;
    out.push(odd === 0 ? "Y" : "N");
  }
  return out.join("");
}

const [h, w, q] = data;
const r = [], c = [];
for (let i = 0; i < q; i++) {
  r.push(data[3 + 2 * i]);
  c.push(data[4 + 2 * i]);
}
console.log(cleanableAfter(h, w, r, c));
