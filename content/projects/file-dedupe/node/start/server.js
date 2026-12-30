// The server. It is finished: read it, but the work is in locker.js.
import { createServer } from "node:http";
import { disk } from "./disk.js";
import { Locker } from "./locker.js";

const STATUS = { no_such_file: 404, over_quota: 413 };

const locker = new Locker({ disk, quota: Number(process.env.QUOTA) });

const bodyOf = async (req) => {
  const parts = [];
  for await (const part of req) parts.push(part);
  return Buffer.concat(parts);
};

createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
  };
  const refuse = ({ error }) => send(STATUS[error] ?? 500, { error });
  try {
    const bytes = await bodyOf(req);
    const [, student, name] = /^\/files\/(\w+)\/([\w.-]+)$/.exec(req.url) ?? [];
    const [, owner] = /^\/students\/(\w+)$/.exec(req.url) ?? [];
    if (req.method === "PUT" && name !== undefined) {
      const out = await locker.put(student, name, bytes);
      return out.error === undefined ? send(out.made ? 201 : 200, { name, size: bytes.length }) : refuse(out);
    }
    if (req.method === "GET" && name !== undefined) {
      const out = await locker.get(student, name);
      if (out.error !== undefined) return refuse(out);
      res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
      return res.end(out.bytes);
    }
    if (req.method === "DELETE" && name !== undefined) {
      const out = await locker.remove(student, name);
      return out.error === undefined ? send(200, {}) : refuse(out);
    }
    if (req.method === "GET" && owner !== undefined) return send(200, await locker.page(owner));
    if (req.method === "GET" && req.url === "/disk") return send(200, disk.counts());
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
