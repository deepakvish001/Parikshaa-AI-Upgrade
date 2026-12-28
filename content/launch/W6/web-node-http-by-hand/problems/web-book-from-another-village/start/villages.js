import { once } from "node:events";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";

// The libraries of three other villages. Each is a small server of its own, on a free port.
const shelves = JSON.parse(readFileSync(new URL("./shelves.json", import.meta.url), "utf8"));
let beingAsked = 0;

async function open(name, delay, state) {
  const server = createServer(async (req, res) => {
    beingAsked += 1;
    if (beingAsked === 3) console.log("All 3 villages are being asked at the same moment");
    await wait(delay);
    beingAsked -= 1;

    const { pathname, searchParams } = new URL(req.url, "http://village");
    const title = searchParams.get("title");
    const book = shelves.find((b) => b.village === name && b.title === title);
    const send = (status, type, body) => res.writeHead(status, { "content-type": type }).end(body);

    if (state === "closed") return req.socket.destroy();
    if (state === "broken") return send(500, "text/html", "<h1>Something fell over</h1>");
    if (state === "counting") return send(503, "application/json", '{"message": "We count our books"}');
    if (state === "garbled") return send(200, "application/json", '{"title": "Boa');
    if (pathname !== "/books" || !book) return send(404, "application/json", '{"error": "Not here"}');
    send(200, "application/json", JSON.stringify({ title, copies: book.copies }));
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  if (port === Number(process.env.PORT)) {
    // That door is kept for your server: take another one.
    server.close();
    return open(name, delay, state);
  }
  return { name, url: `http://127.0.0.1:${port}` };
}

// [{ name: "Devgaon", url: "http://127.0.0.1:40123" }, …]
export const villages = [
  await open("Devgaon", 100, process.env.DEVGAON),
  await open("Rampur", 80, process.env.RAMPUR),
  await open("Sonpur", 60, process.env.SONPUR),
];
