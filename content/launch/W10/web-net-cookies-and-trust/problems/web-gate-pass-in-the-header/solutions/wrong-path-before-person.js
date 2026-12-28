const NOBODY = "401";

function gateAnswer(header, path, now, users, tokens) {
  const space = header.indexOf(" ");
  if (space < 0) return NOBODY;
  const scheme = header.slice(0, space).toLowerCase();
  const proof = header.slice(space + 1);
  let name = null;
  if (scheme === "basic") {
    const pair = Buffer.from(proof, "base64").toString("utf8");
    const colon = pair.indexOf(":");
    if (colon < 0) return NOBODY;
    const user = users.get(pair.slice(0, colon));
    if (user && !user.paths.has(path)) return "403";
    if (user && user.password === pair.slice(colon + 1)) name = pair.slice(0, colon);
  } else if (scheme === "bearer") {
    const token = tokens.get(proof);
    if (token && now < token.until) name = token.name;
  }
  if (name === null) return NOBODY;
  return users.get(name).paths.has(path) ? "200 " + name : "403";
}

// Cuts a line at its first two spaces; the rest stays whole.
function threeParts(line) {
  const a = line.indexOf(" ");
  const b = line.indexOf(" ", a + 1);
  return [line.slice(0, a), line.slice(a + 1, b), line.slice(b + 1)];
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").split("\n");
  const [u, k, q] = lines[0].split(" ").map(Number);
  const users = new Map();
  const tokens = new Map();
  const out = [];
  for (let i = 1; i <= u + k + q; i++) {
    const [a, b, c] = threeParts(lines[i]);
    if (i <= u) users.set(a, { password: c, paths: new Set(b.split(",")) });
    else if (i <= u + k) tokens.set(a, { name: b, until: Number(c) });
    else out.push(gateAnswer(c === "-" ? "" : c, b, Number(a), users, tokens));
  }
  console.log(out.join("\n"));
}

main();
