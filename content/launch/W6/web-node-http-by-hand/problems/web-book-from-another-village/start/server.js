import { createServer } from "node:http";
import { villages } from "./villages.js";

function send(res, status, value) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(value));
}

const server = createServer(async (req, res) => {
  const { pathname, searchParams } = new URL(req.url, "http://localhost");
  if (pathname !== "/find") return send(res, 404, { error: "There is no such address" });

  const title = searchParams.get("title");
  // Nobody has been asked yet.
  send(res, 200, { title, found: [], couldNotAsk: villages.map((village) => village.name) });
});

server.listen(process.env.PORT, () => console.log("The book desk is open"));
