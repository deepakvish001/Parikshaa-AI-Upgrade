function tidy(path) {
  const kept = [];
  const pieces = path.slice(1).split("/");
  for (let i = 0; i < pieces.length; i++) {
    if (pieces[i] === "." || pieces[i] === "..") {
      if (pieces[i] === "..") kept.pop();
      if (i === pieces.length - 1) kept.push("");
    } else {
      kept.push(pieces[i]);
    }
  }
  return "/" + kept.join("/");
}

function fixPercent(text) {
  return text.replace(/%([0-9a-fA-F]{2})/g, (all, hex) => {
    const c = String.fromCharCode(parseInt(hex, 16));
    return /[A-Za-z0-9\-._~]/.test(c) ? c : all.toUpperCase();
  });
}

function fixedForm(address) {
  const hash = address.indexOf("#");
  if (hash >= 0) address = address.slice(0, hash);
  let query = "";
  const mark = address.indexOf("?");
  if (mark >= 0) {
    query = address.slice(mark);
    address = address.slice(0, mark);
  }
  const start = address.indexOf("://") + 3;
  let slash = address.indexOf("/", start);
  if (slash < 0) slash = address.length;
  const scheme = address.slice(0, start - 3).toLowerCase();
  let [host, port] = address.slice(start, slash).toLowerCase().split(":");
  if (port && port !== (scheme === "http" ? "80" : "443")) host += ":" + port;
  const path = tidy(fixPercent(address.slice(slash)) || "/");
  return scheme + "://" + host + path + fixPercent(query);
}

function samePages(addresses) {
  const seen = new Map();
  return addresses.map((address, i) => {
    const form = fixedForm(address.toLowerCase());
    if (!seen.has(form)) seen.set(form, i + 1);
    return seen.get(form);
  });
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
let row = 0;
const t = Number(lines[row++]);
const out = [];
for (let i = 0; i < t; i++) {
  const n = Number(lines[row++]);
  const first = samePages(lines.slice(row, row + n));
  row += n;
  out.push(first.join(" "));
  out.push(new Set(first).size);
}
console.log(out.join("\n"));
