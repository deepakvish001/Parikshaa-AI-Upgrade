import { createServer } from "node:http";
import { overTheSlowLine } from "./slow-line.js";
import { handle } from "./wishes.js";

const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const known = pathname === "/wishes";
  if (known && (req.method === "GET" || req.method === "POST")) {
    return handle(overTheSlowLine(req, res), res);
  }

  const headers = { "content-type": "application/json" };
  if (known) headers.allow = "GET, POST";
  res.writeHead(known ? 405 : 404, headers);
  res.end(JSON.stringify({ error: known ? "Only GET and POST" : "There is no such address" }));
});

server.listen(process.env.PORT, () => console.log("The wish box is open"));
