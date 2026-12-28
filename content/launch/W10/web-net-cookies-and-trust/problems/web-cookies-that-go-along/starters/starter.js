// Return the "Cookie: ..." line, or "none".
function cookieLine(cookies, scheme, host, path) {
  // TODO: your code here
  return "none";
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").split("\n");
  const [c, q] = lines[0].split(" ").map(Number);
  const cookies = [];
  for (let i = 1; i <= c; i++) {
    const [pair, domain, wide, path, secure] = lines[i].split(" ");
    cookies.push({ pair, domain, wide: wide === "wide", path, secure: secure === "secure" });
  }
  const out = [];
  for (let i = c + 1; i <= c + q; i++) {
    const [scheme, host, path] = lines[i].split(" ");
    out.push(cookieLine(cookies.map((cookie) => ({ ...cookie })), scheme, host, path));
  }
  console.log(out.join("\n"));
}

main();
