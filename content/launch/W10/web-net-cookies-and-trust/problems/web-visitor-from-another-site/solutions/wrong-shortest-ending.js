const SAFE = ["GET", "HEAD", "OPTIONS", "TRACE"];

function siteName(host, endings) {
  const parts = host.split(".");
  let at = parts.length - 1;
  while (at > 0 && !endings.has(parts.slice(at).join("."))) at--;
  if (!endings.has(parts.slice(at).join("."))) at = parts.length - 1;
  return parts.slice(Math.max(0, at - 1)).join(".");
}

function siteOf(address, endings) {
  const [scheme, rest] = address.split("://");
  return scheme + "://" + siteName(rest.split(":")[0], endings);
}

function cookiesSent(endings, cookies, request) {
  const { method, kind, from, to } = request;
  const sameSite = from === "-" || siteOf(from, endings) === siteOf(to, endings);
  const laxGoes = kind === "move" && SAFE.includes(method);
  return cookies
    .filter((cookie) => {
      const word = cookie.sameSite.toLowerCase();
      if (cookie.secure && !to.startsWith("https:")) return false;
      if (word === "none" && !cookie.secure) return false;
      if (sameSite || word === "none") return true;
      if (word === "strict") return false;
      return laxGoes;
    })
    .map((cookie) => cookie.name);
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [e, c, q] = lines[0].split(" ").map(Number);
const endings = new Set(lines[1].split(" "));
const cookies = [];
for (let i = 0; i < c; i++) {
  const [name, sameSite, secure] = lines[2 + i].split(" ");
  cookies.push({ name, sameSite, secure: secure === "yes" });
}
const out = [];
for (let i = 0; i < q; i++) {
  const [method, kind, from, to] = lines[2 + c + i].split(" ");
  out.push(cookiesSent(endings, cookies, { method, kind, from, to }).join(" ") || "none");
}
console.log(out.join("\n"));
