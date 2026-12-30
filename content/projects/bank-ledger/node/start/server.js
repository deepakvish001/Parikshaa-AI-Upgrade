// The server. It is finished: read it, but the work is in ledger.js.
import { createServer } from "node:http";
import { move, today } from "./clock.js";
import { db } from "./db.js";
import { Ledger } from "./ledger.js";

const STATUS = { no_such_account: 404, no_such_transfer: 404, bad_amount: 400, bad_date: 400, account_exists: 409, key_used: 409, too_little_money: 409, not_written_yet: 501 };

const ledger = new Ledger({ db, today });
await ledger.open();
await ledger.tick();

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
    const one = (pattern) => pattern.exec(req.url)?.[1];
    if (req.method === "GET") {
      const account = one(/^\/accounts\/(\w+)$/);
      if (account !== undefined) return answer(200, await ledger.account(account));
      const transfer = one(/^\/transfers\/(\w+)$/);
      if (transfer !== undefined) return answer(200, await ledger.transfer(transfer));
      if (req.url === "/ledger") return answer(200, await ledger.book());
    }
    if (req.method === "POST") {
      if (req.url === "/accounts") return answer(201, await ledger.addAccount(asked));
      if (req.url === "/transfers") return answer(201, await ledger.send(asked));
      if (req.url === "/clock") {
        move(asked.days);
        await ledger.tick();
        return send(200, { today: today() });
      }
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
