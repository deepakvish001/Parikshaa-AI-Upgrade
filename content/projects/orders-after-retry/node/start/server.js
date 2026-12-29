// The server. It is finished: read it, but the work is in orders.js.
import { createServer } from "node:http";
import { db } from "./db.js";
import { kitchen } from "./kitchen.js";
import { Orders } from "./orders.js";

const STATUS = { who_are_you: 401, no_key: 400, bad_order: 400, no_such_item: 404, still_working: 409, key_used: 422, kitchen_closed: 503 };
const MENU = new Map([["dal-rice", 60], ["paratha", 25], ["poha", 30]]);

const orders = new Orders({ db, kitchen, menu: MENU });
orders.open();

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
    const asked = await bodyOf(req);
    const page = `${req.method} ${req.url}`;
    if (page === "GET /kitchen") return send(200, { cooked: kitchen.cooked() });
    if (page === "POST /kitchen") {
      kitchen.setOpen(asked.open);
      return send(200, {});
    }
    // In life this name comes from a login.
    const shopper = req.headers["x-shopper"];
    if (shopper === undefined) return answer(200, { error: "who_are_you" });
    if (page === "GET /orders") return answer(200, orders.of(shopper));
    if (page === "POST /orders") {
      const key = req.headers["x-key"];
      const { item, count } = asked;
      if (key === undefined) return answer(201, { error: "no_key" });
      if (typeof item !== "string" || !Number.isInteger(count) || count < 1) return answer(201, { error: "bad_order" });
      return answer(201, await orders.order({ shopper, key, item, count }));
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
