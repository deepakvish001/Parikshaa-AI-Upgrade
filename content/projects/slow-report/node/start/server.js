// The server. It is finished: read it, but the work is in reports.js.
import { createServer } from "node:http";
import { register, StoreDown } from "./register.js";
import { Reports } from "./reports.js";

const STATUS = { no_such_batch: 404, no_such_student: 404 };

const reports = new Reports({ register });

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
  const answer = (out) => send(out.error === undefined ? 200 : (STATUS[out.error] ?? 500), out);
  try {
    const asked = await bodyOf(req);
    const [, first, batch, month] = req.url.split("/");
    if (req.method === "GET" && first === "reports" && /^\d{4}-\d{2}$/.test(month)) return answer(await reports.report(batch, month));
    if (req.method === "POST" && first === "marks") {
      if (!register.has(batch, asked.student)) return answer({ error: "no_such_student" });
      return answer(await reports.mark(batch, asked.student, asked.day, asked.marks));
    }
    if (req.method === "GET" && first === "store") return send(200, register.counted());
    if (req.method === "POST" && first === "store") {
      register.countAnew(asked.down ?? false);
      return send(200, {});
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    if (error instanceof StoreDown) return send(503, { error: "store_down" });
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
