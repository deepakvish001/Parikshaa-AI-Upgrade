function readRequest(lines) {
  const [method, target] = lines[0].split(" ");
  const mark = target.indexOf("?");
  const path = mark < 0 ? target : target.slice(0, mark);
  const query = mark < 0 ? "" : target.slice(mark + 1);
  let host = "";
  let count = 0;
  for (let i = 1; lines[i] !== ""; i++) {
    count++;
    const seen = lines[i].indexOf("Host: ");
    if (seen >= 0) host = lines[i].slice(seen + 6);
  }
  return [method, path, query || "-", host, count];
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
