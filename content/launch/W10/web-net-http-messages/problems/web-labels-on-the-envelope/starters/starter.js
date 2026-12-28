function askLabels(lines, names) {
  // TODO: your code here
  return names.map(() => []);
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
let at = 1;
for (let t = Number(rows[0]); t > 0; t--) {
  const n = Number(rows[at++]);
  const lines = rows.slice(at, at + n);
  at += n;
  const q = Number(rows[at++]);
  const names = rows.slice(at, at + q);
  at += q;
  for (const values of askLabels(lines, names)) {
    if (values.length === 0) out.push("none");
    for (const value of values) out.push("[" + value + "]");
  }
}
console.log(out.join("\n"));
