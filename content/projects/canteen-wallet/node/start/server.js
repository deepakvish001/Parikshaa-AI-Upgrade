// The server. Nothing is wrong here: the bugs are in canteen.js and money.js.
import { createServer } from "node:http";
import { Canteen } from "./canteen.js";
import { log } from "./log.js";

const STATUS = { no_such_item: 404, no_such_sale: 404, too_little_money: 402, already_refunded: 409 };

const canteen = new Canteen({ log });
for (const [item, price] of [["chai", "12.00"], ["samosa", "15.50"], ["thali", "60.00"]]) canteen.setPrice(item, price);

const bodyOf = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return text === "" ? {} : JSON.parse(text);
};

createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(body === undefined ? "" : JSON.stringify(body));
  };
  const answer = (right, out) => send(out?.error === undefined ? right : (STATUS[out.error] ?? 500), out);
  try {
    const asked = await bodyOf(req);
    const one = (pattern) => pattern.exec(req.url)?.[1];
    if (req.method === "GET") {
      const name = one(/^\/students\/(\w+)$/);
      if (name !== undefined) return answer(200, canteen.student(name));
      if (req.url === "/day") return answer(200, canteen.day());
    }
    if (req.method === "POST") {
      const sale = one(/^\/sales\/(\w+)\/refund$/);
      if (sale !== undefined) return answer(200, canteen.refund(sale));
      if (req.url === "/menu") return answer(200, canteen.setPrice(asked.item, asked.price));
      if (req.url === "/topups") return answer(200, canteen.topUp(asked.student, asked.amount));
      if (req.url === "/sales") return answer(201, await canteen.buy(asked));
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
