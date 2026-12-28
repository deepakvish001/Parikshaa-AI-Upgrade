function cut(text) {
  let fragment = "";
  let query = "";
  const hash = text.indexOf("#");
  if (hash >= 0) {
    fragment = text.slice(hash);
    text = text.slice(0, hash);
  }
  const mark = text.indexOf("?");
  if (mark >= 0) {
    query = text.slice(mark);
    text = text.slice(0, mark);
  }
  return { path: text, query, fragment };
}

function cutFull(address) {
  const slash = address.indexOf("/", address.indexOf("//") + 2);
  return { site: address.slice(0, slash), ...cut(address.slice(slash)) };
}

function tidy(path) {
  const kept = [];
  const pieces = path.slice(1).split("/");
  pieces.forEach((piece, i) => {
    const dots = piece === "." || piece === "..";
    if (piece === ".." && (kept.length === 0 || kept[kept.length - 1] === "..")) kept.push("..");
    else if (piece === "..") kept.pop();
    if (!dots) kept.push(piece);
    else if (i === pieces.length - 1) kept.push("");
  });
  return "/" + kept.join("/");
}

function resolveLink(page, link) {
  if (link.startsWith("//")) link = page.slice(0, page.indexOf(":") + 1) + link;
  if (link.startsWith("http://") || link.startsWith("https://")) {
    const full = cutFull(link);
    return full.site + tidy(full.path) + full.query + full.fragment;
  }
  const here = cutFull(page);
  const go = cut(link);
  if (go.path === "") return here.site + here.path + (go.query || here.query) + go.fragment;
  const folder = here.path.slice(0, here.path.lastIndexOf("/") + 1);
  const path = go.path.startsWith("/") ? go.path : folder + go.path;
  return here.site + tidy(path) + go.query + go.fragment;
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
let row = 0;
const t = Number(lines[row++]);
const out = [];
for (let i = 0; i < t; i++) {
  const page = lines[row++];
  const q = Number(lines[row++]);
  for (let j = 0; j < q; j++) out.push(resolveLink(page, lines[row++].slice(1, -1)));
}
console.log(out.join("\n"));
