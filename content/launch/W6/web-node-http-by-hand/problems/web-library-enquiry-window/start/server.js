import { createServer } from "node:http";
import { books } from "./books.js";

const server = createServer((req, res) => {
  // req.method is "GET", req.url is all that stands after the host: "/books?shelf=Science"
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify(books));
});

server.listen(process.env.PORT, () => console.log("The window is open"));
