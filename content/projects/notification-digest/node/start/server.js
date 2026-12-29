// The server. It is finished: read it, but the work is in digest.js.
import { createServer } from "node:http";
import { move, now } from "./clock.js";
import { db } from "./db.js";
import { Digest } from "./digest.js";
import { gateway } from "./gateway.js";

const digest = new Digest({ db, gateway, now });
await digest.open();
await digest.tick();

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
  try {
    const asked = await bodyOf(req);
    const one = (pattern) => pattern.exec(req.url)?.[1];
    if (req.method === "PUT") {
      const person = one(/^\/people\/(\w+)$/);
      if (person !== undefined) return send(200, await digest.choose(person, asked));
    }
    if (req.method === "GET") {
      const person = one(/^\/sent\/(\w+)$/);
      if (person !== undefined) return send(200, { sent: gateway.sent(person) });
    }
    if (req.method === "POST") {
      if (req.url === "/events") return send(200, await digest.take(asked));
      if (req.url === "/clock") {
        move(asked.minutes);
        await digest.tick();
        return send(200, {});
      }
      if (req.url === "/gateway") {
        gateway.plan(asked);
        return send(200, {});
      }
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
