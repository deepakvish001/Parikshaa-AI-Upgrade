const fs = require("fs");

// Return [scheme, host, path, query, fragment]; a missing or empty part is "-".
function fiveParts(address) {
  // TODO: your code here
  return ["-", "-", "-", "-", "-"];
}

const lines = fs.readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(fiveParts(lines[i]).join(" "));
console.log(out.join("\n"));
