const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays are 0-based: athlete i has bib i + 1. Return the bibs that can still win, in order.
function canStillWin(n, b, c, m) {
  let lead = 0;
  for (let i = 1; i < n; i++) if (b[i] > b[lead] || (b[i] === b[lead] && c[i] > c[lead])) lead = i;
  const found = [];
  for (let i = 0; i < n; i++) {
    let first = b[i];
    let second = Math.max(c[i], m[i]);
    if (m[i] >= b[i]) {
      first = m[i];
      second = b[i];
    }
    const diff = first !== b[lead] ? first - b[lead] : second - c[lead];
    if (i === lead || diff > 0 || (diff === 0 && i < lead)) found.push(i + 1);
  }
  return found;
}

const n = data[0];
const b = [];
const c = [];
const m = [];
for (let i = 0; i < n; i++) {
  b.push(data[1 + 3 * i]);
  c.push(data[2 + 3 * i]);
  m.push(data[3 + 3 * i]);
}
const found = canStillWin(n, b, c, m);
console.log(found.length);
console.log(found.join(" "));
