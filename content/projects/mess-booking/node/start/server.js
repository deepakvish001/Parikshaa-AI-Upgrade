// The server. It is finished: it reads the request and hands it to app.js, which is yours.
import { createServer } from "node:http";
import { handle } from "./app.js";
import { move } from "./clock.js";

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
    const body = await bodyOf(req);
    if (req.method === "POST" && req.url === "/clock") {
      move(body.minutes);
      return send(200, {});
    }
    const answer = await handle({ method: req.method, path: req.url, body });
    send(answer.status, answer.body);
  } catch (error) {
    console.error(error);
    send(500, { error: "crashed" });
  }
}).listen(process.env.PORT);
