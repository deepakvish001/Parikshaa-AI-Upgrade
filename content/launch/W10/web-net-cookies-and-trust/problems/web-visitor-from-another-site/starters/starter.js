function cookiesSent(endings, cookies, request) {
  // TODO: your code here
  return cookies.map((cookie) => cookie.name);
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
