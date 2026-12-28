function hostFits(cookie, host) {
  if (host === cookie.domain) return true;
  return cookie.wide && host.endsWith("." + cookie.domain);
}

function pathFits(cookie, path) {
  if (path === cookie.path) return true;
  if (!path.startsWith(cookie.path)) return false;
  return cookie.path.endsWith("/") || path[cookie.path.length] === "/";
}

function cookieLine(cookies, scheme, host, path) {
  const go = cookies.filter(
    (cookie) => hostFits(cookie, host) && pathFits(cookie, path) && (scheme === "https" || !cookie.secure),
  );
  if (go.length === 0) return "none";
  go.reverse().sort((a, b) => b.path.length - a.path.length);
  return "Cookie: " + go.map((cookie) => cookie.pair).join("; ");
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
