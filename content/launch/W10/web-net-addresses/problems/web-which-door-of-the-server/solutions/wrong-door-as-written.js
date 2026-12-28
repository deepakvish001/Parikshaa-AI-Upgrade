const fs = require("fs");

const OWN_PORT = { http: 80, https: 443, ws: 80, wss: 443, ftp: 21 };

function gateRegister(addresses) {
  const ports = [];
  const seen = new Set();
  for (const address of addresses) {
    const at = address.indexOf("://");
    const scheme = address.slice(0, at);
    const place = address.slice(at + 3).split(/[\/?#]/)[0];
    const [name, written] = place.split(":");
    const port = written === undefined ? OWN_PORT[scheme] : Number(written);
    ports.push(port);
    seen.add(written === undefined ? scheme + "://" + name.toLowerCase() : place.toLowerCase());
  }
  return { ports, doors: seen.size };
}

const lines = fs.readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const { ports, doors } = gateRegister(lines.slice(1, n + 1));
console.log([...ports, doors].join("\n"));
