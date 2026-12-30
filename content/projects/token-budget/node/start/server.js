// The server. It is finished: read it, but the work is in gate.js.
import { createServer } from "node:http";
import { Gate } from "./gate.js";
import { calls, models, tokensOf } from "./models.js";

const STATUS = { no_such_team: 404, over_budget: 402, model_failed: 502 };

// What each team may spend in one day, in paise.
const budgets = { fest: 500, library: 150, placement: 1000 };

// This clock stands still at 10:00 in India. Only the checks move it, with POST /clock.
let time = Date.parse("2026-11-02T04:30:00Z");

const gate = new Gate({ models, tokensOf, budgets, now: () => time });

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
    const { team, question, ms } = await bodyOf(req);
    if (req.method === "POST" && req.url === "/ask") return answer(await gate.ask(team, question));
    if (req.method === "GET" && req.url === "/report") return answer(gate.report());
    if (req.method === "GET" && req.url === "/calls") return send(200, calls);
    if (req.method === "POST" && req.url === "/clock") {
      time += ms;
      return send(200, {});
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
