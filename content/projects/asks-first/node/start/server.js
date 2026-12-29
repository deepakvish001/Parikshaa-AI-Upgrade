// The server. It is finished: read it, but the work is in agent.js.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { Agent } from "./agent.js";
import { db } from "./db.js";
import { model } from "./model.js";
import { office, tools } from "./tools.js";

const STATUS = { no_such_task: 404, no_such_approval: 404, already_answered: 409, too_late: 410, yes_or_no: 400 };

// This clock stands still, also over a restart. Only the checks move it, with POST /clock.
let time = existsSync("clock.txt") ? Number(readFileSync("clock.txt", "utf8")) : Date.parse("2026-11-02T04:30:00Z");

const agent = new Agent({ model, tools, db, now: () => time });
agent.open();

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
    const { text, answer: said, by, ms } = await bodyOf(req);
    const [, page, id] = /^\/(tasks|approvals)\/(\d+)$/.exec(req.url) ?? [];
    if (req.method === "POST" && req.url === "/tasks") return answer(await agent.start(text));
    if (req.method === "GET" && page === "tasks") return answer(agent.task(Number(id)));
    if (req.method === "POST" && page === "approvals") return answer(await agent.press(Number(id), said, by));
    if (req.method === "GET" && req.url === "/office") return send(200, office);
    if (req.method === "POST" && req.url === "/clock") {
      time += ms;
      writeFileSync("clock.txt", String(time));
      return send(200, {});
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
