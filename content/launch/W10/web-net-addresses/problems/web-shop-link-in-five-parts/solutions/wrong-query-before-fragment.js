const fs = require("fs");

function fiveParts(address) {
  const colon = address.indexOf("://");
  const scheme = address.slice(0, colon);
  let rest = address.slice(colon + 3);
  let fragment = "";
  let query = "";
  let path = "";
  const mark = rest.indexOf("?");
  if (mark !== -1) {
    query = rest.slice(mark + 1);
    rest = rest.slice(0, mark);
  }
  const hash = (query || rest).indexOf("#");
  if (hash !== -1) {
    fragment = (query || rest).slice(hash + 1);
    if (query) query = query.slice(0, hash);
    else rest = rest.slice(0, hash);
  }
  const slash = rest.indexOf("/");
  if (slash !== -1) {
    path = rest.slice(slash);
    rest = rest.slice(0, slash);
  }
  return [scheme, rest, path, query, fragment].map((part) => (part === "" ? "-" : part));
}

const lines = fs.readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(fiveParts(lines[i]).join(" "));
console.log(out.join("\n"));
