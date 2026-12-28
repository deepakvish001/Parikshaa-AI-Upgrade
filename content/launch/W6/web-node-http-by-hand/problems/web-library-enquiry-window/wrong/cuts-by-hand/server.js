import { createServer } from "node:http";
import { books } from "./books.js";

function send(res, status, value, headers = {}) {
  res.writeHead(status, { "content-type": "application/json", ...headers });
  res.end(JSON.stringify(value));
}

const server = createServer((req, res) => {
  const [pathname, query = ""] = req.url.split("?");

  // First the address, then the method: nothing lives at a wrong address, whatever the method.
  if (pathname !== "/books" && pathname !== "/card") {
    return send(res, 404, { error: "There is no such address" });
  }
  if (req.method !== "GET") {
    return send(res, 405, { error: "This window only answers GET" }, { allow: "GET" });
  }
  if (pathname === "/card") return send(res, 200, { card: req.headers["x-card"] ?? null });

  const pair = query.split("&").find((part) => part.startsWith("shelf="));
  const shelf = pair === undefined ? null : decodeURIComponent(pair.slice("shelf=".length));
  if (shelf === null) return send(res, 200, books);
  if (shelf === "") return send(res, 400, { error: "Which shelf?" });
  send(res, 200, books.filter((book) => book.shelf === shelf));
});

server.listen(process.env.PORT, () => console.log("The window is open"));
