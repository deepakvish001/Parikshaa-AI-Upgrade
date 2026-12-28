class Board {
  constructor() {
    this.notices = new Map();
    this.largest = 0;
  }

  answer(method, path, text) {
    const reply = (status, header = "", body = "") => ({ status, header, body });
    const show = (body) => reply(200, "Content-Length: " + body.length, method === "HEAD" ? "" : body);
    const reading = method === "GET" || method === "HEAD";

    if (path === "/notices") {
      if (reading) return show(String(this.notices.size));
      if (method !== "POST") return reply(405, "Allow: GET, HEAD, POST");
      this.largest = this.notices.size + 1;
      this.notices.set(this.largest, text);
      return reply(201, "Location: /notices/" + this.largest);
    }

    const match = /^\/notices\/([1-9][0-9]*)$/.exec(path);
    if (!match) return reply(404);
    const n = Number(match[1]);
    const there = this.notices.has(n);
    if (method === "PUT") {
      this.notices.set(n, text);
      this.largest = Math.max(this.largest, n);
      return reply(there ? 200 : 201);
    }
    if (!reading && method !== "DELETE") return reply(405, "Allow: GET, HEAD, PUT, DELETE");
    if (!there) return reply(404);
    if (reading) return show(this.notices.get(n));
    this.notices.delete(n);
    return reply(204);
  }
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const board = new Board();
const out = [];
for (let i = 1; i <= Number(rows[0]); i++) {
  const [method, path, ...words] = rows[i].split(" ");
  const { status, header, body } = board.answer(method, path, words.join(" "));
  out.push([String(status), header, body].filter((part) => part !== "").join(" | "));
}
console.log(out.join("\n"));
