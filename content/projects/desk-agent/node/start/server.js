// The server. It is finished: read it, but the work is in agent.js.
import { createServer } from "node:http";
import { Agent } from "./agent.js";
import { model } from "./model.js";
import { desk, tools } from "./tools.js";

const agent = new Agent({ model, tools });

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
    if (req.method === "POST" && req.url === "/ask") return send(200, await agent.ask((await bodyOf(req)).question));
    if (req.method === "GET" && req.url === "/desk") return send(200, desk);
    send(404, { error: "no_such_page" });
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
