const fs = require("fs");

// Return true when the whole text is a good address, otherwise false.
function isPlainAddress(text) {
  // TODO: your code here
  return false;
}

const lines = fs.readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(isPlainAddress(lines[i].slice(1, -1)) ? "yes" : "no");
console.log(out.join("\n"));
