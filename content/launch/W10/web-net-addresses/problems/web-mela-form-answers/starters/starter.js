// text: the packed line, names: the names asked for
function valuesOf(text, names) {
  // TODO: your code here
  return names.map(() => []);
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
let row = 0;
const t = Number(lines[row++]);
const out = [];
for (let i = 0; i < t; i++) {
  const text = lines[row++].slice(1);
  const q = Number(lines[row++]);
  const names = [];
  for (let j = 0; j < q; j++) names.push(JSON.parse(lines[row++]));
  for (const values of valuesOf(text, names)) out.push(JSON.stringify(values));
}
console.log(out.join("\n"));
