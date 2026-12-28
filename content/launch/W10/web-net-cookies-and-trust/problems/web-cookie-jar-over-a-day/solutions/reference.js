function cut(piece) {
  const at = piece.indexOf("=");
  if (at < 0) return [piece.trim(), ""];
  return [piece.slice(0, at).trim(), piece.slice(at + 1).trim()];
}

class CookieJar {
  constructor() {
    this.cookies = new Map();
  }

  set(now, line) {
    const [first, ...others] = line.split(";");
    const [name, value] = cut(first);
    let maxAge = null;
    let expires = null;
    let path = "/";
    for (const piece of others) {
      const [key, text] = cut(piece);
      const word = key.toLowerCase();
      if (word === "max-age" && /^-?[0-9]+$/.test(text)) maxAge = Number(text);
      if (word === "expires" && /^[0-9]+$/.test(text)) expires = Number(text);
      if (word === "path") path = text.startsWith("/") ? text : "/";
    }
    let end = Infinity;
    if (maxAge !== null) end = now + maxAge;
    else if (expires !== null) end = expires;

    const id = name + "\n" + path;
    const old = this.cookies.get(id);
    if (old && old.end <= now) this.cookies.delete(id);
    if (end <= now) this.cookies.delete(id);
    else this.cookies.set(id, { text: `${name}=${value} (${path})`, end });
  }

  close(now) {
    for (const [id, cookie] of this.cookies) {
      if (cookie.end === Infinity) this.cookies.delete(id);
    }
  }

  show(now) {
    const out = [];
    for (const cookie of this.cookies.values()) {
      if (cookie.end > now) out.push(cookie.text);
    }
    return out;
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const jar = new CookieJar();
const out = [];
for (let i = 1; i <= q; i++) {
  const [time, what] = lines[i].split(" ", 2);
  const now = Number(time);
  if (what === "set") jar.set(now, lines[i].slice(time.length + 5));
  else if (what === "close") jar.close(now);
  else out.push(jar.show(now).join(" | ") || "empty");
}
console.log(out.join("\n"));
