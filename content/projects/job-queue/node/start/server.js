// The server. It is finished: read it, but the work is in print-queue.js.
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { db } from "./db.js";
import { Queue } from "./print-queue.js";

const STATUS = { no_such_job: 404, not_yours: 409 };

// This clock stands still, also over a restart. Only the checks move it, with POST /clock, so nobody has to wait.
let time = Date.parse("2026-07-20T03:30:00Z");
try {
  time = Number(readFileSync("clock.txt", "utf8"));
} catch {
  // The first start: nobody has moved it yet.
}

const queue = new Queue({ now: () => time, db });
await queue.open();

const bodyOf = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return text === "" ? {} : JSON.parse(text);
};

createServer(async (req, res) => {
  const send = (status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(body === undefined ? undefined : JSON.stringify(body));
  };
  const answer = (right, out) => send(out.error === undefined ? right : (STATUS[out.error] ?? 500), out);
  try {
    const { what, priority, after = 0, worker, ms } = await bodyOf(req);
    const [, job, end] = /^\/jobs\/(\d+)(?:\/(done|failed))?$/.exec(req.url) ?? [];
    if (req.method === "POST" && req.url === "/jobs") return answer(201, await queue.add({ what, priority, after }));
    if (req.method === "POST" && req.url === "/take") {
      const taken = await queue.take(worker);
      return taken === null ? send(204) : send(200, taken);
    }
    if (req.method === "POST" && end === "done") return answer(200, await queue.done(Number(job), worker));
    if (req.method === "POST" && end === "failed") return answer(200, await queue.failed(Number(job), worker));
    if (req.method === "GET" && job !== undefined && end === undefined) return answer(200, await queue.job(Number(job)));
    if (req.method === "GET" && req.url === "/dead") return send(200, { jobs: await queue.dead() });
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
