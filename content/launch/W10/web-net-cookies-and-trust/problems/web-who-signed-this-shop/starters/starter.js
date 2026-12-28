// returns "wrong name", "wrong date", "no trusted chain" or "ok L"
function checkShop(host, now, licence, papers, trusted) {
  // TODO: your code here
  return "ok 1";
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
let row = 0;
const t = Number(lines[row++]);
const out = [];
for (let i = 0; i < t; i++) {
  const [host, now] = lines[row++].split(" ");
  const [from, to, signer, ...names] = lines[row++].split(" ");
  const n = Number(lines[row++]);
  const papers = [];
  for (let j = 0; j < n; j++) {
    const p = lines[row++].split(" ");
    papers.push({ name: p[0], signer: p[1], from: Number(p[2]), to: Number(p[3]), maySign: p[4] === "yes", limit: p[5] === "-" ? null : Number(p[5]) });
  }
  const trusted = new Set(lines[row++].split(" "));
  out.push(checkShop(host, Number(now), { from: Number(from), to: Number(to), signer, names }, papers, trusted));
}
console.log(out.join("\n"));
