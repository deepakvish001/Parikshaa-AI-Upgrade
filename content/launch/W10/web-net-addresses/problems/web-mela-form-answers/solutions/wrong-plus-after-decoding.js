function decode(part) {
  const bytes = [];
  for (let i = 0; i < part.length; i++) {
    const c = part[i];
    if (c === "+") {
      bytes.push(32);
    } else if (c === "%" && /^[0-9a-fA-F]{2}$/.test(part.slice(i + 1, i + 3))) {
      bytes.push(parseInt(part.slice(i + 1, i + 3), 16));
      i += 2;
    } else {
      bytes.push(c.charCodeAt(0));
    }
  }
  return Buffer.from(bytes).toString("utf8").replace(/\+/g, " ");
}

function valuesOf(text, names) {
  const shelf = new Map();
  for (const piece of text.split("&")) {
    if (piece === "") continue;
    const at = piece.indexOf("=");
    const name = decode(at < 0 ? piece : piece.slice(0, at));
    const value = at < 0 ? "" : decode(piece.slice(at + 1));
    if (!shelf.has(name)) shelf.set(name, []);
    shelf.get(name).push(value);
  }
  return names.map((name) => shelf.get(name) || []);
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
