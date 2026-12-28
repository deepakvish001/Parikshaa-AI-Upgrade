import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import "./hang.js";

const server = createServer(async (req, res) => {
  // Today every address gets the first page.
  const page = await readFile("wall/index.html");
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(page);
});

server.listen(process.env.PORT, () => console.log("The photo wall is open"));
