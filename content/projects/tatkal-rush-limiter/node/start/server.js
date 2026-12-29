// The server. It is finished: read it, but the work is in limiter.js.
import { createServer } from "node:http";
import { Limiter } from "./limiter.js";
import { ruleOf } from "./rules.js";

// This clock stands still. Only the checks move it, with POST /clock, so nobody has to wait a minute.
let time = Date.parse("2026-11-02T04:30:00Z");

const limiter = new Limiter({ now: () => time, ruleOf });

const bodyOf = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return text === "" ? {} : JSON.parse(text);
};

createServer(async (req, res) => {
  const send = (status, body, headers = {}) => {
    res.writeHead(status, { "content-type": "application/json", ...headers });
    res.end(JSON.stringify(body));
  };
  // { left } lets the request through, { wait } sends it back.
  const answer = (out) => (out.wait === undefined ? send(200, { left: out.left }) : send(429, { error: "too_many", wait: out.wait }, { "retry-after": String(out.wait) }));
  try {
    const { user, ms } = await bodyOf(req);
    if (req.method === "POST" && req.url === "/book") return answer(await limiter.book(user));
    if (req.method === "POST" && req.url === "/search") return answer(await limiter.search(user));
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
