// addresses: an array of texts
function samePages(addresses) {
  // TODO: your code here
  return addresses.map(() => 0);
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
let row = 0;
const t = Number(lines[row++]);
const out = [];
for (let i = 0; i < t; i++) {
  const n = Number(lines[row++]);
  const first = samePages(lines.slice(row, row + n));
  row += n;
  out.push(first.join(" "));
  out.push(new Set(first).size);
}
console.log(out.join("\n"));
