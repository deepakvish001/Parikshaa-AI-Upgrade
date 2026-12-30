// The server. It is finished: read it, but the work is in engine.js.
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { Engine } from "./engine.js";
import { till } from "./till.js";

const STATUS = {
  till_refused: 402, no_such_coupon: 404, no_such_order: 404, used_already: 409, used_up: 409, cancelled_already: 409,
  too_many_coupons: 422, not_together: 422, below_minimum: 422,
};

const coupons = new Map(JSON.parse(readFileSync(process.env.COUPONS_FILE, "utf8")).map((coupon) => [coupon.code, coupon]));
const engine = new Engine({ coupons, till });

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
  const answer = (right, out) => send(out.error === undefined ? right : (STATUS[out.error] ?? 500), out);
  try {
    const { student, bill, codes } = await bodyOf(req);
    const [, cancelled] = /^\/orders\/(\w+)\/cancel$/.exec(req.url) ?? [];
    const [, code] = /^\/coupons\/(\w+)$/.exec(req.url) ?? [];
    if (req.method === "POST" && req.url === "/quotes") return answer(200, await engine.quote({ student, bill, codes }));
    if (req.method === "POST" && req.url === "/orders") return answer(201, await engine.pay({ student, bill, codes }));
    if (req.method === "POST" && cancelled !== undefined) return answer(200, await engine.cancel(cancelled));
    if (req.method === "GET" && code !== undefined) return answer(200, await engine.coupon(code));
    if (req.method === "GET" && req.url === "/till") return send(200, { sum: till.sum() });
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
