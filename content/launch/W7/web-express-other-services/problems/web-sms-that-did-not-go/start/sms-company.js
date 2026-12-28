import { readFileSync } from "node:fs";
import { createServer } from "node:http";

// The SMS company, played by a small server on this machine.
// numbers.json says what it does at each try for a number. After that list, and for all other numbers, it sends.
const plans = new Map(Object.entries(JSON.parse(readFileSync("numbers.json", "utf8"))));
const sent = new Map(); // key: the id of its SMS
let count = 0;

function send(key, { to, text }) {
  const id = `sms-${(count += 1)}`;
  if (key !== undefined) sent.set(key, id);
  console.log(`SMS to ${to}: ${text}`);
  return id;
}

const server = createServer(async (req, res) => {
  let body = "";
  for await (const piece of req) body += piece;
  const answer = (status, json, headers) =>
    res.writeHead(status, { "content-type": "application/json", ...headers }).end(JSON.stringify(json));
  if (req.method !== "POST" || req.url !== "/messages") return answer(404, { message: "No such address" });

  const message = JSON.parse(body);
  const key = req.headers["idempotency-key"];
  if (sent.has(key)) return answer(201, { id: sent.get(key) });

  const { status = 201, retryAfter, line } = plans.get(message.to)?.shift() ?? {};
  if (line === "breaks before") return req.socket.destroy();
  if (line === "breaks after") {
    send(key, message);
    return req.socket.destroy();
  }
  if (status === 201) return answer(201, { id: send(key, message) });
  answer(status, { message: "Not now" }, retryAfter === undefined ? {} : { "retry-after": String(retryAfter) });
});

await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
server.unref();
export const SMS_URL = `http://127.0.0.1:${server.address().port}`;
