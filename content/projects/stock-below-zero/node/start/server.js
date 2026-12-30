// The server. It is finished: read it, but the work is in orders.js.
import { createServer } from "node:http";
import { bank } from "./bank.js";
import { Orders } from "./orders.js";
import { shelf } from "./shelf.js";

const STATUS = { no_such_item: 404, no_such_hold: 404, bad_cart: 400, not_enough: 409, not_open: 409, payment_failed: 402 };

// This clock stands still. Only POST /clock moves it, so nobody has to wait ten minutes.
let time = Date.parse("2026-10-10T05:30:00Z");

const orders = new Orders({ shelf, bank, now: () => time });

const isCart = (cart) => Array.isArray(cart) && cart.length > 0 && cart.every(({ item, count }) => typeof item === "string" && Number.isInteger(count) && count > 0);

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
    const [, first, id, last] = req.url.split("/");
    const page = `${req.method} /${first}${id === undefined ? "" : "/:id"}${last === undefined ? "" : `/${last}`}`;
    if (page === "POST /holds") return answer(201, isCart(asked.cart) ? await orders.hold(asked) : { error: "bad_cart" });
    if (page === "GET /holds/:id") return answer(200, orders.one(id));
    if (page === "POST /holds/:id/pay") return answer(200, await orders.pay(id, asked));
    if (page === "POST /holds/:id/cancel") return answer(200, await orders.cancel(id));
    if (page === "GET /items/:id") {
      const free = await shelf.read(id);
      return answer(200, free === undefined ? { error: "no_such_item", item: id } : { item: id, free });
    }
    if (page === "GET /charges") return send(200, { charges: bank.charges() });
    if (page === "POST /clock") {
      time += asked.ms;
      // In life this runs every minute.
      await orders.sweep();
      return send(200, {});
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
