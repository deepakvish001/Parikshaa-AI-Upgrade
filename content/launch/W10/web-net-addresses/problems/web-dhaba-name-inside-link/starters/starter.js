const fs = require("fs");

// Return the percent-encoded name.
function encodePart(text) {
  // TODO: your code here
  return text;
}

const lines = fs.readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(encodePart(lines[i].slice(1, -1)));
console.log(out.join("\n"));
