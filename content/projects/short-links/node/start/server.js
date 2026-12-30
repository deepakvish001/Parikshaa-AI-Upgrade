// The server. It is finished: read it, but the work is in links.js.
import { createServer } from "node:http";
import { codes } from "./codes.js";
import { Links } from "./links.js";

const STATUS = { bad_code: 400, no_such_link: 404, code_taken: 409, link_ended: 410 };

// This clock stands still. Only the checks move it, with POST /clock, so nobody has to wait a week.
let time = Date.parse("2026-07-20T03:30:00Z");

const links = new Links({ now: () => time, codes });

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
  const answer = (out, right) => (out.error === undefined ? right(out) : send(STATUS[out.error] ?? 500, { error: out.error }));
  try {
    const asked = await bodyOf(req);
    const [, page, code] = /^\/(go|links)\/([\w-]+)$/.exec(req.url) ?? [];
    if (req.method === "POST" && req.url === "/links") {
      return answer(await links.make(asked), ({ made, link }) => send(made ? 201 : 200, link));
    }
    if (req.method === "GET" && page === "go") return answer(await links.open(code), ({ to }) => send(302, {}, { location: to }));
    if (req.method === "GET" && page === "links") return answer(await links.about(code), (link) => send(200, link));
    if (req.method === "POST" && req.url === "/clock") {
      time += asked.ms;
      return send(200, {});
    }
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
