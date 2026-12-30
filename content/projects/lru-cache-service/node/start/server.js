// The server. It is finished: read it, but the work is in cache.js.
import { createServer } from "node:http";
import { Cache } from "./cache.js";
import { catalogue, CatalogueDown } from "./catalogue.js";

// This clock stands still. Only the checks move it, with POST /clock, so nobody has to wait a minute.
let time = Date.parse("2026-07-20T03:30:00Z");

const cache = new Cache({ size: Number(process.env.CACHE_SIZE), ms: Number(process.env.CACHE_MS), now: () => time, catalogue });

const bodyOf = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return text === "" ? {} : JSON.parse(text);
};

createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
  };
  const answer = (book) => (book === null ? send(404, { error: "no_such_book" }) : send(200, book));
  try {
    const asked = await bodyOf(req);
    const [, id] = /^\/books\/(\w+)$/.exec(req.url) ?? [];
    if (req.method === "GET" && id !== undefined) return answer(await cache.get(id));
    if (req.method === "PUT" && id !== undefined) return answer(await cache.change(id, asked));
    if (req.method === "GET" && req.url === "/reads") return send(200, catalogue.counts());
    if (req.method === "POST" && req.url === "/clock") {
      time += asked.ms;
      return send(200, {});
    }
    if (req.method === "POST" && req.url === "/plug") {
      catalogue.setDown(asked.out);
      return send(200, {});
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    if (error instanceof CatalogueDown) return send(502, { error: "catalogue_down" });
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
