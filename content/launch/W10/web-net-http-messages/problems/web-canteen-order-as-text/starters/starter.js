function readRequest(lines) {
  // TODO: your code here
  return ["GET", "/", "-", "-", 0];
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
let at = 1;
for (let t = Number(rows[0]); t > 0; t--) {
  const k = Number(rows[at++]);
  out.push(readRequest(rows.slice(at, at + k)).join(" "));
  at += k;
}
console.log(out.join("\n"));
