// returns "same origin", "allowed", "allowed after preflight", "blocked: preflight" or "blocked: answer"
function mayRead(page, request, preflight, answer) {
  // TODO: your code here
  return "allowed";
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
let row = 0;

function readHeaders(count) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const text = lines[row++];
    const at = text.indexOf(":");
    out.push([text.slice(0, at), text.slice(at + 1).trim()]);
  }
  return out;
}

function asMap(headers) {
  return new Map(headers.map(([name, value]) => [name.toLowerCase(), value]));
}

const t = Number(lines[row++]);
const out = [];
for (let i = 0; i < t; i++) {
  const page = lines[row++];
  const [method, url, credentials] = lines[row++].split(" ");
  const headers = readHeaders(Number(lines[row++]));
  const [status, k] = lines[row++].split(" ").map(Number);
  const preflight = { status, headers: asMap(readHeaders(k)) };
  const answer = { headers: asMap(readHeaders(Number(lines[row++]))) };
  out.push(mayRead(page, { method, url, credentials: credentials === "yes", headers }, preflight, answer));
}
console.log(out.join("\n"));
