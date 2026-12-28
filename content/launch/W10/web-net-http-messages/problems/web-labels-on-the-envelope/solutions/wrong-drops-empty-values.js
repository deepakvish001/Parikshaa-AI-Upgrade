function askLabels(lines, names) {
  const boxes = new Map();
  for (const line of lines) {
    const colon = line.indexOf(":");
    const name = line.slice(0, colon).toLowerCase();
    const value = line.slice(colon + 1).trim();
    if (value === "") continue;
    if (!boxes.has(name)) boxes.set(name, []);
    boxes.get(name).push(value);
  }
  const joined = new Map();
  return names.map((asked) => {
    const name = asked.toLowerCase();
    if (!boxes.has(name)) return [];
    if (name === "set-cookie") return boxes.get(name);
    if (!joined.has(name)) joined.set(name, [boxes.get(name).join(", ")]);
    return joined.get(name);
  });
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
let at = 1;
for (let t = Number(rows[0]); t > 0; t--) {
  const n = Number(rows[at++]);
  const lines = rows.slice(at, at + n);
  at += n;
  const q = Number(rows[at++]);
  const names = rows.slice(at, at + q);
  at += q;
  for (const values of askLabels(lines, names)) {
    if (values.length === 0) out.push("none");
    for (const value of values) out.push("[" + value + "]");
  }
}
console.log(out.join("\n"));
