// The server. It is finished: it reads the request and hands it to app.js, which is yours.
import { createServer } from "node:http";
import { handle } from "./app.js";
import { db } from "./db.js";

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
  try {
    const { pathname, searchParams } = new URL(req.url, "http://here");
    if (req.method === "GET" && pathname === "/meter") return send(200, db.read());
    const answer = await handle({ method: req.method, path: pathname, query: Object.fromEntries(searchParams), body: await bodyOf(req) });
    send(answer.status, answer.body);
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
