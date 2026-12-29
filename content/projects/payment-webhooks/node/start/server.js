// The server. It is finished: read it, but the work is in payments.js.
import { createServer } from "node:http";
import { db } from "./db.js";
import { Payments } from "./payments.js";
import { receipts } from "./receipts.js";

const STATUS = { bad_signature: 401, bad_event: 400, no_such_payment: 404, not_written_yet: 501 };

const payments = new Payments({ secret: process.env.GATEWAY_WORD, db, receipts });
await payments.open();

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
    if (req.method === "POST" && req.url === "/webhooks") return answer(await payments.receive(await bodyOf(req), req.headers["x-signature"]));
    const one = /^\/payments\/(\w+)$/.exec(req.url);
    if (req.method === "GET" && one !== null) return answer(await payments.payment(one[1]));
    if (req.method === "GET" && req.url === "/ledger") return answer(await payments.ledger());
    if (req.method === "GET" && req.url === "/receipts") return send(200, { sent: await receipts.sent() });
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
