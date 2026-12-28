import { createServer } from "node:http";
import { notice } from "./notice.js";

const server = createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  res.end(notice);
  server.close();
});

server.listen(process.env.PORT, () => console.log("The notice is up"));
