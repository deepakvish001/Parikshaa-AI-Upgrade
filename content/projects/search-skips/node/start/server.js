// The server. It is finished: read it, but the work is in search.js.
import { createServer } from "node:http";
import { db } from "./db.js";
import { Search } from "./search.js";

const search = new Search({ all: db.all });

const bodyOf = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return JSON.parse(text);
};

createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
  };
  try {
    const { pathname, searchParams } = new URL(req.url, "http://shop");
    if (pathname !== "/books") return send(404, { error: "no_such_page" });
    if (req.method === "POST") {
      const { title, writer, price } = await bodyOf(req);
      return send(201, { id: db.add(title, writer, price) });
    }
    const [page, size] = [searchParams.get("page") ?? "1", searchParams.get("size") ?? "10"].map(Number);
    if (![page, size].every((n) => Number.isInteger(n) && n >= 1) || size > 50) return send(400, { error: "bad_page" });
    send(200, search.find({ q: searchParams.get("q") ?? "", page, size }));
    db.tidy();
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
