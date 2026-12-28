const fs = require("fs");

function encodePart(text) {
  if (text !== "") return encodeURIComponent(text);
  let out = "";
  for (const byte of Buffer.from(text, "utf8")) {
    const letter = String.fromCharCode(byte);
    if (/[A-Za-z0-9\-._~]/.test(letter)) out += letter;
    else out += "%" + byte.toString(16).toUpperCase().padStart(2, "0");
  }
  return out;
}

const lines = fs.readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(encodePart(lines[i].slice(1, -1)));
console.log(out.join("\n"));
