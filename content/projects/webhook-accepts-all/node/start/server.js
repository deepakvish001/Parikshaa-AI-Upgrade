// The server. Nothing is wrong here: the bugs are in hooks.js.
import { createServer } from "node:http";
import { Hooks } from "./hooks.js";
import { orders, sms } from "./shop.js";

const STATUS = { not_accepted: 401, bad_message: 400, no_such_order: 404 };

// This clock stands still at 10:00 in India. Only the checks move it, with POST /clock.
let time = Date.parse("2026-11-02T04:30:00Z");

// The partner is changing its key. Until noon in India it may use either one.
const keys = [
  { secret: process.env.OLD_KEY, until: Date.parse("2026-11-02T06:30:00Z") },
  { secret: process.env.NEW_KEY, until: null },
];

const hooks = new Hooks({ keys, orders, sms, now: () => time });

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
  const answer = (out) => send(out.error === undefined ? 200 : (STATUS[out.error] ?? 500), out);
  try {
    const raw = await bodyOf(req);
    if (req.method === "POST" && req.url === "/hooks") return answer(await hooks.receive(raw, req.headers["x-time"], req.headers["x-signature"]));
    if (req.method === "GET" && req.url.startsWith("/orders/")) return answer(orders.get(req.url.slice(8)) ?? { error: "no_such_order" });
    if (req.method === "GET" && req.url === "/sms") return send(200, sms.sent);
    if (req.method === "POST" && req.url === "/clock") {
      time += JSON.parse(raw).ms;
      return send(200, {});
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
