const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [how many tokens were never called, the smallest of them or -1].
function neverCalled(n, calls) {
  const seen = new Set();
  for (const x of calls) if (x >= 1 && x <= n) seen.add(x);
  let first = 1;
  while (seen.has(first)) first++;
  return [n - seen.size, first <= n ? first : -1];
}

let at = 1;
const out = [];
for (let k = 0; k < data[0]; k++) {
  const n = data[at], m = data[at + 1];
  out.push(neverCalled(n, data.slice(at + 2, at + 2 + m)).join(" "));
  at += 2 + m;
}
console.log(out.join("\n"));
