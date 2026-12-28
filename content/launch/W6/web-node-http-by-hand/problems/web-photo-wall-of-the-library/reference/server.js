import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, sep } from "node:path";
import "./hang.js";

const WALL = join(import.meta.dirname, "wall");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json",
};

function refuse(res, status, words) {
  res.writeHead(status, { "content-type": "text/plain; charset=utf-8" });
  res.end(words);
}

const server = createServer(async (req, res) => {
  let name;
  try {
    name = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    return refuse(res, 400, "This address cannot be read");
  }

  // join works out every "..", so this is where the file really lies.
  const file = join(WALL, name === "/" ? "index.html" : name);
  if (!file.startsWith(WALL + sep)) return refuse(res, 404, "Not on the wall");

  let content;
  try {
    content = await readFile(file);
  } catch {
    return refuse(res, 404, "Not on the wall");
  }
  res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
  res.end(content);
});

server.listen(process.env.PORT, () => console.log("The photo wall is open"));
