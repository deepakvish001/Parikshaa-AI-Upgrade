const fs = require("fs");

function isPlainAddress(text) {
  const parts = text.split(".");
  if (parts.length !== 4) return false;
  for (const part of parts) {
    const value = parseInt(part, 10);
    if (!(value >= 0 && value <= 255)) return false;
    if (part.length > 1 && part[0] === "0") return false;
  }
  return true;
}

const lines = fs.readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(isPlainAddress(lines[i].slice(1, -1)) ? "yes" : "no");
console.log(out.join("\n"));
