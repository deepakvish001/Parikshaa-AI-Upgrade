// The server. It is finished: read it, but the work is in notes.js.
import { createServer } from "node:http";
import { model, seen } from "./model.js";
import { Notes } from "./notes.js";

const notes = new Notes({ model });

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
  const answer = (out) => send(out.error === "no_such_note" ? 404 : 200, out);
  try {
    const name = /^\/notes\/(\w+)$/.exec(req.url)?.[1];
    if (req.method === "PUT" && name !== undefined) return answer(notes.put(name, (await bodyOf(req)).text));
    if (req.method === "GET" && name !== undefined) return answer(notes.get(name));
    if (req.method === "POST" && req.url === "/ask") return answer(await notes.ask((await bodyOf(req)).question));
    if (req.method === "GET" && req.url === "/model") return send(200, seen);
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
