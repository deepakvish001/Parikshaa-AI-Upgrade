const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds [n, last]. Return the answer for each query.
function bestBatch(sizes, queries) {
  const order = Int32Array.from(sizes).sort();
  let top = 0;
  for (const [n] of queries) top = Math.max(top, n);
  const one = new Int32Array(top + 1), two = new Int32Array(top + 1);
  for (let x = 1; x <= top; x++) {
    for (const s of order) {
      if (s > x) break;
      const y = x - s;
      if (one[y] === 0 || (one[y] === s && two[y] === 0)) {
        if (one[x] === 0) one[x] = s;
        else { two[x] = s; break; }
      }
    }
  }
  return queries.map(([n, last]) => {
    const pick = one[n] !== last ? one[n] : two[n];
    return pick ? pick : -1;
  });
}

const m = data[0], q = data[1];
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + m + 2 * i], data[3 + m + 2 * i]]);
console.log(bestBatch(data.slice(2, 2 + m), queries).join("\n"));
