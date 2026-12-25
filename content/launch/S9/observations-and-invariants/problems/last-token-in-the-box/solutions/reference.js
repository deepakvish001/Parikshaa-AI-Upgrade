const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds [l, r], 1-based. Return a string of 'O' and 'E'.
function lastTokenParity(a, queries) {
  const odd = [0];
  for (const x of a) odd.push((odd[odd.length - 1] + x) % 2);
  return queries.map(([l, r]) => (odd[r] !== odd[l - 1] ? "O" : "E")).join("");
}

const n = data[0];
const q = data[1];
const a = data.slice(2, n + 2);
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[n + 2 + 2 * k], data[n + 3 + 2 * k]]);
console.log(lastTokenParity(a, queries));
