class CookieJar {
  set(now, line) {
    // TODO: your code here
  }
  close(now) {
    // TODO: your code here
  }
  show(now) {
    // TODO: your code here
    return [];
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
