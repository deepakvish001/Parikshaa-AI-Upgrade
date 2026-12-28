const SIMPLE_METHODS = ["GET", "HEAD", "POST"];
const HARMLESS = ["accept", "accept-language", "content-language"];
const SIMPLE_TYPES = ["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"];

function originOf(address) {
  const [, scheme, host, port] = /^(https?):\/\/([^:\/]+)(?::([0-9]+))?/.exec(address.toLowerCase());
  const own = scheme === "http" ? "80" : "443";
  return scheme + "://" + host + (port && port !== own ? ":" + port : "");
}

function isHarmless([name, value]) {
  const word = name.toLowerCase();
  if (word === "content-type") return SIMPLE_TYPES.includes(value.split(";")[0].trim().toLowerCase());
  return HARMLESS.includes(word);
}

function listOf(text) {
  return (text || "").split(",").map((x) => x.trim());
}

function passes(reply, origin, credentials) {
  const allowed = reply.headers.get("access-control-allow-origin");
  if (allowed === "*" && !credentials) return true;
  if (allowed !== origin) return false;
  return !credentials || reply.headers.get("access-control-allow-credentials") === "true";
}

function mayRead(page, request, preflight, answer) {
  const { method, url, credentials, headers } = request;
  const origin = originOf(page);
  if (new URL(page).hostname === new URL(url).hostname) return "same origin";

  const special = headers.filter((h) => !isHarmless(h)).map(([name]) => name.toLowerCase());
  const simpleMethod = SIMPLE_METHODS.includes(method);
  const simple = simpleMethod && special.length === 0;
  if (!simple) {
    const methods = listOf(preflight.headers.get("access-control-allow-methods"));
    const names = listOf(preflight.headers.get("access-control-allow-headers")).map((x) => x.toLowerCase());
    const star = !credentials;
    const statusFine = preflight.status >= 200 && preflight.status <= 299;
    const methodFine = simpleMethod || methods.includes(method) || (star && methods.includes("*"));
    const headersFine = special.every((name) => names.includes(name) || (star && names.includes("*") && name !== "authorization"));
    if (!statusFine || !passes(preflight, origin, credentials) || !methodFine || !headersFine) return "blocked: preflight";
  }
  if (!passes(answer, origin, credentials)) return "blocked: answer";
  return simple ? "allowed" : "allowed after preflight";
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
