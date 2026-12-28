// page: a full address, link: the text of the link
function resolveLink(page, link) {
  // TODO: your code here
  return link;
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
let row = 0;
const t = Number(lines[row++]);
const out = [];
for (let i = 0; i < t; i++) {
  const page = lines[row++];
  const q = Number(lines[row++]);
  for (let j = 0; j < q; j++) out.push(resolveLink(page, lines[row++].slice(1, -1)));
}
console.log(out.join("\n"));
