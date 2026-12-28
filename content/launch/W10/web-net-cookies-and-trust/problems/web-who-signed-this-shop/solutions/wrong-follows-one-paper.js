function fits(name, host) {
  name = name.toLowerCase();
  if (name.startsWith("*.")) return host.slice(host.indexOf(".")) === name.slice(1);
  return name === host;
}

function checkShop(host, now, licence, papers, trusted) {
  const small = host.toLowerCase();
  if (!licence.names.some((name) => fits(name, small))) return "wrong name";
  if (now < licence.from || now > licence.to) return "wrong date";

  const byOffice = new Map();
  for (const paper of papers) {
    if (!byOffice.has(paper.name)) byOffice.set(paper.name, []);
    byOffice.get(paper.name).push(paper);
  }

  const seen = new Set([licence.signer]);
  let round = [licence.signer];
  for (let below = 0; round.length > 0; below++) {
    if (round.some((office) => trusted.has(office))) return "ok " + (below + 1);
    const next = [];
    for (const office of round) {
      for (const paper of byOffice.get(office) || []) {
        if (now < paper.from || now > paper.to || !paper.maySign) continue;
        if (paper.limit !== null && below > paper.limit) continue;
        if (seen.has(paper.signer)) continue;
        seen.add(paper.signer);
        next.push(paper.signer);
        break;
      }
    }
    round = next;
  }
  return "no trusted chain";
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
